import { useEffect, useRef, useState } from 'preact/hooks';
import { readSetting, writeSetting } from '../core/gm';
import { loadNicks, NO_NICKS, saveNicks, type Nicks } from '../core/library';
import { LIBRARY_EVENT } from '../core/siteBridge';
import { DataTransfer } from './DataTransfer';
import { LLM_DEFAULTS, NO_LLM, type LlmProvider, type LlmSettings } from '../core/byokLlm';

export interface UserKeys {
  lichessToken: string;
  llm: LlmSettings;
  nicks: Nicks;
}

export function loadKeys(): UserKeys {
  return {
    nicks: loadNicks(),
    lichessToken: readSetting('lichessToken', ''),
    llm: { ...NO_LLM, ...readSetting<Partial<LlmSettings>>('llm', {}) },
  };
}

function saveKeys(keys: UserKeys): void {
  writeSetting('lichessToken', keys.lichessToken);
  writeSetting('llm', keys.llm);
  saveNicks(keys.nicks);
}

/** Вызывает обработчик, когда данные изменились снаружи: импорт файла или обмен с Chess.com. */
export function useLibraryChange(onChange: () => void): void {
  useEffect(() => {
    document.addEventListener(LIBRARY_EVENT, onChange);
    return () => document.removeEventListener(LIBRARY_EVENT, onChange);
  }, []);
}

/** Раздел «Настройки» сайта. */
export function SettingsPage() {
  return <Settings keys={loadKeys()} onSave={() => undefined} isOpen />;
}

interface SettingsProps {
  keys: UserKeys;
  /** Настройки уже записаны в хранилище. */
  onSave: (keys: UserKeys) => void;
  isOpen?: boolean;
}

/** Необязательные личные ключи: без них всё работает на Stockfish, Maia и детекторе мотивов. */
export function Settings({ keys, onSave, isOpen = false }: SettingsProps) {
  const [draft, setDraft] = useState(keys);
  const [saved, setSaved] = useState(false);
  // Импорт мог принести другие ники: иначе «Сохранить» затёрло бы их старыми полями.
  const stored = useRef(JSON.stringify(keys));
  useLibraryChange(() => {
    const next = loadKeys();
    if (JSON.stringify(next) === stored.current) return;
    stored.current = JSON.stringify(next);
    setDraft(next);
    setSaved(false);
    onSave(next);
  });
  const edit = (change: Partial<UserKeys>) => {
    setDraft({ ...draft, ...change });
    setSaved(false);
  };
  const { llm } = draft;
  const nicks = { ...NO_NICKS, ...draft.nicks };
  const defaults = llm.provider === 'none' ? null : LLM_DEFAULTS[llm.provider];

  return (
    <details class="card settings" open={isOpen}>
      <summary>Настройки</summary>
      <form
        class="manual"
        onSubmit={(event) => {
          event.preventDefault();
          const next = {
            nicks: { chesscom: nicks.chesscom.trim(), lichess: nicks.lichess.trim() },
            lichessToken: draft.lichessToken.trim(),
            llm: { ...llm, apiKey: llm.apiKey.trim(), model: llm.model.trim() || (defaults?.model ?? '') },
          };
          saveKeys(next);
          stored.current = JSON.stringify(next);
          onSave(next);
          setSaved(true);
        }}
      >
        <label for="cpc-nick-cc">Мой ник на Chess.com</label>
        <input
          id="cpc-nick-cc"
          autocomplete="off"
          spellcheck={false}
          value={nicks.chesscom}
          onInput={(event) => edit({ nicks: { ...nicks, chesscom: event.currentTarget.value } })}
        />
        <label for="cpc-nick-li">Мой ник на Lichess</label>
        <input
          id="cpc-nick-li"
          autocomplete="off"
          spellcheck={false}
          value={nicks.lichess}
          onInput={(event) => edit({ nicks: { ...nicks, lichess: event.currentTarget.value } })}
        />
        <p class="muted small">По нику в коллекцию попадают только ваши блестящие ходы.</p>

        <label for="cpc-token">Токен Lichess (необязательно)</label>
        <p class="muted small">
          С ним виден список партий Lichess, а проценты в дебюте уточняются по реальным партиям. Создайте на сайте Lichess
          личный токен без единой галочки прав.
        </p>
        <input
          id="cpc-token"
          type="password"
          autocomplete="off"
          value={draft.lichessToken}
          onInput={(event) => edit({ lichessToken: event.currentTarget.value })}
        />

        <label for="cpc-llm">Рассказ от ИИ (необязательно)</label>
        <p class="muted small">
          Модель получает только посчитанные факты об одном ходе. Запросы оплачиваются по вашему ключу.
        </p>
        <select
          id="cpc-llm"
          value={llm.provider}
          onChange={(event) => {
            const provider = event.currentTarget.value as LlmProvider;
            edit({
              llm: { provider, apiKey: '', model: provider === 'none' ? '' : LLM_DEFAULTS[provider].model },
            });
          }}
        >
          <option value="none">Выключен</option>
          {Object.entries(LLM_DEFAULTS).map(([id, { labelRu }]) => (
            <option key={id} value={id}>
              {labelRu}
            </option>
          ))}
        </select>
        {defaults && (
          <>
            {llm.provider !== 'ollama' && (
              <>
                <label for="cpc-llm-key">Ключ API</label>
                <input
                  id="cpc-llm-key"
                  type="password"
                  autocomplete="off"
                  value={llm.apiKey}
                  onInput={(event) => edit({ llm: { ...llm, apiKey: event.currentTarget.value } })}
                />
              </>
            )}
            <label for="cpc-llm-model">Модель</label>
            <input
              id="cpc-llm-model"
              value={llm.model}
              spellcheck={false}
              onInput={(event) => edit({ llm: { ...llm, model: event.currentTarget.value } })}
            />
          </>
        )}
        <p class="muted small">Ключи хранятся только в вашем браузере.</p>
        <button type="submit" class="button">
          {saved ? 'Сохранено' : 'Сохранить'}
        </button>
      </form>
      <DataTransfer />
    </details>
  );
}
