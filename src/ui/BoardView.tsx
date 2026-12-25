import { evalText } from '../core/evalText';
import type { EngineLine } from '../core/types';
import { SceneView, type BoardScene } from './BoardLayer';

export interface BoardPlayer {
  name: string;
  rating: number | null;
  clock: string | null;
}

interface BoardViewProps {
  scene: BoardScene;
  /** Кто внизу. */
  side: 'w' | 'b';
  /** Оценка позиции и сторона, с которой она посчитана. */
  evaluation: { line: EngineLine; mover: 'w' | 'b' } | null;
  players?: Record<'w' | 'b', BoardPlayer>;
}

function PlayerRow({ player }: { player: BoardPlayer }) {
  return (
    <div class="player">
      <b>{player.name}</b>
      {player.rating !== null && <span class="muted">({player.rating})</span>}
      {player.clock && <span class="player-clock">{player.clock}</span>}
    </div>
  );
}

/** Большая доска сайта со шкалой оценки. */
export function BoardView({ scene, side, evaluation, players }: BoardViewProps) {
  const other = side === 'w' ? 'b' : 'w';
  const win = evaluation ? evaluation.line.winPct : 50;
  const white = evaluation?.mover === 'b' ? 100 - win : win;
  const bottomShare = side === 'w' ? white : 100 - white;
  const text = evaluation ? evalText(evaluation.line, evaluation.mover) : '0,0';
  return (
    <div class="board-column">
      {players && <PlayerRow player={players[other]} />}
      <div class="board-row">
        <div class={`eval-bar ${side === 'w' ? 'white-bottom' : 'black-bottom'}`} role="img" aria-label={`Оценка: ${text}`}>
          <div style={{ height: `${bottomShare}%` }} />
          <span class={white >= 50 === (side === 'w') ? 'at-bottom' : 'at-top'}>{text.replace(/^[+−]/, '')}</span>
        </div>
        <div class="board">
          <SceneView scene={scene} flipped={side === 'b'} virtual />
        </div>
      </div>
      {players && <PlayerRow player={players[side]} />}
    </div>
  );
}
