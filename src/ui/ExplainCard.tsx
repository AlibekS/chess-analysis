import { useEffect, useRef, useState } from 'preact/hooks';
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
  // Ответ относится к одному ходу: опоздавший ответ к прошлому ходу отбрасывается.
  const current = useRef(explanation);
  useEffect(() => {
    current.current = explanation;
    setAi({ status: 'idle', text: '' });
  }, [explanation]);

  const ask = () => {
    const asked = explanation;
    const finish = (status: 'done' | 'error') => (text: string) => {
      if (current.current === asked) setAi({ status, text });
    };
    setAi({ status: 'loading', text: '' });
    askAi!().then(finish('done'), (error: Error) => finish('error')(error.message));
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
