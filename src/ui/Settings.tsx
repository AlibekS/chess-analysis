import { useState } from 'preact/hooks';

interface SettingsProps {
  token: string;
  onSave: (token: string) => void;
}

/** Необязательный токен Lichess: без него Pro-метрики считает одна Maia. */
export function Settings({ token, onSave }: SettingsProps) {
  const [value, setValue] = useState(token);
  const [saved, setSaved] = useState(false);
  return (
    <details class="card settings">
      <summary>Настройки</summary>
      <form
        class="manual"
        onSubmit={(event) => {
          event.preventDefault();
          onSave(value.trim());
          setSaved(true);
        }}
      >
        <label for="cpc-token">Токен Lichess (необязательно)</label>
        <p class="muted small">
          С ним проценты в дебюте уточняются по реальным партиям Lichess. Создайте на сайте Lichess
          личный токен без единой галочки прав. Он хранится только в вашем браузере.
        </p>
        <input
          id="cpc-token"
          type="password"
          autocomplete="off"
          value={value}
          onInput={(event) => {
            setValue(event.currentTarget.value);
            setSaved(false);
          }}
        />
        <button type="submit" class="button">
          {saved ? 'Сохранено' : 'Сохранить'}
        </button>
      </form>
    </details>
  );
}
