import { Board, fileOf, type PieceRef } from './board';
import { evalText } from './evalText';
import { detectMotifs, type Motif, type MotifCode, type MoveContext } from './motifsDetector';
import { isFeminine, joinAnd, pieceAt, pieceName, plural } from './russian';
import type { AnalyzedMove, CoachProfile, MoveBadge } from './types';

/**
 * Объяснения тренера. Каждая фраза опирается на найденный мотив, линию Stockfish или
 * прогноз Maia: если факта нет, фразы тоже нет.
 */

export type Tone = CoachProfile['tone'];

type Kind = 'tactic' | 'attack' | 'defence' | 'position' | 'minus';

interface Phrase {
  kind: Kind;
  /** Важность: в комментарий попадают самые весомые мотивы. */
  weight: number;
  /** Мотивы одной группы говорят об одном и том же, остаётся сильнейший. */
  group?: string;
  /** Глагольная фраза с подразумеваемым «ход»: «связывает коня c6 с королём». */
  say: string | ((motif: Motif) => string);
}

const main = (m: Motif) => m.piece as PieceRef;
const target = (m: Motif, i = 0) => m.targets![i]!;
const underFire = (m: Motif) => joinAnd(m.targets!.map((t) => pieceAt(t, 'nom')));
const line = (m: Motif) => `«${main(m).square[0]}»`;

