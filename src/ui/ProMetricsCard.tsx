import type { AnalyzedMove, HumanPrediction } from '../core/types';

/** Проценты без ложной точности: редкие ходы не округляются до нуля. */
export function formatPercent(value: number): string {
  if (value > 0 && value < 1) return '<1%';
  return `${Math.round(value)}%`;
}

export function sharpnessLevel(value: number): { labelRu: string; color: string } {
  if (value <= 25) return { labelRu: 'спокойная', color: '#81b64c' };
  if (value <= 55) return { labelRu: 'напряжённая', color: '#f7c631' };
  return { labelRu: 'критически острая', color: '#fa6a3d' };
}

export function formatDelta(value: number): string {
  if (value === 0) return '0';
  return value > 0 ? `+${value}` : `−${Math.abs(value)}`;
}

const SOURCE_RU: Record<HumanPrediction['source'], string> = {
  maia: 'Прогноз Maia',
  lichess: 'Партии Lichess',
  hybrid: 'Maia и партии Lichess',
};

interface ProMetricsCardProps {
  move: AnalyzedMove | null;
  /** Рейтинг игрока, для которого сделан прогноз. */
  elo: number;
  /** Что показать, когда метрик нет. */
  message: string;
}

export function ProMetricsCard({ move, elo, message }: ProMetricsCardProps) {
  const pro = move?.pro;
  if (!move || !pro) {
    return (
      <section class="card pro" aria-label="Pro-метрики">
        <h3>Pro-метрики</h3>
        <p class="muted">{message}</p>
      </section>
    );
  }
  const level = sharpnessLevel(pro.sharpness);
  const top = pro.amateurTopMoves;
  const source = top[0]?.source ?? 'maia';
  // Сыгранный ход виден всегда, даже если любители его почти не находят.
  const rows = top.some((item) => item.uci === move.playedUci)
    ? top
    : [
        ...top.slice(0, 2),
        {
          uci: move.playedUci,
          san: move.playedSan,
          probability: pro.humanFindPct / 100,
          source,
        },
      ];
  return (
    <section class="card pro" aria-label="Pro-метрики">
      <dl class="tiles">
        <div>
          <dt>Нашли бы</dt>
          <dd>{formatPercent(pro.humanFindPct)}</dd>
        </div>
        <div>
          <dt>Острота</dt>
          <dd>
            <span class="dot" style={{ background: level.color }} />
            {pro.sharpness}
            <small>{level.labelRu}</small>
          </dd>
        </div>
        <div>
          <dt>Рейтинг*</dt>
          <dd>{formatDelta(pro.moveRatingDelta)}</dd>
        </div>
      </dl>
      <h3>Что сыграли бы любители</h3>
      <ul class="bars">
        {rows.map((item) => (
          <li key={item.uci} class={item.uci === move.playedUci ? 'played' : undefined}>
            <span class="san">{item.san}</span>
            <span class="bar">
              <span
                style={{
                  width: `${item.probability * 100}%`,
                  background: barColor(item.uci, move),
                }}
              />
            </span>
            <span class="value">{formatPercent(item.probability * 100)}</span>
          </li>
        ))}
      </ul>
      <p class="muted small">
        {SOURCE_RU[source]} для рейтинга {elo}. Зелёным отмечен лучший ход.
      </p>
    </section>
  );
}

function barColor(uci: string, move: AnalyzedMove): string {
  if (uci === move.bestUci) return '#81b64c';
  return uci === move.playedUci && move.winLossPct > 6.5 ? '#fa6a3d' : '#c9a24b';
}
