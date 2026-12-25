import type { EngineMoveAnalysis, GameRecord, PlayerInfo, SideAccuracy } from '../core/types';
import { BADGE_ORDER, BadgeIcon, badgeInfo } from './badges';

interface SummaryProps {
  game: GameRecord;
  moves: (EngineMoveAnalysis | null)[];
  accuracy: SideAccuracy | null;
}

const player = ({ name, rating }: PlayerInfo) => (rating ? `${name} (${rating})` : name);
const percent = (value: number | null | undefined) =>
  value === null || value === undefined ? '—' : `${Math.round(value)}%`;

export function Summary({ game, moves, accuracy }: SummaryProps) {
  const count = (color: 'w' | 'b', badge: string) =>
    moves.filter((move) => move?.color === color && move.badge === badge).length;
  return (
    <section class="card" aria-label="Сводка партии">
      <table class="summary">
        <thead>
          <tr>
            <td>{game.result === '*' ? '' : game.result.replaceAll('1/2', '½')}</td>
            <th scope="col">{player(game.white)}</th>
            <th scope="col">{player(game.black)}</th>
          </tr>
        </thead>
        <tbody>
          <tr class="accuracy">
            <th scope="row">Точность</th>
            <td>{percent(accuracy?.white)}</td>
            <td>{percent(accuracy?.black)}</td>
          </tr>
          {BADGE_ORDER.map((badge) => (
            <tr key={badge}>
              <th scope="row">
                <span class="label">
                  <BadgeIcon badge={badge} />
                  {badgeInfo(badge).labelRu}
                </span>
              </th>
              <td>{count('w', badge)}</td>
              <td>{count('b', badge)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