const PHRASES: Record<MotifCode, Phrase> = {
  checkmate: { kind: 'tactic', weight: 200, say: 'ставит мат' },
  back_rank_mate: { kind: 'tactic', weight: 200, say: 'ставит мат по последней горизонтали: король заперт своими пешками' },
  smothered_mate: { kind: 'tactic', weight: 200, say: 'ставит спёртый мат конём: король заперт своими фигурами' },
  supported_queen_mate: { kind: 'tactic', weight: 200, say: 'ставит мат ферзём вплотную к королю' },
  pawn_mate: { kind: 'tactic', weight: 200, say: 'ставит мат пешкой' },
  stalemate: { kind: 'minus', weight: 200, say: 'приводит к ничейному пату' },
  dead_draw: { kind: 'position', weight: 150, say: 'оставляет на доске ничейный материал' },
  repetition: { kind: 'position', weight: 150, say: 'делает ничью третьим повторением позиции' },
  double_check: { kind: 'attack', weight: 88, group: 'check', say: 'даёт двойной шах' },
  discovered_check: { kind: 'attack', weight: 82, group: 'check', say: (m) => `открывает шах со стороны ${pieceAt(main(m), 'gen')}` },
  check: { kind: 'attack', weight: 40, group: 'check', say: 'даёт шах' },

  wins_free_piece: { kind: 'tactic', weight: 86, group: 'capture', say: (m) => `забирает ${pieceAt(main(m), 'acc')}` },
  wins_free_pawn: { kind: 'tactic', weight: 60, group: 'capture', say: (m) => `забирает пешку ${main(m).square}` },
  wins_exchange: { kind: 'tactic', weight: 80, group: 'capture', say: 'выигрывает качество' },
  wins_material: { kind: 'tactic', weight: 78, group: 'capture', say: (m) => `выгодно забирает ${pieceAt(main(m), 'acc')}` },
  trade_queens: { kind: 'position', weight: 48, group: 'capture', say: 'разменивает ферзей' },
  trade_rooks: { kind: 'position', weight: 38, group: 'capture', say: 'разменивает ладьи' },
  trade_minors: { kind: 'position', weight: 34, group: 'capture', say: 'разменивает лёгкие фигуры' },
  recapture: { kind: 'position', weight: 32, group: 'capture', say: (m) => `бьёт в ответ на ${main(m).square}` },
  gives_bishop_pair: { kind: 'minus', weight: 30, say: 'отдаёт преимущество двух слонов' },
  breaks_bishop_pair: { kind: 'position', weight: 36, say: 'лишает соперника преимущества двух слонов' },
  en_passant: { kind: 'position', weight: 42, say: 'берёт пешку на проходе' },
  captures_to_center: { kind: 'position', weight: 26, say: 'бьёт пешкой в сторону центра' },
  simplifies_ahead: { kind: 'position', weight: 52, say: 'упрощает игру с лишним материалом' },
  opposite_bishops: { kind: 'position', weight: 44, say: 'оставляет на доске разноцветных слонов' },

  promotion: { kind: 'tactic', weight: 90, group: 'pawn', say: 'проводит пешку в ферзи' },
  underpromotion: { kind: 'tactic', weight: 90, group: 'pawn', say: (m) => `превращает пешку в ${pieceName(main(m).type, 'acc')}` },
  promotion_threat: { kind: 'attack', weight: 76, group: 'pawn', say: 'грозит провести пешку в ферзи' },

  fork_knight: { kind: 'tactic', weight: 85, group: 'double', say: (m) => `ставит вилку конём: под ударом ${underFire(m)}` },
  fork_bishop: { kind: 'tactic', weight: 83, group: 'double', say: (m) => `наносит двойной удар слоном: под ударом ${underFire(m)}` },
  fork_rook: { kind: 'tactic', weight: 82, group: 'double', say: (m) => `наносит двойной удар ладьёй: под ударом ${underFire(m)}` },
  fork_queen: { kind: 'tactic', weight: 82, group: 'double', say: (m) => `наносит двойной удар ферзём: под ударом ${underFire(m)}` },
  fork_pawn: { kind: 'tactic', weight: 84, group: 'double', say: (m) => `ставит вилку пешкой: под ударом ${underFire(m)}` },
  fork_king: { kind: 'tactic', weight: 72, group: 'double', say: (m) => `нападает королём сразу на две цели: под ударом ${underFire(m)}` },
  royal_fork: { kind: 'tactic', weight: 95, group: 'double', say: 'ставит вилку королю и ферзю' },
  pin_absolute: { kind: 'tactic', weight: 68, group: 'line', say: (m) => `связывает ${pieceAt(target(m), 'acc')} с королём` },
  pin_to_queen: { kind: 'tactic', weight: 62, group: 'line', say: (m) => `связывает ${pieceAt(target(m), 'acc')} с ферзём` },
  pin_to_rook: { kind: 'tactic', weight: 56, group: 'line', say: (m) => `связывает ${pieceAt(target(m), 'acc')} с ладьёй` },
  skewer: { kind: 'tactic', weight: 84, group: 'line', say: (m) => `наносит сквозной удар: под боем ${pieceAt(target(m), 'nom')}, а за ${isFeminine(target(m).type) ? 'ней' : 'ним'} ${pieceAt(target(m, 1), 'nom')}` },
  discovered_attack: { kind: 'tactic', weight: 79, say: (m) => `вскрывает нападение: ${pieceAt(main(m), 'nom')} бьёт на ${pieceAt(target(m), 'acc')}` },

  attacks_queen: { kind: 'attack', weight: 58, group: 'threat', say: (m) => `нападает на ${pieceAt(target(m), 'acc')}` },
  attacks_rook: { kind: 'attack', weight: 54, group: 'threat', say: (m) => `нападает на ${pieceAt(target(m), 'acc')}` },
  attacks_loose_piece: { kind: 'attack', weight: 50, group: 'threat', say: (m) => `нападает на ${pieceAt(target(m), 'acc')}` },
  attacks_pinned_piece: { kind: 'attack', weight: 57, group: 'threat', say: (m) => `усиливает давление на ${isFeminine(target(m).type) ? 'связанную' : 'связанного'} ${pieceAt(target(m), 'acc')}` },
  traps_piece: { kind: 'tactic', weight: 87, group: 'threat', say: (m) => `ловит ${pieceAt(target(m), 'acc')}` },
  traps_queen: { kind: 'tactic', weight: 94, group: 'threat', say: (m) => `ловит ${pieceAt(target(m), 'acc')}` },
  mate_threat: { kind: 'attack', weight: 80, say: 'грозит матом следующим ходом' },
  counter_threat: { kind: 'attack', weight: 66, group: 'threat', say: (m) => `создаёт встречное нападение на ${pieceAt(target(m), 'acc')}` },

  removes_defender: { kind: 'tactic', weight: 81, say: (m) => `уничтожает защитника ${pieceAt(target(m), 'gen')}` },
  deflection: { kind: 'tactic', weight: 89, group: 'idea', say: (m) => `отвлекает ${pieceAt(main(m), 'acc')} от защиты` },
  decoy: { kind: 'tactic', weight: 88, group: 'idea', say: (m) => `завлекает ${pieceAt(main(m), 'acc')} под следующий удар` },
  overload: { kind: 'tactic', weight: 74, group: 'idea', say: (m) => `перегружает ${pieceAt(main(m), 'acc')}: ${isFeminine(main(m).type) ? 'она одна' : 'он один'} защищает ${joinAnd(m.targets!.map((t) => pieceAt(t, 'acc')))}` },
  interference: { kind: 'tactic', weight: 82, group: 'idea', say: (m) => `перекрывает защиту ${pieceAt(target(m), 'gen')}` },
  zwischenzug: { kind: 'tactic', weight: 77, group: 'idea', say: 'вставляет промежуточный ход вместо немедленного взятия' },
  sacrifice_queen: { kind: 'tactic', weight: 99, group: 'sacrifice', say: 'жертвует ферзя' },
  sacrifice_rook: { kind: 'tactic', weight: 96, group: 'sacrifice', say: 'жертвует ладью' },
  sacrifice_exchange: { kind: 'tactic', weight: 93, group: 'sacrifice', say: 'жертвует качество' },
  sacrifice_piece: { kind: 'tactic', weight: 94, group: 'sacrifice', say: (m) => `жертвует ${pieceName(main(m).type, 'acc')}` },
  gambit: { kind: 'attack', weight: 55, group: 'sacrifice', say: 'предлагает пешку в духе гамбита' },

  escapes_check: { kind: 'defence', weight: 30, group: 'check-answer', say: 'уводит короля из-под шаха' },
  blocks_check: { kind: 'defence', weight: 31, group: 'check-answer', say: (m) => `закрывает короля от шаха ${pieceName(main(m).type, 'ins')}` },
  captures_checker: { kind: 'defence', weight: 45, group: 'check-answer', say: 'снимает шах взятием' },
  saves_piece: { kind: 'defence', weight: 53, group: 'save', say: (m) => `уводит ${pieceName(main(m).type, 'acc')} из-под удара` },
  defends_piece: { kind: 'defence', weight: 52, group: 'save', say: (m) => `защищает ${pieceAt(target(m), 'acc')}` },
  removes_attacker: { kind: 'defence', weight: 64, group: 'save', say: (m) => `снимает нападение на ${pieceAt(target(m), 'acc')}` },
  blocks_attack: { kind: 'defence', weight: 51, group: 'save', say: (m) => `перекрывает нападение на ${pieceAt(target(m), 'acc')}` },
  parries_mate: { kind: 'defence', weight: 83, say: 'отражает угрозу мата' },
  unpins: { kind: 'defence', weight: 47, say: (m) => `освобождает ${pieceAt(main(m), 'acc')} от связки` },
  luft: { kind: 'defence', weight: 35, say: 'делает форточку королю' },

  castle_short: { kind: 'defence', weight: 56, say: 'прячет короля короткой рокировкой' },
  castle_long: { kind: 'defence', weight: 56, say: 'прячет короля длинной рокировкой' },
  loses_castling: { kind: 'minus', weight: 50, say: 'лишает короля рокировки' },
  king_exposed: { kind: 'minus', weight: 62, say: 'слишком рано выводит короля из укрытия' },
  king_activity: { kind: 'position', weight: 37, say: 'активизирует короля' },
  opposition: { kind: 'position', weight: 59, say: 'занимает оппозицию' },
  king_escorts_passer: { kind: 'position', weight: 49, say: (m) => `подводит короля к проходной ${main(m).square}` },
  weakens_king: { kind: 'minus', weight: 46, say: 'ослабляет пешечное прикрытие своего короля' },
  pawn_storm: { kind: 'attack', weight: 46, say: 'ведёт пешку на короля соперника' },
  attacks_king_zone: { kind: 'attack', weight: 53, say: (m) => `подключает ${pieceName(main(m).type, 'acc')} к атаке на короля` },
  breaks_king_shield: { kind: 'attack', weight: 65, say: 'разрушает пешечное прикрытие короля' },
  cuts_off_king: { kind: 'position', weight: 47, say: 'отрезает короля соперника ладьёй' },

  develops_knight: { kind: 'position', weight: 33, group: 'develop', say: 'развивает коня' },
  develops_bishop: { kind: 'position', weight: 33, group: 'develop', say: 'развивает слона' },
  fianchetto: { kind: 'position', weight: 34, group: 'develop', say: 'выводит слона на большую диагональ' },
  early_queen: { kind: 'minus', weight: 42, say: 'выводит ферзя раньше лёгких фигур' },
  moves_twice: { kind: 'minus', weight: 33, say: 'тратит второй ход на ту же фигуру вместо развития новой' },
  center_pawn: { kind: 'position', weight: 36, group: 'center', say: 'занимает центр пешкой' },
  undermines_center: { kind: 'position', weight: 43, group: 'center', say: (m) => `подрывает центральную пешку ${target(m).square}` },
  connects_rooks: { kind: 'position', weight: 29, say: 'связывает ладьи' },
  opens_bishop: { kind: 'position', weight: 27, say: (m) => `открывает дорогу слону ${main(m).square}` },
  prevents_pin: { kind: 'defence', weight: 28, say: (m) => `не пускает фигуры соперника на ${pinSquare(main(m).square)}` },
  retreat: { kind: 'position', weight: 18, say: (m) => `отводит ${pieceName(main(m).type, 'acc')} назад` },

  open_file: { kind: 'position', weight: 45, group: 'file', say: (m) => `ставит ладью на открытую линию ${line(m)}` },
  semi_open_file: { kind: 'position', weight: 36, group: 'file', say: (m) => `ставит ладью на полуоткрытую линию ${line(m)}` },
  seventh_rank: { kind: 'attack', weight: 61, group: 'file', say: (m) => `вторгается ладьёй на ${main(m).square[1] === '7' ? 'седьмую' : 'вторую'} горизонталь` },
  doubles_rooks: { kind: 'position', weight: 48, group: 'file', say: 'сдваивает ладьи' },
  battery_diagonal: { kind: 'attack', weight: 49, say: 'выстраивает ферзя и слона в батарею по диагонали' },
  battery_file: { kind: 'position', weight: 46, group: 'file', say: 'выстраивает ферзя и ладью в батарею по вертикали' },
  rook_behind_passer: { kind: 'position', weight: 50, group: 'file', say: (m) => `ставит ладью позади проходной ${target(m).square}` },
  knight_outpost: { kind: 'position', weight: 55, group: 'knight', say: (m) => `занимает конём форпост ${main(m).square}` },
  knight_center: { kind: 'position', weight: 37, group: 'knight', say: (m) => `ставит коня в центр на ${main(m).square}` },
  knight_rim: { kind: 'minus', weight: 26, group: 'knight', say: 'уводит коня на край доски' },
  long_diagonal: { kind: 'position', weight: 38, say: 'ставит слона на большую диагональ' },

  creates_passer: { kind: 'position', weight: 57, group: 'pawn', say: (m) => `создаёт проходную пешку ${main(m).square}` },
  pushes_passer: { kind: 'position', weight: 51, group: 'pawn', say: 'продвигает проходную пешку' },
  protected_passer: { kind: 'position', weight: 58, group: 'pawn', say: (m) => `получает защищённую проходную на ${main(m).square}` },
  connected_passers: { kind: 'position', weight: 63, group: 'pawn', say: 'получает две связанные проходные' },
  blockades_passer: { kind: 'defence', weight: 44, say: (m) => `блокирует проходную ${target(m).square}` },
  doubles_enemy_pawns: { kind: 'position', weight: 41, group: 'structure', say: 'сдваивает пешки соперника' },
  doubles_own_pawns: { kind: 'minus', weight: 29, group: 'structure', say: 'сдваивает собственные пешки' },
  isolates_enemy_pawn: { kind: 'position', weight: 39, group: 'structure', say: (m) => `оставляет пешку ${main(m).square} соперника без соседок` },
  isolates_own_pawn: { kind: 'minus', weight: 28, group: 'structure', say: (m) => `изолирует свою пешку ${main(m).square}` },
  pawn_break: { kind: 'position', weight: 40, group: 'center', say: (m) => `вскрывает игру ударом по пешке ${target(m).square}` },
  gains_space: { kind: 'position', weight: 31, group: 'center', say: 'захватывает пространство' },

  hangs_moved_piece: { kind: 'minus', weight: 92, group: 'hang', say: (m) => `ставит ${pieceAt(main(m), 'acc')} под бой` },
  undefends_piece: { kind: 'minus', weight: 91, group: 'hang', say: (m) => `оставляет ${pieceAt(main(m), 'acc')} под боем` },
  leaves_hanging: { kind: 'minus', weight: 90, group: 'hang', say: (m) => `не спасает ${pieceAt(main(m), 'acc')} от взятия` },
};

