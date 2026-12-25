import { DEFAULT_POSITION } from 'chess.js';
import ecoTsv from '../../assets/eco.tsv?raw';
import { positionHash } from './positionHash';
import type { GameRecord } from './types';

export interface Opening {
  /** Сколько первых полуходов партии идут по теории. */
  bookPlies: number;
  eco: string | null;
  nameRu: string | null;
}

interface Title {
  eco: string;
  nameRu: string;
}

let positions: Map<string, Title | null> | null = null;

function book(): Map<string, Title | null> {
  if (positions) return positions;
  positions = new Map();
  for (const row of ecoTsv.trimEnd().split('\n')) {
    const [eco, nameRu, hashes] = row.split('\t');
    const title = eco && nameRu ? { eco, nameRu } : null;
    for (const hash of hashes!.split(' ')) positions.set(hash, title);
  }
  return positions;
}

/** Определяет дебют по позициям, поэтому перестановки ходов не мешают. */
export function findOpening(game: GameRecord): Opening {
  const opening: Opening = { bookPlies: 0, eco: null, nameRu: null };
  if (game.initialFen !== DEFAULT_POSITION) return opening;
  for (const move of game.moves) {
    const title = book().get(positionHash(move.fenAfter));
    if (title === undefined) break;
    opening.bookPlies = move.ply;
    if (title) Object.assign(opening, title);
  }
  return opening;
}
