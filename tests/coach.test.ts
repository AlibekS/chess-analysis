import { afterEach, describe, expect, it, vi } from 'vitest';
import { coachesFromDom, coachesFromJson, coachNameRu, toDataUrl } from '../src/adapters/coachHarvester';
import { askCoach, buildFacts, inventedMoves, type LlmSettings } from '../src/core/byokLlm';
import { coachList } from '../src/core/coaches';
import {
  compareWithBest,
  describeMotif,
  explainMove,
  formatLine,
  motifKind,
  type Tone,
} from '../src/core/explainerRu';
import { gameFromPgn } from '../src/core/game';
import { MOTIF_CODES } from '../src/core/motifsDetector';
import { plural, toSpeech } from '../src/core/russian';
import { pickRussianVoice } from '../src/core/speech';
import { winPctFromScore } from '../src/core/metrics';
import type { AnalyzedMove, EngineLine, MoveBadge } from '../src/core/types';
import { cellOf, showsPosition } from '../src/ui/BoardLayer';
import { Chess } from 'chess.js';

afterEach(() => vi.unstubAllGlobals());

const line = (fen: string, sans: string[], score: { cp?: number; mate?: number }): EngineLine => {
  const chess = new Chess(fen);
  const moves = sans.map((san) => chess.move(san));
  const [cp, mate] = [score.cp ?? null, score.mate ?? null];
  return {
    multipv: 1, scoreCp: cp, mateIn: mate, winPct: winPctFromScore({ cp, mate }),
    pvSan: moves.map((move) => move.san), pvUci: moves.map((move) => move.lan),
  };
};

interface Spec {
  pgn: string;
  badge: MoveBadge;
  best: string[];
  bestScore: { cp?: number; mate?: number };
  reply: string[];
  score: { cp?: number; mate?: number };
  find?: number;
}

/** Разобранный последний ход партии; оценки со стороны ходящего. */
function analyzed({ pgn, badge, best, bestScore, reply, score, find }: Spec): AnalyzedMove {
  const played = gameFromPgn(pgn).moves.at(-1)!;
  const first = line(played.fenBefore, best, bestScore);
  return {
    ply: played.ply, color: played.color, fenBefore: played.fenBefore, fenAfter: played.fenAfter,
    playedUci: played.uci, playedSan: played.san, bestUci: first.pvUci[0]!, bestSan: first.pvSan[0]!,
    linesBefore: [first], evalAfter: line(played.fenAfter, reply, score), winLossPct: 10, accuracy: 50,
    badge, isKeyMoment: true,
    pro: find === undefined ? null : {
      humanFindPct: find, sharpness: 70, moveRatingDelta: 0,
      amateurTopMoves: [{ uci: played.uci, san: played.san, probability: find / 100, source: 'maia' }],
    },
  };
}
const explain = (move: AnalyzedMove, tone: Tone = 'friendly') =>
  explainMove({ move, previous: null, openingRu: null, tone, elo: 1400 });

const FOOLS = analyzed({
  pgn: '1. f3 e5 2. g4', badge: 'blunder', best: ['Nc3', 'Nf6'], bestScore: { cp: -70 },
  reply: ['Qh4#'], score: { mate: -1 }, find: 40,
});
const HANGS = analyzed({
  pgn: '1. e4 e5 2. Nf3 Nc6 3. Nxe5', badge: 'mistake', best: ['Bb5', 'a6'], bestScore: { cp: 30 },
  reply: ['Nxe5', 'd4'], score: { cp: -180 },
});