/** a3 держит b4, h6 держит g5 и так далее. */
function pinSquare(pawn: string): string {
  const file = fileOf(pawn) === 0 ? 'b' : 'g';
  return file + (pawn[1] === '3' ? '4' : '5');
}

const TONE_BONUS: Record<Tone, Partial<Record<Kind, number>>> = {
  friendly: {},
  strict: { position: 12, defence: 6 },
  tactical: { attack: 18, tactic: 10 },
};

export function describeMotif(motif: Motif): string {
  const { say } = PHRASES[motif.code];
  return typeof say === 'string' ? say : say(motif);
}

export const motifKind = (code: MotifCode): Kind => PHRASES[code].kind;

/** Самые важные мотивы без повторов по смыслу. */
export function pickMotifs(motifs: Motif[], tone: Tone, limit: number, kinds?: Kind[]): Motif[] {
  const score = (m: Motif) => PHRASES[m.code].weight + (TONE_BONUS[tone][PHRASES[m.code].kind] ?? 0);
  const groups = new Set<string>();
  return motifs
    .filter((m) => (kinds ? kinds.includes(PHRASES[m.code].kind) : PHRASES[m.code].kind !== 'minus'))
    .sort((a, b) => score(b) - score(a))
    .filter((m) => {
      const group = PHRASES[m.code].group ?? m.code;
      if (groups.has(group)) return false;
      groups.add(group);
      return true;
    })
    .slice(0, limit);
}

