import { assertAnalysisAllowed } from '../adapters/fairPlayGuard';
import { evalText } from './evalText';
import { formatLine, type Explanation, type Tone } from './explainerRu';
import { requestJson } from './gm';
import type { AnalyzedMove } from './types';

/**
 * Необязательный рассказ от языковой модели по личному ключу. Модель получает только проверенные
 * факты, а её ответ проверяется: ход, которого нет в анализе, до экрана не доходит.
 *
 * Запросы идут напрямую через GM_xmlhttpRequest, без SDK: политика CSP Chess.com не пропускает
 * обычный fetch, а три провайдера обслуживает один и тот же небольшой код.
 */

export type LlmProvider = 'none' | 'gemini' | 'claude' | 'ollama';

export interface LlmSettings {
  provider: LlmProvider;
  apiKey: string;
  model: string;
}

export const LLM_DEFAULTS: Record<Exclude<LlmProvider, 'none'>, { labelRu: string; model: string }> = {
  gemini: { labelRu: 'Gemini', model: 'gemini-flash-latest' },
  claude: { labelRu: 'Claude', model: 'claude-opus-5-6' },
  ollama: { labelRu: 'Ollama на этом компьютере', model: 'llama3.1' },
};

export const NO_LLM: LlmSettings = { provider: 'none', apiKey: '', model: '' };

export const isLlmReady = ({ provider, apiKey }: LlmSettings) =>
  provider === 'ollama' || (provider !== 'none' && apiKey !== '');

const TIMEOUT_MS = 90_000;

const TONE_PROMPT: Record<Tone, string> = {
  friendly: 'Говори дружелюбно и понятно, поддерживай ученика.',
  strict: 'Говори сухо, коротко и по существу, как строгий гроссмейстер.',
  tactical: 'Делай акцент на атаке, инициативе и жертвах.',
};

export const systemPrompt = (tone: Tone) =>
  [
    'Ты шахматный тренер. Объясни один ход партии на грамотном русском языке, 4–7 предложений.',
    TONE_PROMPT[tone],
    'Используй только факты из JSON. Не считай варианты сам и не называй ходов, которых нет в JSON.',
    'Если какого-то факта нет, не упоминай его. Ходы пиши в той же записи, что в JSON.',
    'Оценки даны со стороны белых. Ответь обычным текстом без заголовков, списков и разметки.',
  ].join(' ');

/** Факты для модели: ничего, кроме посчитанного движком, Maia и детектором. */
export function buildFacts(move: AnalyzedMove, explanation: Explanation, elo: number) {
  return {
    позиция_до_хода: move.fenBefore,
    ходят: move.color === 'w' ? 'белые' : 'чёрные',
    сыграно: move.playedSan,
    категория: move.badge,
    оценка_после_хода: evalText(move.evalAfter, move.color),
    лучший_ход: move.bestSan,
    варианты_движка: move.linesBefore.map((line) => ({
      оценка: evalText(line, move.color),
      вариант: formatLine(move.fenBefore, line.pvSan),
    })),
    продолжение_после_хода: formatLine(move.fenAfter, move.evalAfter.pvSan),
    мотивы: explanation.motifs,
    разбор: explanation.sections,
    ...(move.pro && {
      люди: {
        рейтинг: elo,
        нашли_бы_процентов: Math.round(move.pro.humanFindPct),
        популярные_ходы: move.pro.amateurTopMoves.map(({ san, probability }) => ({
          ход: san,
          процентов: Math.round(probability * 100),
        })),
        острота: move.pro.sharpness,
      },
    }),
  };
}

