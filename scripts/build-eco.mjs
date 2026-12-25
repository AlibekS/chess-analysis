/**
 * Собирает assets/eco.tsv из базы lichess-org/chess-openings (CC0).
 * Запуск: node scripts/build-eco.mjs <папка с a.tsv … e.tsv>
 *
 * Строка: код ECO, русское название, хеши позиций через пробел. Позиции без собственного
 * названия (промежуточные ходы дебютных линий) собраны в строке с пустыми первыми полями.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Chess } from 'chess.js';
import { translateName } from './eco-names.mjs';
import { positionHash } from '../src/core/positionHash.ts';

const source = process.argv[2];
const named = new Map();
const theory = new Set();
let full = 0;
let total = 0;
for (const letter of 'abcde') {
  const lines = readFileSync(join(source, `${letter}.tsv`), 'utf8').trim().split('\n').slice(1);
  for (const line of lines) {
    const [eco, name, pgn] = line.split('\t');
    const chess = new Chess();
    for (const san of pgn.split(' ').filter((token) => !token.endsWith('.'))) {
      chess.move(san);
      theory.add(positionHash(chess.fen()));
    }
    const nameRu = translateName(name);
    total += 1;
    if (nameRu.split(/[:,]/).length === name.split(/[:,]/).length) full += 1;
    named.set(positionHash(chess.fen()), `${eco}\t${nameRu}`);
  }
}
const groups = Map.groupBy(named, ([, title]) => title);
const rows = [...groups].map(([title, entries]) => `${title}\t${entries.map(([hash]) => hash).join(' ')}`);
rows.sort();
rows.push(`\t\t${[...theory].filter((hash) => !named.has(hash)).sort().join(' ')}`);
writeFileSync(new URL('../assets/eco.tsv', import.meta.url), `${rows.join('\n')}\n`);
console.log({ линий: total, переведеныПолностью: full, позиций: theory.size, названий: groups.size });