const VERDICTS: Record<Tone, Record<MoveBadge, string[]>> = {
  friendly: {
    trilliant: ['Невероятная находка!', 'Такие ходы запоминают надолго!'],
    brilliant: ['Блестяще!', 'Очень красиво!'],
    great: ['Замечательный ход!', 'Отличное решение в сложный момент!'],
    best: ['Сильнейший ход.', 'Точно сыграно.', 'Лучше не придумать.'],
    excellent: ['Отличный ход.', 'Очень хорошо.'],
    good: ['Неплохой ход.', 'Нормальное продолжение.'],
    book: ['Теоретический ход.', 'Это известная теория.'],
    tricky: ['Хитро!', 'Интересная ловушка.'],
    inaccuracy: ['Небольшая неточность.', 'Можно было точнее.'],
    mistake: ['Это ошибка.', 'Здесь стоило подумать ещё.'],
    blunder: ['Увы, это зевок.', 'Обидный зевок.'],
  },
  strict: {
    trilliant: ['Триллиантовый ход.'],
    brilliant: ['Блестящий ход.'],
    great: ['Единственное верное решение.'],
    best: ['Сильнейший ход.'],
    excellent: ['Хороший ход.'],
    good: ['Приемлемо.'],
    book: ['Теория.'],
    tricky: ['Практичный, но не лучший ход.'],
    inaccuracy: ['Неточность.'],
    mistake: ['Ошибка.'],
    blunder: ['Зевок.'],
  },
  tactical: {
    trilliant: ['Вот это удар!'],
    brilliant: ['Блестящий удар!', 'Красота атаки!'],
    great: ['Точно в цель!'],
    best: ['Сильнейший ход.', 'В самую точку.'],
    excellent: ['Энергично сыграно.'],
    good: ['Можно и так, но не хватает остроты.', 'Слишком спокойно, но терпимо.'],
    book: ['Теория.'],
    tricky: ['Обожаю такие ловушки!'],
    inaccuracy: ['Инициатива уходит.', 'Неточность.'],
    mistake: ['Удар пропущен.', 'Ошибка.'],
    blunder: ['Зевок!', 'Грубый просмотр!'],
  },
};