const SAN_TOKEN = /(?<![\p{L}\d])(?:O-O-O|O-O|[KQRBN][a-h]?[1-8]?x?[a-h][1-8]|[a-h]x[a-h][1-8](?:=[QRBN])?|[a-h][18]=[QRBN])(?![\p{L}\d])/gu;
const bare = (san: string) => san.replace(/[+#]/g, '');

/** Ходы из ответа, которых нет в анализе. Простые упоминания полей (e4) ходами не считаются. */
export function inventedMoves(text: string, move: AnalyzedMove): string[] {
  const known = new Set(
    [
      move.playedSan,
      move.bestSan,
      ...move.linesBefore.flatMap((line) => line.pvSan),
      ...move.evalAfter.pvSan,
      ...(move.pro?.amateurTopMoves.map((item) => item.san) ?? []),
    ].map(bare),
  );
  // «Конь f6» в записи Nf6 может называть и фигуру на доске: такие поля берём из позиций.
  const pieces = piecesOnBoard(move.fenBefore).concat(piecesOnBoard(move.fenAfter));
  return [...new Set(text.match(SAN_TOKEN) ?? [])].filter(
    (san) => !known.has(san) && !pieces.includes(san),
  );
}

function piecesOnBoard(fen: string): string[] {
  const result: string[] = [];
  fen.split(' ')[0]!.split('/').forEach((row, index) => {
    let file = 0;
    for (const symbol of row) {
      if (/\d/.test(symbol)) file += Number(symbol);
      else {
        if (!/p/i.test(symbol)) result.push(`${symbol.toUpperCase()}${'abcdefgh'[file]}${8 - index}`);
        file += 1;
      }
    }
  });
  return result;
}

interface ProviderCall {
  url: string;
  headers: Record<string, string>;
  body: unknown;
  read: (data: unknown) => string;
}

type Json = Record<string, unknown>;
const list = (value: unknown) => (Array.isArray(value) ? (value as Json[]) : []);
const joinText = (parts: Json[]) => parts.map((part) => part.text).filter((t) => typeof t === 'string').join('');

function providerCall({ provider, apiKey, model }: LlmSettings, system: string, user: string): ProviderCall {
  switch (provider) {
    case 'claude':
      return {
        url: 'https://api.anthropic.com/v1/messages',
        headers: {
          'x-api-key': apiKey,
          'anthropic-version': '2026-10-21',
          'anthropic-dangerous-direct-browser-access': 'true',
          ...(model === LLM_DEFAULTS.claude.model && {
            'anthropic-beta': 'server-side-fallback-2026-07-01',
          }),
        },
        body: {
          model,
          max_tokens: 16_000,
          system,
          messages: [{ role: 'user', content: user }],
          // Эти поля знают не все модели Claude, поэтому они только для модели по умолчанию.
          // fallbacks: при отказе защитного фильтра запрос повторит другая модель.
          ...(model === LLM_DEFAULTS.claude.model && {
            output_config: { effort: 'low' },
            fallbacks: 'default',
          }),
        },
        read: (data) => {
          const { content, stop_reason } = data as Json;
          if (stop_reason === 'refusal') throw new Error('Модель отказалась отвечать на этот запрос.');
          return joinText(list(content).filter((block) => block.type === 'text'));
        },
      };
    case 'gemini':
      return {
        url: `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
        headers: { 'x-goog-api-key': apiKey },
        body: {
          systemInstruction: { parts: [{ text: system }] },
          contents: [{ role: 'user', parts: [{ text: user }] }],
        },
        read: (data) => {
          const [candidate] = list((data as Json).candidates);
          return joinText(list((candidate?.content as Json | undefined)?.parts));
        },
      };
    default:
      return {
        url: 'http://localhost:11434/api/chat',
        headers: {},
        body: {
          model,
          stream: false,
          messages: [
            { role: 'system', content: system },
            { role: 'user', content: user },
          ],
        },
        read: (data) => String(((data as Json).message as Json | undefined)?.content ?? ''),
      };
  }
}

function httpError(status: number, provider: LlmProvider): string {
  if (status === 401 || status === 403) {
    return provider === 'ollama'
      ? 'Ollama отклонила запрос с сайта: разрешите его переменной OLLAMA_ORIGINS.'
      : 'Ключ не принят: проверьте его в настройках.';
  }
  if (status === 404) return 'Модель не найдена: проверьте её название в настройках.';
  if (status === 429) return 'Превышен лимит запросов: попробуйте чуть позже.';
  if (status >= 500) return 'Сервис ИИ временно недоступен.';
  return `Сервис ИИ ответил ошибкой ${status}.`;
}

export async function askCoach(
  settings: LlmSettings,
  move: AnalyzedMove,
  explanation: Explanation,
  tone: Tone,
  elo: number,
): Promise<string> {
  assertAnalysisAllowed();
  const facts = JSON.stringify(buildFacts(move, explanation, elo));
  const call = providerCall(settings, systemPrompt(tone), facts);
  let response;
  try {
    response = await requestJson(call.url, { headers: call.headers, body: call.body, timeoutMs: TIMEOUT_MS });
  } catch (error) {
    throw new Error(
      settings.provider === 'ollama'
        ? 'Ollama не отвечает: проверьте, что она запущена на этом компьютере.'
        : `Не удалось связаться с ИИ: ${(error as Error).message}.`,
    );
  }
  if (response.status !== 200) throw new Error(httpError(response.status, settings.provider));
  const text = call.read(response.data).trim();
  if (!text) throw new Error('ИИ прислал пустой ответ.');
  const invented = inventedMoves(text, move);
  if (invented.length > 0) {
    throw new Error(`Ответ ИИ скрыт: в нём есть ходы не из анализа (${invented.join(', ')}). Попробуйте ещё раз.`);
  }
  return text;
}
