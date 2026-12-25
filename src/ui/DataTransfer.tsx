import { useRef, useState } from 'preact/hooks';
import { exportBackup, importBackup } from '../core/library';
import { LIBRARY_EVENT } from '../core/siteBridge';

/** Перенос коллекции, истории и настроек между компьютерами одним файлом. */
export function DataTransfer() {
  const [message, setMessage] = useState<{ text: string; isError: boolean } | null>(null);
  const input = useRef<HTMLInputElement>(null);

  const download = async () => {
    try {
      const backup = await exportBackup();
      const url = URL.createObjectURL(new Blob([JSON.stringify(backup)], { type: 'application/json' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = `chess-pro-coach-${backup.exportedAt.slice(0, 10)}.json`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
      setMessage({
        text: `В файле: находок ${backup.finds.length}, разборов ${backup.reviews.length}. Ключи и токены не сохранены.`,
        isError: false,
      });
    } catch (error) {
      setMessage({ text: `Не удалось сохранить файл: ${(error as Error).message}`, isError: true });
    }
  };

  const upload = async (file: File) => {
    try {
      const { finds, reviews } = await importBackup(await file.text());
      setMessage({ text: `Добавлено: находок ${finds}, разборов ${reviews}.`, isError: false });
      document.dispatchEvent(new Event(LIBRARY_EVENT));
    } catch (error) {
      setMessage({ text: (error as Error).message, isError: true });
    }
  };

  return (
    <div class="transfer">
      <h3>Коллекция, история и настройки</h3>
      <div class="row">
        <button type="button" class="button" onClick={() => void download()}>
          Экспорт в JSON
        </button>
        <button type="button" class="button" onClick={() => input.current?.click()}>
          Импорт из JSON
        </button>
      </div>
      <input
        ref={input}
        type="file"
        accept=".json,application/json"
        hidden
        aria-label="Файл для импорта"
        onChange={(event) => {
          const file = event.currentTarget.files?.[0];
          event.currentTarget.value = '';
          if (file) void upload(file);
        }}
      />
      {message && <p role={message.isError ? 'alert' : 'status'}>{message.text}</p>}
    </div>
  );
}