/** Сравнение для режима «Лучший ход»: что сыграно и что давала первая линия. */
export function compareWithBest(move: AnalyzedMove, previous: AnalyzedMove | null, tone: Tone): string {
  const best = move.linesBefore[0]!;
  const bestEval = evalText(best, move.color);
  if (move.playedUci === move.bestUci) return `${move.playedSan} и есть лучший ход (${bestEval}).`;
  const motifs = detectMotifs(move.fenBefore, move.bestUci, {
    line: best.pvUci.slice(1),
    previous: asPrevious(previous),
    ply: move.ply,
  });
  const why = say(pickMotifs(motifs, tone, 2));
  return (
    `Сыграно ${move.playedSan} (${evalText(move.evalAfter, move.color)}). ` +
    `Лучший ход ${move.bestSan} (${bestEval})${why ? `: ${why}` : ''}.`
  );
}

const isBad = (badge: MoveBadge) => badge === 'inaccuracy' || badge === 'mistake' || badge === 'blunder';

export interface ExplainInput {
  move: AnalyzedMove;
  /** Предыдущий ход партии. */
  previous: AnalyzedMove | null;
  openingRu: string | null;
  tone: Tone;
  /** Рейтинг, для которого посчитан прогноз Maia. */
  elo: number;
  isRepetition?: boolean;
}

