import davidPortrait from '../../assets/coaches/david.png?inline';
import type { EngineMoveAnalysis } from '../core/types';
import { BadgeIcon } from './badges';
import { describeMove, formatClock, formatEval, moveNumber } from './format';

export { davidPortrait };

interface CoachCardProps {
  move: EngineMoveAnalysis | null;
  clockSec: number | null;
  /** Реплика, когда ход не выбран. */
  message: string;
}

export function CoachCard({ move, clockSec, message }: CoachCardProps) {
  return (
    <section aria-label="Тренер Дэвид">
      <div class="coach">
        <img src={davidPortrait} alt="Тренер Дэвид" />
        <div class="bubble" aria-live="polite">
          {move ? (
            <>
              <div class="bubble-head">
                <BadgeIcon badge={move.badge} />
                <span>
                  {moveNumber(move)}
                  {move.playedSan}
                </span>
                <span class="eval">{formatEval(move.evalAfter, move.color)}</span>
              </div>
              <p>{describeMove(move)}</p>
              {clockSec !== null && <p>Осталось на часах: {formatClock(clockSec)}</p>}
            </>
          ) : (
            <p>{message}</p>
          )}
        </div>
      </div>
    </section>
  );
}
