import { useEffect, useState } from 'preact/hooks';

const AUTOPLAY_MS = 1_000;

const ICONS = {
  first: 'M6 5h2.4v14H6zM18.5 6.7L16.8 5l-7 7 7 7 1.7-1.7L13.2 12z',
  previous: 'M15.7 6.7L14 5l-7 7 7 7 1.7-1.7L10.4 12z',
  play: 'M7 4.5l12.5 7.5L7 19.5z',
  pause: 'M6.5 5h4v14h-4zM13.5 5h4v14h-4z',
  next: 'M8.3 6.7L10 5l7 7-7 7-1.7-1.7 5.3-5.3z',
  last: 'M15.6 5H18v14h-2.4zM5.5 6.7L7.2 5l7 7-7 7-1.7-1.7 5.3-5.3z',
};

interface MoveControlsProps {
  /** Выбранный полуход; 0: начальная позиция, null: ход ещё не выбран. */
  ply: number | null;
  lastPly: number;
  onSelect: (ply: number) => void;
}

/** Листание партии: к началу, назад, автопросмотр, вперёд, к концу. */
export function MoveControls({ ply, lastPly, onSelect }: MoveControlsProps) {
  const [playing, setPlaying] = useState(false);
  const current = ply ?? 0;
  const atEnd = current >= lastPly;

  useEffect(() => {
    if (!playing) return undefined;
    if (atEnd) {
      setPlaying(false);
      return undefined;
    }
    const timer = setTimeout(() => onSelect(current + 1), AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [playing, current, atEnd]);

  const button = (icon: keyof typeof ICONS, label: string, disabled: boolean, action: () => void) => (
    <button type="button" aria-label={label} title={label} disabled={disabled} onClick={action}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d={ICONS[icon]} fill="currentColor" />
      </svg>
    </button>
  );
  /** Ручное листание останавливает автопросмотр. */
  const go = (target: number) => () => {
    setPlaying(false);
    onSelect(target);
  };

  return (
    <nav class="controls" aria-label="Листание партии">
      {button('first', 'К начальной позиции', current === 0, go(0))}
      {button('previous', 'Предыдущий ход', current === 0, go(current - 1))}
      {playing
        ? button('pause', 'Пауза', false, () => setPlaying(false))
        : button('play', 'Просмотр партии', false, () => {
            if (atEnd || current === 0) onSelect(1);
            setPlaying(true);
          })}
      {button('next', 'Следующий ход', atEnd, go(current + 1))}
      {button('last', 'К последнему ходу', atEnd, go(lastPly))}
    </nav>
  );
}