export interface ExplanationSection {
  title: string;
  text: string;
}

export interface Explanation {
  motifs: MotifCode[];
  short: string;
  sections: ExplanationSection[];
  /** Все разделы одним текстом (detailedExplainRu из контракта). */
  detailed: string;
}

interface Facts {
  played: Motif[];
  best: Motif[];
  reply: Motif[];
  replySan: string | null;
}

type Played = Pick<AnalyzedMove, 'fenBefore' | 'playedUci' | 'playedSan'>;

function asPrevious(move: Played | null): MoveContext['previous'] {
  if (!move) return null;
  const to = move.playedUci.slice(2, 4);
  const lost = Board.fromFen(move.fenBefore).get(to)?.type;
  return { to, captured: move.playedSan.includes('x'), ...(lost && { lost }) };
}

function collectFacts({ move, previous, isRepetition }: ExplainInput): Facts {
  const last = asPrevious(previous);
  const replies = move.evalAfter.pvUci;
  const bestLine = move.linesBefore[0]!.pvUci;
  const isBest = move.playedUci === move.bestUci;
  const played = detectMotifs(move.fenBefore, move.playedUci, {
    line: replies,
    previous: last,
    ply: move.ply,
    isRepetition: isRepetition ?? false,
  });
  return {
    played,
    best: isBest
      ? played
      : detectMotifs(move.fenBefore, move.bestUci, { line: bestLine.slice(1), previous: last, ply: move.ply }),
    reply: replies[0]
      ? detectMotifs(move.fenAfter, replies[0], {
          line: replies.slice(1),
          previous: asPrevious(move),
          ply: move.ply + 1,
        })
      : [],
    replySan: move.evalAfter.pvSan[0] ?? null,
  };
}

/** Перечисление мотивов. Фраза с двоеточием одна и всегда последняя, иначе список не читается. */
function say(motifs: Motif[]): string {
  const phrases = motifs.map(describeMotif);
  const simple = phrases.filter((phrase) => !/[:,]/.test(phrase));
  const long = phrases.find((phrase) => /[:,]/.test(phrase));
  return joinAnd(long ? [...simple, long] : simple);
}
const inMoves = (n: number) => `${n} ${plural(n, 'ход', 'хода', 'ходов')}`;

