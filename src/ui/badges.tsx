import type { MoveBadge } from '../core/types';

export const BADGES: Record<MoveBadge, { labelRu: string; color: string }> = {
  trilliant: { labelRu: 'Триллиантовый', color: '#a855f7' },
  brilliant: { labelRu: 'Блестящий', color: '#26c2a3' },
  great: { labelRu: 'Замечательный', color: '#749bbf' },
  best: { labelRu: 'Лучший', color: '#81b64c' },
  excellent: { labelRu: 'Отличный', color: '#81b64c' },
  good: { labelRu: 'Неплохой', color: '#77915f' },
  book: { labelRu: 'Теоретический', color: '#d5a47d' },
  tricky: { labelRu: 'Авантюрный', color: '#d946a6' },
  inaccuracy: { labelRu: 'Неточность', color: '#f7c631' },
  mistake: { labelRu: 'Ошибка', color: '#ffa459' },
  blunder: { labelRu: 'Зевок', color: '#fa412d' },
};

export const BADGE_ORDER = Object.keys(BADGES) as MoveBadge[];

const PATHS: Partial<Record<MoveBadge, string>> = {
  best: 'M10 3.6l1.9 4 4.4.5-3.3 3 .9 4.3-3.9-2.2-3.9 2.2.9-4.3-3.3-3 4.4-.5z',
  excellent:
    'M5 9h2v6H5zM8 9l2.4-4.8c1 0 1.6.7 1.5 1.7L11.6 8H15c.8 0 1.3.7 1.1 1.4l-1.2 4.6c-.2.6-.7 1-1.3 1H8z',
  good: 'M5.2 10.4l1.5-1.5 2.3 2.3 4.5-4.9 1.5 1.4-6 6.5z',
  book: 'M4.5 5.5c2-.7 3.7-.5 5 .5v8.7c-1.3-1-3-1.2-5-.5zM15.5 5.5c-2-.7-3.7-.5-5 .5v8.7c1.3-1 3-1.2 5-.5z',
  // Маска: два выреза глаз и улыбка.
  tricky:
    'M4.5 5.5c3.6 1 7.4 1 11 0v4.2c0 3.2-2.3 5.3-5.5 6-3.2-.7-5.5-2.8-5.5-6zM6.3 8.3c.7 1 1.9 1 2.7.2-.8-.8-1.9-.9-2.7-.2zM13.7 8.3c-.7 1-1.9 1-2.7.2.8-.8 1.9-.9 2.7-.2zM7.3 11.3c1.7 2.2 3.7 2.2 5.4 0-1.7.8-3.7.8-5.4 0z',
};

const GLYPHS: Partial<Record<MoveBadge, string>> = {
  trilliant: '!!!',
  brilliant: '!!',
  great: '!',
  inaccuracy: '?!',
  mistake: '?',
  blunder: '??',
};

export function BadgeIcon({ badge }: { badge: MoveBadge }) {
  const { labelRu, color } = BADGES[badge];
  return (
    <svg class="badge" viewBox="0 0 20 20" role="img" aria-label={labelRu}>
      <title>{labelRu}</title>
      <circle cx="10" cy="10" r="10" fill={color} />
      {PATHS[badge] ? (
        <path d={PATHS[badge]} fill="#fff" fill-rule="evenodd" />
      ) : (
        <text
          x="10"
          y="14.5"
          text-anchor="middle"
          font-size={badge === 'trilliant' ? '11' : '12.5'}
          font-weight="800"
          font-family="Arial, sans-serif"
          fill="#fff"
        >
          {GLYPHS[badge]}
        </text>
      )}
    </svg>
  );
}