describe('объяснитель', () => {
  it('называет мат, который пропустил игрок', () => {
    const { short, detailed } = explain(FOOLS);
    expect(short).toContain('Теперь соперник ставит мат в 1 ход, начиная с Qh4#.');
    expect(short).toContain('Сильнее Nc3 (−0,7)');
    expect(detailed).toContain('Это типичная ошибка');
  });
  it('объясняет потерю фигуры и ответ соперника', () => {
    const { short, sections } = explain(HANGS, 'strict');
    expect(short).toBe('Ошибка. Nxe5 ставит коня e5 под бой. Сильнее Bb5 (+0,3): развивает слона.');
    expect(sections.find((s) => s.title === 'Лучший ответ соперника')!.text).toContain('Nxe5 забирает коня e5');
  });
  it('упущенный мат важнее остального', () => {
    const move = analyzed({
      pgn: '1. e4 e5 2. Bc4 Nc6 3. Qh5 Nf6 4. d3', badge: 'blunder', best: ['Qxf7#'], bestScore: { mate: 1 },
      reply: ['Nxh5'], score: { cp: -800 },
    });
    expect(explain(move).short).toContain('Упущен мат в 1 ход.');
  });
  it('каждый упомянутый ход есть в анализе', () => {
    for (const move of [FOOLS, HANGS]) {
      for (const tone of ['friendly', 'strict', 'tactical'] as const) {
        const { short, detailed } = explain(move, tone);
        expect(inventedMoves(`${short} ${detailed} ${compareWithBest(move, null, tone)}`, move)).toEqual([]);
      }
    }
  });
  it('стили речи различаются', () => {
    const texts = (['friendly', 'strict', 'tactical'] as const).map((tone) => explain(FOOLS, tone).short);
    expect(new Set(texts).size).toBe(3);
  });
  it('у каждого мотива есть русская фраза без пустот', () => {
    const piece = { type: 'n' as const, square: 'a3' };
    for (const code of MOTIF_CODES) {
      const phrase = describeMotif({ code, piece, targets: [piece, { type: 'r', square: 'c4' }] });
      expect(phrase, code).toMatch(/^[а-яё]/);
      expect(phrase, code).not.toMatch(/undefined|null|\s{2}/);
      expect(motifKind(code)).toBeTruthy();
    }
  });
  it('записывает вариант с номерами ходов', () => {
    expect(formatLine(FOOLS.fenAfter, ['Qh4#'])).toBe('2… Qh4#');
    expect(formatLine(HANGS.fenBefore, ['Bb5', 'a6', 'Ba4'])).toBe('3. Bb5 a6 4. Ba4');
  });
});

describe('русский язык', () => {
  it('склоняет числительные', () => {
    expect([1, 2, 5, 11, 21, 104].map((n) => plural(n, 'ход', 'хода', 'ходов'))).toEqual([
      'ход', 'хода', 'ходов', 'ходов', 'ход', 'хода',
    ]);
  });
  it('превращает запись ходов в речь', () => {
    expect(toSpeech('Сильнее Nxe5 (+1,2): связывает коня f6 с ферзём.')).toBe(
      'Сильнее конь бьёт е 5: связывает коня эф 6 с ферзём.',
    );
    expect(toSpeech('Вариант: 23. O-O Rd8# 24. e8=Q+')).toBe(
      'Вариант: короткая рокировка ладья дэ 8, мат е 8 ферзь, шах',
    );
    expect(toSpeech('на открытую линию «d»')).toBe('на открытую линию дэ');
  });
  it('выбирает самый естественный русский голос', () => {
    const voice = (name: string, lang: string) => ({ name, lang, default: false }) as SpeechSynthesisVoice;
    const voices = [voice('Microsoft Irina', 'ru-RU'), voice('Google US', 'en-US'), voice('Microsoft Svetlana Online (Natural)', 'ru-RU')];
    expect(pickRussianVoice(voices)!.name).toContain('Svetlana');
    expect(pickRussianVoice([voice('Google US', 'en-US')])).toBeNull();
  });
});

describe('портреты тренеров', () => {
  it('находит тренеров в разметке и не берёт чужие картинки', () => {
    document.body.innerHTML = `
      <div class="coach-selector">
        <button><img src="https://images.chesscomfiles.com/coach/mae.png" alt="Coach Mae"></button>
        <button><img src="https://images.chesscomfiles.com/coach/dante.png" alt=""><span>Dante</span></button>
        <button><img src="https://evil.example/x.png" alt="Nadia"></button>
      </div>
      <img src="https://images.chesscomfiles.com/avatar.png" alt="Player">`;
    expect(coachesFromDom(document).map((coach) => coach.name)).toEqual(['Mae', 'Dante']);
  });
  it('находит тренеров в JSON любой вложенности', () => {
    const json = { data: { coaches: [{ id: 1, name: 'Nadia', images: {}, avatar: 'https://images.chesscomfiles.com/n.png?v=2' }] } };
    expect(coachesFromJson(json)).toEqual([{ name: 'Nadia', url: 'https://images.chesscomfiles.com/n.png?v=2' }]);
    expect(coachesFromJson({ name: 'Nadia', url: 'https://evil.example/n.png' })).toEqual([]);
  });
  it('пишет имена по-русски, даже незнакомые', () => {
    expect(['David', 'Mae', 'Sofia'].map(coachNameRu)).toEqual(['Дэвид', 'Мэй', 'Софиа']);
  });
  it('сохраняет только настоящие картинки', () => {
    expect(toDataUrl(new Uint8Array([0x89, 0x50, 0x4e, 0x47, 1]).buffer)).toMatch(/^data:image\/png;base64,/);
    expect(toDataUrl(new TextEncoder().encode('<html>').buffer as ArrayBuffer)).toBeNull();
  });
  it('Дэвид есть всегда', () => {
    expect(coachList([], 'strict')).toMatchObject([{ id: 'david', nameRu: 'Дэвид', source: 'bundled', tone: 'strict' }]);
    const mae = { id: 'mae', nameRu: 'Мэй', avatarDataUrl: 'data:', url: 'u' };
    expect(coachList([mae], 'friendly').map((coach) => coach.source)).toEqual(['bundled', 'chesscom_harvested']);
  });
});