/** Состояние партии глазами игрока: прошедшее и настоящее время уже согласованы. */
function standing(winPct: number): { was: string; now: string } {
  if (winPct >= 85) return { was: 'Партия была выиграна', now: 'победа близка' };
  if (winPct >= 62) return { was: 'Был явный перевес', now: 'перевес уже невелик' };
  if (winPct > 38) return { was: 'Игра была равной', now: 'шансы равны' };
  if (winPct > 15) return { was: 'Положение было трудным', now: 'приходится защищаться' };
  return { was: 'Положение было тяжёлым', now: 'партия проиграна' };
}

/** Жертва, которую опроверг движок, это просто потеря фигуры. */
function failedSacrifice(motif: Motif, move: AnalyzedMove): Motif {
  if (!motif.code.startsWith('sacrifice')) return motif;
  const isMoved = motif.piece?.square === move.playedUci.slice(2, 4);
  return { ...motif, code: isMoved ? 'hangs_moved_piece' : 'undefends_piece' };
}

/** Мат, который ход допускает или упускает: важнее любой потери материала. */
function mateProblem(move: AnalyzedMove, facts: Facts): string | null {
  const best = move.linesBefore[0]!;
  const after = move.evalAfter;
  if (after.mateIn !== null && after.mateIn < 0 && !(best.mateIn !== null && best.mateIn < 0)) {
    return `Теперь соперник ставит мат в ${inMoves(-after.mateIn)}, начиная с ${facts.replySan}.`;
  }
  if (best.mateIn !== null && best.mateIn > 0 && !(after.mateIn !== null && after.mateIn > 0)) {
    return `Упущен мат в ${inMoves(best.mateIn)}.`;
  }
  return null;
}

/** Почему ход плох: мат, конкретный ответ соперника или смена оценки. */
function whyBad(move: AnalyzedMove, facts: Facts, tone: Tone): string {
  const best = move.linesBefore[0]!;
  const after = move.evalAfter;
  const mate = mateProblem(move, facts);
  if (mate) return mate;
  const punish = pickMotifs(facts.reply, tone, 1, ['tactic', 'attack']).filter(
    (m) => PHRASES[m.code].weight >= 50,
  );
  if (punish.length > 0 && facts.replySan) return `Соперник отвечает ${facts.replySan} и ${say(punish)}.`;
  const from = standing(best.winPct);
  const to = standing(after.winPct);
  if (from.was !== to.was) return `${from.was}, а теперь ${to.now}.`;
  return `Оценка меняется с ${evalText(best, move.color)} на ${evalText(after, move.color)}.`;
}

/** Запись варианта с номерами ходов: «23. Qa8+ Kd7 24. Qb7+». */
export function formatLine(fen: string, sans: string[], limit = 6): string {
  const [, turn, , , , fullmove] = fen.split(' ');
  let number = Number(fullmove);
  let white = turn === 'w';
  return sans
    .slice(0, limit)
    .map((san, i) => {
      const prefix = white ? `${number}. ` : i === 0 ? `${number}… ` : '';
      if (!white) number += 1;
      white = !white;
      return prefix + san;
    })
    .join(' ');
}

const findShare = ({ pro }: AnalyzedMove) =>
  pro!.humanFindPct < 1 ? 'меньше 1%' : `${Math.round(pro!.humanFindPct)}%`;

/** Отмеченный ход, который любители почти не находят. */
const isRare = (move: AnalyzedMove) =>
  ['trilliant', 'brilliant', 'great'].includes(move.badge) && move.pro !== null && move.pro.humanFindPct <= 15;

function humanContext(move: AnalyzedMove, elo: number): string | null {
  const { pro } = move;
  if (!pro) return null;
  const favourite = pro.amateurTopMoves[0];
  const parts = [`Так сыграли бы ${findShare(move)} игроков с рейтингом около ${elo}.`];
  if (favourite && favourite.uci !== move.playedUci) {
    parts.push(`Чаще всего здесь выбирают ${favourite.san} (${Math.round(favourite.probability * 100)}%).`);
  } else if (favourite && isBad(move.badge)) {
    parts.push('Это типичная ошибка: рука сама тянется к этому ходу.');
  }
  if (pro.sharpness > 55) parts.push('Позиция критически острая: почти любой другой ход меняет результат.');
  return parts.join(' ');
}

