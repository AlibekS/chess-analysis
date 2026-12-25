import type { MoveBadge } from '../core/types';

type BaseBadge = Extract<
  MoveBadge,
  'best' | 'excellent' | 'good' | 'inaccuracy' | 'mistake' | 'blunder'
>;

/** Базовая шкала этапа 1; остальные категории добавит этап 2. */
export const BADGES: Record<BaseBadge, { labelRu: string; color: string }> = {
  best: { labelRu: 'Лучший', color: '#81b64c' },
  excellent: { labelRu: 'Отличный', color: '#81b64c' },
  good: { labelRu: 'Неплохой', color: '#77915f' },
  inaccuracy: { labelRu: 'Неточность', color: '#f7c631' },
  mistake: { labelRu: 'Ошибка', color: '#ffa459' },
  blunder: { labelRu: 'Зевок', color: '#fa412d' },
};

export const BADGE_ORDER = Object.keys(BADGES) as BaseBadge[];

export function badgeInfo(badge: MoveBadge) {
  return BADGES[badge as BaseBadge] ?? BADGES.best;
}

const PATHS: Partial<Record<MoveBadge, string>> = {
  best: 'M10 3.6l1.9 4 4.4.5-3.3 3 .9 4.3-3.9-2.2-3.9 2.2.9-4.3-3.3-3 4.4-.5z',
  excellent:
    'M5 9h2v6H5zM8 9l2.4-4.8c1 0 1.6.7 1.5 1.7L11.6 8H15c.8 0 1.3.7 1.1 1.4l-1.2 4.6c-.2.6-.7 1-1.3 1H8z',
  good: 'M5.2 10.4l1.5-1.5 2.3 2.3 4.5-4.9 1.5 1.4-6 6.5z',
};

const GLYPHS: Partial<Record<MoveBadge, string>> = { inaccuracy: '?!', mistake: '?', blunder: '??' };

export function BadgeIcon({ badge }: { badge: MoveBadge }) {
  const { labelRu, color } = badgeInfo(badge);
  return (
    <svg class="badge" viewBox="0 0 20 20" role="img" aria-label={labelRu}>
      <title>{labelRu}</title>
      <circle cx="10" cy="10" r="10" fill={color} />
      {PATHS[badge] ? (
        <path d={PATHS[badge]} fill="#fff" />
      ) : (
        <text
          x="10"
          y="14.5"
          text-anchor="middle"
          font-size="12.5"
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