describe('ИИ по личному ключу', () => {
  const claude: LlmSettings = { provider: 'claude', apiKey: 'ключ', model: 'claude-opus-5-6' };
  const explanation = explain(HANGS);
  const ask = (settings: LlmSettings) => askCoach(settings, HANGS, explanation, 'friendly', 1400);
  const answer = (body: unknown, status = 200) => {
    const mock = vi.fn(async () => Response.json(body, { status }));
    vi.stubGlobal('fetch', mock);
    return mock;
  };

  it('передаёт только факты анализа', () => {
    const facts = buildFacts(HANGS, explanation, 1400);
    expect(facts).toMatchObject({ сыграно: 'Nxe5', лучший_ход: 'Bb5', оценка_после_хода: '−1,8' });
    expect(JSON.stringify(facts)).not.toContain('Белые');
  });
  it('Claude: ключ в заголовке, ответ из текстовых блоков', async () => {
    const mock = answer({ stop_reason: 'end_turn', content: [{ type: 'thinking' }, { type: 'text', text: 'Конь на e5 теряется после Nxe5.' }] });
    expect(await ask(claude)).toBe('Конь на e5 теряется после Nxe5.');
    const [url, init] = mock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('https://api.anthropic.com/v1/messages');
    expect(init.headers).toMatchObject({ 'x-api-key': 'ключ' });
  });
  it('Gemini и Ollama', async () => {
    answer({ candidates: [{ content: { parts: [{ text: 'Ответ.' }] } }] });
    expect(await ask({ provider: 'gemini', apiKey: 'k', model: 'm' })).toBe('Ответ.');
    answer({ message: { content: 'Ответ.' } });
    expect(await ask({ provider: 'ollama', apiKey: '', model: 'm' })).toBe('Ответ.');
  });
  it('скрывает ответ с выдуманным ходом', async () => {
    answer({ stop_reason: 'end_turn', content: [{ type: 'text', text: 'Здесь выигрывало Qh5 с матом.' }] });
    await expect(ask(claude)).rejects.toThrow('Qh5');
  });
  it('не принимает поле и стоящую фигуру за выдуманный ход', () => {
    expect(inventedMoves('Конь Nf3 стоит хорошо, поле e4 защищено.', HANGS)).toEqual([]);
  });
  it('понятно сообщает об ошибках', async () => {
    answer({}, 401);
    await expect(ask(claude)).rejects.toThrow('Ключ не принят');
    answer({ stop_reason: 'refusal', content: [] });
    await expect(ask(claude)).rejects.toThrow('отказалась');
  });
});

describe('слой на доске', () => {
  it('учитывает переворот доски', () => {
    expect(cellOf('a1', false)).toEqual({ x: 0, y: 7 });
    expect(cellOf('a1', true)).toEqual({ x: 7, y: 0 });
    expect(cellOf('h2', true)).toEqual({ x: 0, y: 1 });
  });
  it('сверяет позицию на доске страницы', () => {
    const board = document.createElement('div');
    board.innerHTML = '<div class="piece wk square-51"></div><div class="piece bk square-58"></div>';
    expect(showsPosition(board, '4k3/8/8/8/8/8/8/4K3 w - - 0 1')).toBe(true);
    expect(showsPosition(board, '4k3/8/8/8/8/8/4P3/4K3 w - - 0 1')).toBe(false);
  });
});