export function explainMove(input: ExplainInput): Explanation {
  const { move, tone } = input;
  const facts = collectFacts(input);
  const bad = isBad(move.badge);
  const isBest = move.playedUci === move.bestUci;
  const best = move.linesBefore[0]!;
  const bestText = `${move.bestSan} (${evalText(best, move.color)})`;

  const pluses = pickMotifs(facts.played, tone, 3);
  // Жертвы и угрозы в плохом ходе не хвалим: они опровергнуты движком.
  const honest = bad ? pluses.filter((m) => PHRASES[m.code].kind !== 'tactic') : pluses;
  const blamed = bad ? facts.played.map((m) => failedSacrifice(m, move)) : facts.played;
  const minuses = pickMotifs(blamed, tone, 2, ['minus']).filter(
    // Зевок фигуры называем, только если движок подтвердил потерю.
    (m) => PHRASES[m.code].group !== 'hang' || bad,
  );
  const better = pickMotifs(facts.best, tone, 2);
  const verdicts = VERDICTS[tone][move.badge];
  const verdict = verdicts[move.ply % verdicts.length]!;

  // Короткая реплика: вердикт, одна причина и, если нужно, лучший ход.
  const short = [verdict];
  if (bad) {
    const hang = minuses.find((m) => PHRASES[m.code].group === 'hang');
    short.push(hang && !mateProblem(move, facts) ? `${move.playedSan} ${describeMotif(hang)}.` : whyBad(move, facts, tone));
    short.push(better.length > 0 ? `Сильнее ${bestText}: ${say(better.slice(0, 1))}.` : `Сильнее ${bestText}.`);
  } else if (move.badge === 'book' && input.openingRu) {
    short.push(`${input.openingRu}.`);
  } else {
    if (honest.length > 0) short.push(`${move.playedSan} ${say(honest.slice(0, 2))}.`);
    if (isRare(move)) short.push(`Его нашли бы лишь ${findShare(move)} игроков.`);
    if (move.badge === 'tricky') short.push(`Объективно сильнее ${bestText}, но сопернику теперь легко ошибиться.`);
    else if (!isBest && move.winLossPct > 1.5) short.push(`Чуть точнее ${bestText}.`);
  }

  const sections: ExplanationSection[] = [];
  const add = (title: string, ...sentences: (string | null | false)[]) => {
    const text = sentences.filter(Boolean).join(' ');
    if (text) sections.push({ title, text });
  };

  add(
    'Что сделал ход',
    honest.length > 0 && `${move.playedSan} ${say(honest)}.`,
    honest.length === 0 && !bad && `${move.playedSan} не меняет оценку: ${evalText(move.evalAfter, move.color)}.`,
    minuses.length > 0 && `${honest.length > 0 ? 'Минус:' : move.playedSan} ${say(minuses)}.`,
  );
  if (bad) add('В чём проблема', whyBad(move, facts, tone));
  if (!isBest) {
    add(
      bad ? 'Как было лучше' : 'Другой сильный ход',
      better.length > 0 ? `${bestText}: ${say(better)}.` : `${bestText}.`,
      best.pvSan.length > 1 && `Вариант: ${formatLine(move.fenBefore, best.pvSan)}.`,
    );
  } else if (move.evalAfter.pvSan.length > 1) {
    // Линия до хода бывает оборвана на нём самом: тогда продолжение берём из следующей позиции.
    const line = best.pvSan.length > 1 ? best.pvSan : [move.playedSan, ...move.evalAfter.pvSan];
    add('Как продолжить', `Главный вариант: ${formatLine(move.fenBefore, line)}.`);
  }
  if (facts.replySan && move.evalAfter.mateIn !== 0) {
    const threat = pickMotifs(facts.reply, tone, 2);
    add(
      'Лучший ответ соперника',
      threat.length > 0 ? `${facts.replySan} ${say(threat)}.` : `${facts.replySan}.`,
    );
  }
  add('Как играют люди', humanContext(move, input.elo));

  const codes = new Set(facts.played.map((motif) => motif.code));
  return {
    motifs: [...codes],
    short: short.join(' '),
    sections,
    detailed: sections.map(({ title, text }) => `${title}. ${text}`).join('\n'),
  };
}
