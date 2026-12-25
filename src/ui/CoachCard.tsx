import type { AnalyzedMove, CoachProfile } from '../core/types';
import { evalText } from '../core/evalText';
import { BadgeIcon } from './badges';
import { formatClock, moveNumber } from './format';

interface CoachCardProps {
  coach: CoachProfile;
  move: AnalyzedMove | null;
  clockSec: number | null;
  /** Реплика тренера. */
  text: string;
}

export function CoachCard({ coach, move, clockSec, text }: CoachCardProps) {
  return (
    <section class="coach" aria-label={`Тренер ${coach.nameRu}`}>
      <img src={coach.avatarDataUrl} alt={`Тренер ${coach.nameRu}`} />
      <div class="bubble" aria-live="polite">
        {move && (
          <div class="bubble-head">
            <BadgeIcon badge={move.badge} />
            <span>
              {moveNumber(move)}
              {move.playedSan}
            </span>
            {clockSec !== null && (
              <span class="clock" title="Осталось на часах">
                {formatClock(clockSec)}
              </span>
            )}
            <span class="eval">{evalText(move.evalAfter, move.color)}</span>
          </div>
        )}
        <p>{text}</p>
      </div>
    </section>
  );
}
