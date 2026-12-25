import { useState } from 'preact/hooks';
import type { Find, StoredReview } from '../core/library';
import { BadgeIcon } from './badges';
import { SceneView } from './BoardLayer';
import { DataTransfer } from './DataTransfer';
import { formatPercent } from './ProMetricsCard';

const dateRu = (iso: string | null) =>
  iso
    ? new Date(`${iso}T12:00:00`).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })
    : null;

const FILTERS_RU: Record<Find['badge'], string> = { trilliant: 'Триллианты', brilliant: 'Блестящие' };

const percent = (value: number | null) => (value === null ? '—' : `${Math.round(value)}%`);

export function HistoryView({ reviews, onOpen }: { reviews: StoredReview[]; onOpen: (review: StoredReview) => void }) {
  return (
    <section class="card">
      <h2>История разборов</h2>
      {reviews.length === 0 ? (
        <p class="muted">Здесь появятся разобранные партии. Они открываются сразу, без повторного расчёта.</p>
      ) : (
        <ul class="games">
          {reviews.map((review) => {
            const { game, accuracy, opening } = review;
            return (
              <li key={review.id}>
                <button type="button" onClick={() => onOpen(review)}>
                  <span class="outcome">{game.result === '*' ? '—' : game.result.replaceAll('1/2', '½')}</span>
                  <span class="pair">
                    <span>
                      <i class="stone white" />
                      {game.white.name} <small class="muted">{percent(accuracy.white)}</small>
                    </span>
                    <span>
                      <i class="stone black" />
                      {game.black.name} <small class="muted">{percent(accuracy.black)}</small>
                    </span>
                  </span>
                  <span class="muted when">
                    {opening.nameRu ?? 'Дебют не определён'}
                    {game.date && `, ${dateRu(game.date)}`}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
      <DataTransfer />
    </section>
  );
}

export function CollectionView({ finds, onOpen }: { finds: Find[]; onOpen: (find: Find) => void }) {
  const [filter, setFilter] = useState<'all' | Find['badge']>('all');
  const sorted = [...finds].sort(
    (a, b) =>
      Number(b.badge === 'trilliant') - Number(a.badge === 'trilliant') ||
      (b.date ?? '').localeCompare(a.date ?? '') ||
      b.savedAt - a.savedAt,
  );
  const shown = sorted.filter((find) => filter === 'all' || find.badge === filter);
  const count = (badge: Find['badge']) => finds.filter((find) => find.badge === badge).length;
  return (
    <section class="card">
      <h2>Коллекция находок</h2>
      {finds.length === 0 ? (
        <p class="muted">
          Сюда сами попадают ваши триллиантовые и блестящие ходы. Чтобы программа знала, за кого вы играли,
          укажите свой ник: найдите по нему партии и нажмите «Это мой ник».
        </p>
      ) : (
        <>
          <div class="filters" role="group" aria-label="Категория">
            {(['all', 'trilliant', 'brilliant'] as const).map((id) => (
              <button key={id} type="button" class="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>
                {id === 'all' ? `Все: ${finds.length}` : `${FILTERS_RU[id]}: ${count(id)}`}
              </button>
            ))}
          </div>
          <ul class="finds">
            {shown.map((find) => (
              <li key={find.id}>
                <button type="button" onClick={() => onOpen(find)}>
                  <div class="mini-board">
                    <SceneView
                      scene={{
                        fen: find.fenAfter,
                        highlights: [find.uci.slice(0, 2), find.uci.slice(2, 4)],
                        badge: { square: find.uci.slice(2, 4), badge: find.badge },
                      }}
                      flipped={find.color === 'b'}
                      virtual
                    />
                  </div>
                  <span class="find-title">
                    <BadgeIcon badge={find.badge} /> {find.fragment.split(' ').slice(0, 2).join(' ')}
                  </span>
                  <span>
                    {find.player} против {find.opponent}
                  </span>
                  <span class="muted">
                    {[
                      find.humanFindPct !== null && `нашли бы ${formatPercent(find.humanFindPct)}`,
                      find.sharpness !== null && `острота ${find.sharpness}`,
                      dateRu(find.date),
                    ]
                      .filter(Boolean)
                      .join(', ')}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
      <DataTransfer />
    </section>
  );
}
