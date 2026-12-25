import { useState } from 'preact/hooks';
import type { Explanation } from '../core/explainerRu';

interface ExplainCardProps {
  explanation: Explanation;
  /** Запрос к ИИ; null, если ключ не настроен. */
  askAi: (() => Promise<string>) | null;
}

export function ExplainCard({ explanation, askAi }: ExplainCardProps) {
  const [ai, setAi] = useState<{ status: 'idle' | 'loading' | 'done' | 'error'; text: string }>({
    status: 'idle',
    text: '',
  });
  // Карточка создаётся заново для каждого хода, поэтому ответ к прошлому ходу сюда не попадёт.
  const ask = () => {
    setAi({ status: 'loading', text: '' });
    askAi!().then(
      (text) => setAi({ status: 'done', text }),
      (error: Error) => setAi({ status: 'error', text: error.message }),
    );
  };

  return (
    <section class="card explain" aria-label="Пояснение хода">
      {explanation.sections.map(({ title, text }) => (
        <div key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      ))}
      {askAi && (
        <div aria-live="polite">
          {ai.status === 'done' && (
            <>
              <h3>Подробнее от тренера (ИИ)</h3>
              <p>{ai.text}</p>
            </>
          )}
          {ai.status === 'error' && <p role="alert">{ai.text}</p>}
          {ai.status !== 'done' && (
            <button type="button" class="button" disabled={ai.status === 'loading'} onClick={ask}>
              {ai.status === 'loading' ? 'Тренер думает…' : '✨ Подробнее от тренера (ИИ)'}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
