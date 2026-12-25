import { useEffect, useState } from 'preact/hooks';
import { evalText } from '../core/evalText';
import { formatLine } from '../core/explainerRu';
import { analyzePosition, POSITION_DEPTH, type PositionAnalysis } from '../core/positionAnalysis';
import { BoardView } from './BoardView';
import { formatPercent } from './ProMetricsCard';

const LEVELS = [1000, 1200, 1400, 1600, 1800, 2000, 2200];

/** Разбор одной позиции: три линии движка и ходы, которые сыграли бы люди. */
export function PositionView({ fen }: { fen: string }) {
  const turn = fen.split(' ')[1] as 'w' | 'b';
  const [side, setSide] = useState(turn);
  const [elo, setElo] = useState(1400);
  const [result, setResult] = useState<PositionAnalysis>({ lines: [], human: null });
  const [error, setError] = useState<string | null>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setResult({ lines: [], human: null });
    setError(null);
    setActive(0);
    analyzePosition(fen, elo, controller.signal, (change) => {
      if (!controller.signal.aborted) setResult((current) => ({ ...current, ...change }));
    }).catch((reason: Error) => {
      if (!controller.signal.aborted) setError(reason.message);
    });
    return () => controller.abort();
  }, [fen, elo]);

  const line = result.lines[active];
  const uci = line?.pvUci[0];
  return (
    <div class="review">
      <div>
        <BoardView
          scene={{
            fen,
            ...(uci && {
              arrow: { from: uci.slice(0, 2), to: uci.slice(2, 4) },
              highlights: [uci.slice(0, 2), uci.slice(2, 4)],
            }),
          }}
          side={side}
          evaluation={result.lines[0] ? { line: result.lines[0], mover: turn } : null}
        />
        <button type="button" class="button flip" onClick={() => setSide(side === 'w' ? 'b' : 'w')}>
          Перевернуть доску
        </button>
      </div>
      <div class="position-panel">
        <section class="card">
          <h2>Ход {turn === 'w' ? 'белых' : 'чёрных'}</h2>
          {error ? (
            <p class="message-error" role="alert">
              {error}
            </p>
          ) : result.lines.length === 0 ? (
            <p class="muted">Stockfish 19 считает на глубину {POSITION_DEPTH}. Это может занять до полуминуты.</p>
          ) : (
            <ol class="engine-lines">
              {result.lines.map((item, i) => (
                <li key={item.multipv}>
                  <button type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
                    <b>{evalText(item, turn)}</b>
                    <span>{formatLine(fen, item.pvSan, 10)}</span>
                  </button>
                </li>
              ))}
            </ol>
          )}
        </section>
        <section class="card pro">
          <h3>Что сыграли бы любители</h3>
          <label class="level">
            Рейтинг
            <select value={elo} onChange={(event) => setElo(Number(event.currentTarget.value))}>
              {LEVELS.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </label>
          {result.human ? (
            <ul class="bars">
              {result.human.slice(0, 5).map((move) => (
                <li key={move.uci}>
                  <span class="san">{move.san}</span>
                  <span class="bar">
                    <span
                      style={{
                        width: `${move.probability * 100}%`,
                        background: move.uci === result.lines[0]?.pvUci[0] ? '#81b64c' : '#c9a24b',
                      }}
                    />
                  </span>
                  <span class="value">{formatPercent(move.probability * 100)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p class="muted">Прогноз Maia появится здесь.</p>
          )}
        </section>
      </div>
    </div>
  );
}
