import { Chess, type Color, type Move, type PieceSymbol } from 'chess.js';
import {
  Board,
  distance,
  fileOf,
  opposite,
  rankOf,
  relativeRank,
  squareAt,
  VALUE,
  type PieceRef,
} from './board';

/**
 * Детектор шахматных событий. Для любого хода в любой позиции возвращает только то, что
 * доказуемо на доске: атаки, размены, структура, продолжение из главной линии движка.
 */
export const MOTIF_CODES = [
  // Мат, шах, ничья
  'checkmate', 'back_rank_mate', 'smothered_mate', 'supported_queen_mate', 'pawn_mate',
  'double_check', 'discovered_check', 'check', 'stalemate', 'dead_draw', 'repetition',
  // Взятия и размены
  'wins_free_piece', 'wins_free_pawn', 'wins_exchange', 'wins_material', 'trade_queens',
  'trade_rooks', 'trade_minors', 'gives_bishop_pair', 'breaks_bishop_pair', 'recapture',
  'en_passant', 'captures_to_center', 'simplifies_ahead', 'opposite_bishops',
  // Превращение
  'promotion', 'underpromotion', 'promotion_threat',
  // Двойные удары и линии
  'fork_knight', 'fork_bishop', 'fork_rook', 'fork_queen', 'fork_pawn', 'fork_king', 'royal_fork',
  'pin_absolute', 'pin_to_queen', 'pin_to_rook', 'skewer', 'discovered_attack',
  // Угрозы
  'attacks_queen', 'attacks_rook', 'attacks_loose_piece', 'attacks_pinned_piece', 'traps_piece',
  'traps_queen', 'mate_threat', 'counter_threat',
  // Комбинационные приёмы
  'removes_defender', 'deflection', 'decoy', 'overload', 'interference', 'zwischenzug',
  'sacrifice_queen', 'sacrifice_rook', 'sacrifice_exchange', 'sacrifice_piece', 'gambit',
  // Защита
  'escapes_check', 'blocks_check', 'captures_checker', 'saves_piece', 'defends_piece',
  'removes_attacker', 'blocks_attack', 'parries_mate', 'unpins', 'luft',
  // Король
  'castle_short', 'castle_long', 'loses_castling', 'king_exposed', 'king_activity', 'opposition',
  'king_escorts_passer', 'weakens_king', 'pawn_storm', 'attacks_king_zone', 'breaks_king_shield',
  'cuts_off_king',
  // Развитие и центр
  'develops_knight', 'develops_bishop', 'fianchetto', 'early_queen', 'moves_twice', 'center_pawn',
  'undermines_center', 'connects_rooks', 'opens_bishop', 'prevents_pin', 'retreat',
  // Активность фигур
  'open_file', 'semi_open_file', 'seventh_rank', 'doubles_rooks', 'battery_diagonal',
  'battery_file', 'rook_behind_passer', 'knight_outpost', 'knight_center', 'knight_rim',
  'long_diagonal',
  // Пешки
  'creates_passer', 'pushes_passer', 'protected_passer', 'connected_passers', 'blockades_passer',
  'doubles_enemy_pawns', 'doubles_own_pawns', 'isolates_enemy_pawn', 'isolates_own_pawn',
  'pawn_break', 'gains_space',
  // Ошибки, видимые по доске
  'hangs_moved_piece', 'undefends_piece', 'leaves_hanging',
] as const;

export type MotifCode = (typeof MOTIF_CODES)[number];

export interface Motif {
  code: MotifCode;
  /** Ходившая или главная фигура мотива. */
  piece?: PieceRef;
  targets?: PieceRef[];
}

export interface MoveContext {
  /** Продолжение главной линии после хода (UCI). */
  line?: string[];
  /** Предыдущий ход соперника; lost: что он при этом забрал. */
  previous?: { to: string; captured: boolean; lost?: PieceSymbol } | null;
  /** Номер полухода от начала партии: для дебютных мотивов. */
  ply?: number;
  /** Позиция после хода встречается в партии в третий раз. */
  isRepetition?: boolean;
}

const HOME_MINORS: Record<Color, Record<string, PieceSymbol>> = {
  w: { b1: 'n', g1: 'n', c1: 'b', f1: 'b' },
  b: { b8: 'n', g8: 'n', c8: 'b', f8: 'b' },
};
const CENTER = ['d4', 'e4', 'd5', 'e5'];
const LONG_DIAGONALS = [
  ['a1', 'b2', 'c3', 'd4', 'e5', 'f6', 'g7', 'h8'],
  ['h1', 'g2', 'f3', 'e4', 'd5', 'c6', 'b7', 'a8'],
];
const FORK_CODE: Record<PieceSymbol, MotifCode> = {
  n: 'fork_knight', b: 'fork_bishop', r: 'fork_rook', q: 'fork_queen', p: 'fork_pawn', k: 'fork_king',
};

export const parseUci = (uci: string) => ({
  from: uci.slice(0, 2),
  to: uci.slice(2, 4),
  promotion: uci[4],
});

/** Та же позиция с ходом другой стороны («нулевой ход»); null, если она невозможна. */
function passMove(fen: string): Chess | null {
  const parts = fen.split(' ');
  parts[1] = opposite(parts[1] as Color);
  parts[3] = '-';
  try {
    const chess = new Chess(parts.join(' '));
    const waiting = opposite(chess.turn());
    return Board.fromFen(fen).inCheck(waiting) ? null : chess;
  } catch {
    return null;
  }
}

const hasMateInOne = (chess: Chess | null) =>
  chess !== null && chess.moves().some((san) => san.endsWith('#'));

const has = (list: PieceRef[], square: string) => list.some((piece) => piece.square === square);

class Detector {
  readonly found: Motif[] = [];
  private readonly me: Color;
  private readonly foe: Color;
  private readonly before: Board;
  private readonly after: Board;
  private readonly chessAfter: Chess;
  private readonly piece: PieceRef;
  /** Соперник не может выгодно взять ходившую фигуру. */
  private readonly isSafe: boolean;
  private readonly inOpening: boolean;
  private readonly givesCheck: boolean;

  constructor(
    private readonly move: Move,
    private readonly context: MoveContext,
  ) {
    this.me = move.color;
    this.foe = opposite(move.color);
    this.before = Board.fromFen(move.before);
    this.after = Board.fromFen(move.after);
    this.chessAfter = new Chess(move.after);
    this.piece = { type: move.promotion ?? move.piece, square: move.to };
    this.isSafe = this.after.exchange(move.to, this.foe) === 0;
    this.inOpening = (context.ply ?? 99) <= 24;
    this.givesCheck = this.chessAfter.isCheck();
  }

  run(): Motif[] {
    if (this.endings()) return this.found;
    this.checks();
    this.captures();
    this.promotions();
    this.doubleAttacks();
    this.lineTactics();
    this.threats();
    this.combinations();
    this.defence();
    this.king();
    this.development();
    this.activity();
    this.pawns();
    this.blunders();
    return this.found;
  }

  private add(code: MotifCode, piece?: PieceRef, targets?: PieceRef[]): void {
    this.found.push({ code, ...(piece && { piece }), ...(targets && { targets }) });
  }

  private foePieces(...types: PieceSymbol[]): PieceRef[] {
    return this.after.pieces(this.foe).filter((p) => types.length === 0 || types.includes(p.type));
  }

  /** Мат и пат: остальные мотивы уже не важны. */
  private endings(): boolean {
    if (this.chessAfter.isCheckmate()) {
      const king = this.after.king(this.foe);
      const checkers = this.after.attackers(king, this.me);
      const around = this.after.attacks(king);
      const [checker] = checkers;
      if (
        relativeRank(king, this.foe) === 1 &&
        checker &&
        (checker.type === 'r' || checker.type === 'q') &&
        rankOf(checker.square) === rankOf(king) &&
        around
          .filter((square) => relativeRank(square, this.foe) === 2)
          .every((square) => this.after.get(square)?.color === this.foe)
      ) {
        this.add('back_rank_mate', checker);
      } else if (
        checker?.type === 'n' &&
        around.every((square) => this.after.get(square)?.color === this.foe)
      ) {
        this.add('smothered_mate', checker);
      } else if (checker?.type === 'p') {
        this.add('pawn_mate', checker);
      } else if (checker?.type === 'q' && distance(checker.square, king) === 1) {
        this.add('supported_queen_mate', checker);
      } else {
        this.add('checkmate', checker);
      }
      return true;
    }
    if (this.chessAfter.isStalemate()) this.add('stalemate');
    else if (this.chessAfter.isInsufficientMaterial()) this.add('dead_draw');
    if (this.context.isRepetition) this.add('repetition');
    return this.chessAfter.isStalemate();
  }

  private checks(): void {
    if (!this.givesCheck) return;
    const checkers = this.after.attackers(this.after.king(this.foe), this.me);
    if (checkers.length > 1) this.add('double_check');
    else if (checkers[0]!.square !== this.move.to && !this.move.isKingsideCastle() && !this.move.isQueensideCastle())
      this.add('discovered_check', checkers[0]);
    else this.add('check', this.piece);
  }

  private captures(): void {
    const { captured, to, from, piece } = this.move;
    if (!captured) return;
    const victim: PieceRef = { type: captured, square: to };
    if (this.move.isEnPassant()) this.add('en_passant');
    const isRecapture = this.context.previous?.captured && this.context.previous.to === to;
    if (isRecapture) this.add('recapture', victim);

    const answer = this.after.exchange(to, this.foe);
    const recapturable = this.after.attackers(to, this.foe).length > 0;
    const profit = VALUE[captured] - answer;
    // Взятие в ответ выгодно, если отыграно больше, чем соперник забрал предыдущим ходом.
    const { lost } = this.context.previous ?? {};
    const isGain = isRecapture ? lost !== undefined && profit - VALUE[lost] >= 2 : profit > 0;
    if (isGain) {
      if (answer === 0) this.add(captured === 'p' ? 'wins_free_pawn' : 'wins_free_piece', victim);
      else if (captured === 'r' && VALUE[piece] === 3) this.add('wins_exchange', victim);
      else this.add('wins_material', victim);
    }
    const equal = !isGain && VALUE[captured] === VALUE[piece] && (recapturable || isRecapture);
    if (equal && captured !== 'p') {
      this.add(captured === 'q' ? 'trade_queens' : captured === 'r' ? 'trade_rooks' : 'trade_minors');
      if (this.before.material(this.me) >= 3) this.add('simplifies_ahead');
      const bishops = [...this.after.pieces('w', 'b'), ...this.after.pieces('b', 'b')];
      const others = [...this.after.pieces('w'), ...this.after.pieces('b')].filter(
        (p) => !['k', 'p', 'b'].includes(p.type) && p.square !== to,
      );
      const [first, second] = bishops;
      const shade = (p: PieceRef) => (fileOf(p.square) + rankOf(p.square)) % 2;
      if (
        others.length === 0 && bishops.length === 2 &&
        this.after.get(first!.square)!.color !== this.after.get(second!.square)!.color &&
        shade(first!) !== shade(second!)
      ) {
        this.add('opposite_bishops');
      }
    }
    if (piece === 'b' && captured === 'n' && recapturable && this.before.pieces(this.me, 'b').length === 2 && this.before.pieces(this.foe, 'b').length === 2)
      this.add('gives_bishop_pair');
    if (piece === 'n' && captured === 'b' && this.before.pieces(this.foe, 'b').length === 2 && this.before.pieces(this.me, 'b').length === 2)
      this.add('breaks_bishop_pair');
    if (piece === 'p' && Math.abs(fileOf(to) - 3.5) < Math.abs(fileOf(from) - 3.5) && !this.after.isEndgame())
      this.add('captures_to_center');
  }

  private promotions(): void {
    const { promotion, piece, to } = this.move;
    if (promotion) {
      this.add(promotion === 'q' ? 'promotion' : 'underpromotion', this.piece);
      return;
    }
    if (piece !== 'p' || relativeRank(to, this.me) !== 7 || !this.isSafe) return;
    const ahead = squareAt(fileOf(to), this.me === 'w' ? 8 : 1)!;
    if (!this.after.get(ahead) && this.after.attackers(ahead, this.foe).length === 0)
      this.add('promotion_threat', this.piece);
  }

  /** Фигуры соперника, которым ходившая фигура действительно угрожает. */
  private realTargets(): PieceRef[] {
    const attacked = this.after.attacks(this.move.to);
    return this.foePieces().filter(
      (target) =>
        target.type !== 'p' &&
        attacked.includes(target.square) &&
        (target.type === 'k' ||
          VALUE[target.type] > VALUE[this.piece.type] ||
          this.after.attackers(target.square, this.foe).length === 0),
    );
  }

  private doubleAttacks(): void {
    if (!this.isSafe) return;
    const targets = this.realTargets().sort((a, b) => VALUE[b.type] - VALUE[a.type]);
    if (targets.length < 2) return;
    const royal =
      this.piece.type === 'n' && targets[0]!.type === 'k' && targets.some((t) => t.type === 'q');
    this.add(royal ? 'royal_fork' : FORK_CODE[this.piece.type], this.piece, targets);
  }

  private lineTactics(): void {
    const key = (line: { slider: PieceRef; front: PieceRef; behind: PieceRef }) =>
      `${line.front.square}${line.behind.square}`;
    const old = new Set(this.before.lines(this.me).map(key));
    for (const line of this.after.lines(this.me)) {
      if (old.has(key(line)) || this.after.exchange(line.slider.square, this.foe) > 0) continue;
      const { slider, front, behind } = line;
      const targets = [front, behind];
      const attacker = VALUE[slider.type];
      if (front.type === 'p') continue;
      if (behind.type === 'k') this.add('pin_absolute', slider, targets);
      else if (
        VALUE[front.type] > VALUE[behind.type] && behind.type !== 'p' &&
        (front.type === 'k' || VALUE[front.type] > attacker) &&
        (VALUE[behind.type] > attacker || this.after.attackers(behind.square, this.foe).length === 0)
      )
        this.add('skewer', slider, targets);
      else if (behind.type === 'q' && VALUE[front.type] < 9 && attacker < 9)
        this.add('pin_to_queen', slider, targets);
      else if (behind.type === 'r' && slider.type === 'b' && VALUE[front.type] === 3)
        this.add('pin_to_rook', slider, targets);
    }

    // Вскрытое нападение: своя дальнобойная фигура увидела цель, потому что ходившая ушла с линии.
    for (const slider of this.after.pieces(this.me)) {
      if (slider.square === this.move.to || !this.before.get(slider.square)) continue;
      const seen = this.before.attacks(slider.square);
      const target = this.after
        .attacks(slider.square)
        .filter((square) => !seen.includes(square))
        .map((square) => this.foePieces().find((p) => p.square === square))
        .find((p) => p && p.type !== 'k' && p.type !== 'p' && this.after.exchange(p.square, this.me) > 0);
      if (target && !this.move.isKingsideCastle() && !this.move.isQueensideCastle())
        this.add('discovered_attack', slider, [target]);
    }
  }

  private threats(): void {
    const attacked = this.after.attacks(this.move.to);
    const wasAttacked = this.before.attacks(this.move.from);
    const isFork = this.found.some((m) => m.code.startsWith('fork') || m.code === 'royal_fork');
    if (this.isSafe && !isFork) {
      const fresh = this.realTargets().filter((t) => t.type !== 'k' && !wasAttacked.includes(t.square));
      const queen = fresh.find((t) => t.type === 'q');
      const rook = fresh.find((t) => t.type === 'r');
      const loose = fresh.find((t) => VALUE[t.type] === 3);
      if (queen && this.piece.type !== 'q') this.add('attacks_queen', this.piece, [queen]);
      else if (rook) this.add('attacks_rook', this.piece, [rook]);
      else if (loose) this.add('attacks_loose_piece', this.piece, [loose]);
    }
    const pinned = this.after
      .pinned(this.foe)
      .map((line) => line.front)
      .find(
        (p) => p.type !== 'p' && attacked.includes(p.square) && !wasAttacked.includes(p.square) &&
          this.after.pinned(this.foe).some((l) => l.front.square === p.square && l.slider.square !== this.move.to),
      );
    if (pinned) this.add('attacks_pinned_piece', this.piece, [pinned]);

    if (!this.givesCheck) {
      this.trapped();
      if (hasMateInOne(passMove(this.move.after)) && !hasMateInOne(new Chess(this.move.before)))
        this.add('mate_threat', this.piece);
      this.counterThreat();
    }
  }

  /** Пойманная фигура: под боем, и любой её ход тоже теряет материал. */
  private trapped(): void {
    for (const target of this.foePieces('n', 'b', 'r', 'q')) {
      if (this.after.exchange(target.square, this.me) < 2) continue;
      const wasInDanger = this.before.get(target.square) && this.before.exchange(target.square, this.me) >= 2;
      const moves = this.chessAfter.moves({ square: target.square as Move['from'], verbose: true });
      const escapes = moves.some((move) => {
        const board = Board.fromFen(move.after);
        const gained = move.captured ? VALUE[move.captured] : 0;
        return board.exchange(move.to, this.me) - gained <= 0;
      });
      if (!escapes && !wasInDanger && this.isTakenInLine(target)) {
        this.add(target.type === 'q' ? 'traps_queen' : 'traps_piece', this.piece, [target]);
        return;
      }
    }
  }

  /** Подтверждает ли главная линия, что фигуру действительно заберут. Без линии верим доске. */
  private isTakenInLine(target: PieceRef): boolean {
    const line = this.context.line ?? [];
    if (line.length < 2) return true;
    let square = target.square;
    return line.some((uci, i) => {
      const { from, to } = parseUci(uci);
      if (i % 2 === 1) return to === square;
      if (from === square) square = to;
      return false;
    });
  }

  private counterThreat(): void {
    const hanging = this.after
      .pieces(this.me)
      .find(
        (p) => p.type !== 'p' && p.type !== 'k' && p.square !== this.move.to &&
          this.before.exchange(p.square, this.foe) >= 2 && this.after.exchange(p.square, this.foe) >= 2,
      );
    if (!hanging || !this.isSafe) return;
    const answer = this.realTargets().find((t) => t.type !== 'k' && VALUE[t.type] >= VALUE[hanging.type]);
    if (answer) this.add('counter_threat', this.piece, [answer, hanging]);
  }

  private combinations(): void {
    const { captured, to } = this.move;
    const [reply, answer] = this.context.line ?? [];
    const foeTargets = this.foePieces('n', 'b', 'r', 'q');

    if (captured) {
      const freed = foeTargets.find(
        (p) =>
          this.before.attackers(p.square, this.foe).length === 1 &&
          has(this.before.attackers(p.square, this.foe), to) &&
          this.before.exchange(p.square, this.me) === 0 &&
          this.after.exchange(p.square, this.me) > 0,
      );
      if (freed) this.add('removes_defender', { type: captured, square: to }, [freed]);
    }

    // Отвлечение и завлечение читаются из главной линии: ответ взятием и моё продолжение.
    if (reply && answer && parseUci(reply).to === to) {
      const taker = this.after.get(parseUci(reply).from);
      const next = this.playLine([reply, answer]);
      if (taker && next) {
        const takerRef: PieceRef = { type: taker.type, square: parseUci(reply).from };
        const goal = parseUci(answer).to;
        const prize = this.after.get(goal);
        const guarded = this.after.attacks(takerRef.square).includes(goal);
        const stillGuarded = this.after.move(takerRef.square, to).attacks(to).includes(goal);
        if (!this.isSafe && guarded && !stillGuarded && (next.isCheckmate() || (prize && prize.type !== 'p')))
          this.add('deflection', takerRef);
        else if (!this.isSafe && (taker.type === 'k' || taker.type === 'q') && goal !== to && next.isCheck())
          this.add('decoy', takerRef);
      }
    }

    // Перегрузка: единственный защитник двух фигур, на обе из которых нападают.
    const duties = new Map<string, PieceRef[]>();
    for (const p of foeTargets) {
      const guards = this.after.attackers(p.square, this.foe);
      if (guards.length === 1 && this.after.attackers(p.square, this.me).length > 0)
        duties.set(guards[0]!.square, [...(duties.get(guards[0]!.square) ?? []), p]);
    }
    for (const [square, wards] of duties) {
      if (wards.length < 2) continue;
      const attackedBefore = wards.every((w) => this.before.attackers(w.square, this.me).length > 0);
      if (!attackedBefore)
        this.add('overload', { type: this.after.get(square)!.type, square }, wards);
    }

    // Перекрытие: ходившая фигура встала между защитником и защищаемым.
    if (!captured) {
      const cut = foeTargets.find(
        (p) =>
          this.before.exchange(p.square, this.me) === 0 && this.after.exchange(p.square, this.me) > 0 &&
          this.before.attackers(p.square, this.foe).some(
            (guard) => !has(this.after.attackers(p.square, this.foe), guard.square) &&
              this.before.attacks(guard.square).includes(to),
          ),
      );
      if (cut) this.add('interference', this.piece, [cut]);
    }

    const { previous } = this.context;
    if (previous?.captured && to !== previous.to && this.before.exchange(previous.to, this.me) > 0) {
      const forcing = this.givesCheck || this.found.some((m) => ['mate_threat', 'attacks_queen'].includes(m.code));
      if (forcing) this.add('zwischenzug', this.piece);
    }

    this.sacrifices();
  }

  private sacrifices(): void {
    const gained = this.after.material(this.me) - this.before.material(this.me);
    const replies = this.chessAfter.moves({ verbose: true }).filter((reply) => reply.captured);
    let worst: { loss: number; piece: PieceRef } | null = null;
    for (const reply of replies) {
      const value = this.after.exchange(reply.to, this.foe);
      if (!worst || value > worst.loss)
        worst = { loss: value, piece: { type: reply.captured!, square: reply.to } };
    }
    if (!worst) return;
    const net = worst.loss - gained;
    if (worst.piece.type === 'p') {
      const isNew = worst.piece.square === this.move.to;
      if (this.inOpening && isNew && net === 1 && !this.move.captured) this.add('gambit', worst.piece);
      return;
    }
    if (net < 1) return;
    // Материал отыгрывается следующим же ходом: это размен, а не жертва.
    const [reply, answer] = this.context.line ?? [];
    const next = reply && answer ? this.playLine([reply, answer]) : null;
    if (!next) return;
    if (this.chessAfter.get(parseUci(reply!).to as Move['to'])) {
      const balance = Board.fromFen(next.fen()).material(this.me) - this.before.material(this.me);
      if (balance > -1 && !next.isCheckmate()) return;
    }
    // Не считаем жертвой фигуру, которая и так терялась до хода.
    const old = this.before.get(worst.piece.square);
    if (worst.piece.square !== this.move.to && old?.color === this.me && this.before.exchange(worst.piece.square, this.foe) >= worst.loss)
      return;
    if (worst.piece.type === 'q') this.add('sacrifice_queen', worst.piece);
    else if (worst.piece.type === 'r') this.add(net <= 2 ? 'sacrifice_exchange' : 'sacrifice_rook', worst.piece);
    else this.add('sacrifice_piece', worst.piece);
  }

  private playLine(moves: string[]): Chess | null {
    const chess = new Chess(this.move.after);
    try {
      for (const uci of moves) chess.move(parseUci(uci));
      return chess;
    } catch {
      return null;
    }
  }

  private defence(): void {
    const { from, to, piece, captured } = this.move;
    if (this.before.inCheck(this.me)) {
      const checkers = this.before.attackers(this.before.king(this.me), this.foe);
      if (has(checkers, to)) this.add('captures_checker', checkers[0]);
      else if (piece === 'k') this.add('escapes_check');
      else this.add('blocks_check', this.piece);
      return;
    }
    const inDanger = (board: Board, square: string) => board.exchange(square, this.foe) >= 2;
    if (piece !== 'p' && piece !== 'k' && inDanger(this.before, from) && this.isSafe && !captured)
      this.add('saves_piece', this.piece);

    for (const own of this.after.pieces(this.me)) {
      if (own.square === to || own.type === 'k' || own.type === 'p') continue;
      if (!inDanger(this.before, own.square) || inDanger(this.after, own.square)) continue;
      const oldAttackers = this.before.attackers(own.square, this.foe);
      const newAttackers = this.after.attackers(own.square, this.foe);
      if (captured && has(oldAttackers, to)) this.add('removes_attacker', { type: captured, square: to }, [own]);
      else if (newAttackers.length < oldAttackers.length) this.add('blocks_attack', this.piece, [own]);
      else if (this.after.attacks(to).includes(own.square)) this.add('defends_piece', this.piece, [own]);
      break;
    }

    if (hasMateInOne(passMove(this.move.before)) && !hasMateInOne(this.chessAfter))
      this.add('parries_mate', this.piece);

    const wasPinned = this.before.pinned(this.me).filter((l) => l.front.type !== 'p');
    const stillPinned = this.after.pinned(this.me);
    const freed = wasPinned.find(
      (l) => l.front.square !== from && !stillPinned.some((s) => s.front.square === l.front.square),
    );
    if (freed) this.add('unpins', freed.front);

    // Форточка: шаг пешкой на одно поле. Бросок пешки на два поля это уже ослабление.
    if (piece === 'p' && relativeRank(to, this.me) === 3) {
      const king = this.before.king(this.me);
      const flights = (board: Board) =>
        board.attacks(king).filter(
          (square) => relativeRank(square, this.me) === 2 && !board.get(square) &&
            board.attackers(square, this.foe).length === 0,
        ).length;
      if (relativeRank(king, this.me) === 1 && fileOf(king) !== 3 && fileOf(king) !== 4 && flights(this.before) === 0 && flights(this.after) > 0)
        this.add('luft');
    }
  }

  private king(): void {
    const { from, to, piece, captured } = this.move;
    if (this.move.isKingsideCastle()) this.add('castle_short');
    if (this.move.isQueensideCastle()) this.add('castle_long');
    const endgame = this.after.isEndgame();
    const rights = (fen: string) => {
      const field = fen.split(' ')[2]!;
      return [...field].filter((c) => c !== '-' && (c === c.toUpperCase()) === (this.me === 'w')).length;
    };
    const castled = this.move.isKingsideCastle() || this.move.isQueensideCastle();
    if (!castled && !endgame && rights(this.move.before) > 0 && rights(this.move.after) === 0)
      this.add('loses_castling');

    if (piece === 'k' && !castled) {
      if (!endgame && relativeRank(from, this.me) === 1 && relativeRank(to, this.me) > 1) this.add('king_exposed');
      if (endgame) {
        const fromCenter = (square: string) => Math.max(Math.abs(fileOf(square) - 3.5), Math.abs(rankOf(square) - 4.5));
        if (fromCenter(to) < fromCenter(from)) this.add('king_activity');
        const foeKing = this.after.king(this.foe);
        const onlyPawns = [...this.after.pieces('w'), ...this.after.pieces('b')].every((p) => p.type === 'k' || p.type === 'p');
        const df = Math.abs(fileOf(to) - fileOf(foeKing));
        const dr = Math.abs(rankOf(to) - rankOf(foeKing));
        if (onlyPawns && ((df === 0 && dr === 2) || (df === 2 && dr === 0))) this.add('opposition');
        const passer = this.after
          .pieces(this.me, 'p')
          .find((p) => this.after.isPassed(p.square, this.me) && distance(p.square, to) === 1 && distance(p.square, from) > 1);
        if (passer) this.add('king_escorts_passer', passer);
      }
    }

    const ownKing = this.after.king(this.me);
    const foeKing = this.after.king(this.foe);
    const shield = (king: string, color: Color, square: string) =>
      relativeRank(king, color) <= 2 && Math.abs(fileOf(king) - 3.5) > 1 && Math.abs(fileOf(square) - fileOf(king)) <= 1;
    const queensOn = this.after.pieces(this.foe, 'q').length > 0;
    if (piece === 'p' && queensOn && relativeRank(from, this.me) === 2 && shield(ownKing, this.me, from) && !captured && !this.found.some((m) => m.code === 'luft'))
      this.add('weakens_king', this.piece);
    if (piece === 'p' && !captured && relativeRank(to, this.me) >= 4 && shield(foeKing, this.foe, to) && Math.abs(fileOf(ownKing) - fileOf(to)) >= 3 && !endgame)
      this.add('pawn_storm', this.piece);
    if (captured === 'p' && !endgame && relativeRank(to, this.foe) <= 3 && shield(foeKing, this.foe, to))
      this.add('breaks_king_shield', { type: 'p', square: to });

    if (piece !== 'p' && piece !== 'k' && !endgame && !this.givesCheck) {
      const zone = [foeKing, ...this.after.attacks(foeKing)];
      const hits = (board: Board, square: string) => board.attacks(square).some((s) => zone.includes(s));
      const helpers = this.after.pieces(this.me).filter((p) => p.type !== 'p' && p.type !== 'k' && p.square !== to && hits(this.after, p.square));
      if (this.isSafe && hits(this.after, to) && !hits(this.before, from) && helpers.length >= 1)
        this.add('attacks_king_zone', this.piece, helpers.slice(0, 1));
    }

    if (piece === 'r' && endgame && !this.givesCheck) {
      const between = (board: Board, rook: string) => {
        const k = board.king(this.foe);
        return Math.abs(rankOf(rook) - rankOf(k)) === 1 || Math.abs(fileOf(rook) - fileOf(k)) === 1;
      };
      if (this.isSafe && between(this.after, to) && !between(this.before, from)) this.add('cuts_off_king', this.piece);
    }
  }

  private development(): void {
    const { from, to, piece, captured } = this.move;
    if (this.inOpening) {
      const home = HOME_MINORS[this.me];
      const undeveloped = Object.entries(home).filter(([square, type]) => {
        const p = this.after.get(square);
        return p?.color === this.me && p.type === type;
      }).length;
      if (home[from] === piece) {
        if (piece === 'n') this.add('develops_knight', this.piece);
        else if (['b2', 'g2', 'b7', 'g7'].includes(to)) this.add('fianchetto', this.piece);
        else this.add('develops_bishop', this.piece);
      } else if (!captured && !this.givesCheck && undeveloped >= 3) {
        if (piece === 'q') this.add('early_queen', this.piece);
        else if ((piece === 'n' || piece === 'b') && this.before.exchange(from, this.foe) === 0)
          this.add('moves_twice', this.piece);
      }
      if (piece === 'p' && CENTER.includes(to) && relativeRank(to, this.me) === 4) this.add('center_pawn', this.piece);
    }

    if (piece === 'p' && !captured) {
      const target = this.after
        .attacks(to)
        .find((square) => CENTER.includes(square) && this.after.get(square)?.color === this.foe && this.after.get(square)?.type === 'p');
      if (target && !CENTER.includes(to)) this.add('undermines_center', this.piece, [{ type: 'p', square: target }]);

      const opened = this.after.pieces(this.me, 'b').find((bishop) => {
        const gain = this.after.attacks(bishop.square).length - this.before.attacks(bishop.square).length;
        return gain >= 3 && this.before.attacks(bishop.square).includes(from);
      });
      if (opened) this.add('opens_bishop', opened);

      if (relativeRank(to, this.me) === 3 && (fileOf(to) === 0 || fileOf(to) === 7)) {
        const guarded = this.after.attacks(to)[0]!;
        const visitor = this.foePieces('b', 'n').find((p) => this.after.attacks(p.square).includes(guarded));
        if (visitor) this.add('prevents_pin', this.piece, [visitor]);
      }
    }

    const rooks = (board: Board) => {
      const back = board.pieces(this.me, 'r').filter((p) => relativeRank(p.square, this.me) === 1);
      return back.length === 2 && board.isClear(back[0]!.square, back[1]!.square);
    };
    if (piece !== 'r' && !this.after.isEndgame() && rooks(this.after) && !rooks(this.before)) this.add('connects_rooks');

    if (piece !== 'p' && piece !== 'k' && !captured && !this.givesCheck && relativeRank(from, this.me) >= 4 && relativeRank(to, this.me) <= relativeRank(from, this.me) - 2)
      this.add('retreat', this.piece);
  }

  private activity(): void {
    const { from, to, piece } = this.move;
    const file = fileOf(to);
    const movedFile = fileOf(from) !== file || relativeRank(from, this.me) !== relativeRank(to, this.me);
    if (piece === 'r' || this.move.isQueensideCastle() || this.move.isKingsideCastle()) {
      const rook = piece === 'r' ? to : squareAt(this.move.isKingsideCastle() ? 5 : 3, rankOf(to))!;
      const rookFile = fileOf(rook);
      const own = this.after.pawnFiles(this.me).includes(rookFile);
      const foe = this.after.pawnFiles(this.foe).includes(rookFile);
      const ref: PieceRef = { type: 'r', square: rook };
      const sameFile = piece === 'r' && fileOf(from) === rookFile;
      if (!sameFile && !own) this.add(foe ? 'semi_open_file' : 'open_file', ref);
      if (piece === 'r' && relativeRank(to, this.me) === 7 && relativeRank(from, this.me) !== 7 && this.isSafe) {
        const useful = relativeRank(this.after.king(this.foe), this.foe) === 1 || this.foePieces('p').some((p) => relativeRank(p.square, this.foe) === 2);
        if (useful) this.add('seventh_rank', ref);
      }
      if (piece === 'r') {
        const partner = this.after.pieces(this.me, 'r').find((r) => r.square !== to && this.after.attacks(to).includes(r.square));
        const wasLinked = partner && this.before.attacks(from).includes(partner.square) && relativeRank(from, this.me) !== 1;
        if (partner && !wasLinked && (fileOf(partner.square) === file || relativeRank(to, this.me) === 7)) this.add('doubles_rooks', ref);
        const passer = this.after.pieces(this.me, 'p').find(
          (p) => fileOf(p.square) === file && this.after.isPassed(p.square, this.me) &&
            relativeRank(p.square, this.me) > relativeRank(to, this.me) && this.after.isClear(to, p.square),
        );
        if (passer && fileOf(from) !== file) this.add('rook_behind_passer', ref, [passer]);
      }
    }

    if ((piece === 'q' || piece === 'b' || piece === 'r') && movedFile) {
      const diagonalMate = this.after.pieces(this.me, piece === 'b' ? 'q' : 'b').find((p) => this.onDiagonal(to, p.square) && this.after.isClear(to, p.square));
      if (piece !== 'r' && diagonalMate && !(this.onDiagonal(from, diagonalMate.square) && this.before.isClear(from, diagonalMate.square)) && this.pointsAt(to, diagonalMate.square))
        this.add('battery_diagonal', this.piece, [diagonalMate]);
      const fileMate = this.after.pieces(this.me, piece === 'r' ? 'q' : 'r').find((p) => fileOf(p.square) === file && this.after.isClear(to, p.square));
      if (piece !== 'b' && fileMate && fileOf(from) !== file && !this.after.pawnFiles(this.me).includes(file))
        this.add('battery_file', this.piece, [fileMate]);
    }

    if (piece === 'n') {
      const rank = relativeRank(to, this.me);
      const guarded = this.after.attackers(to, this.me).some((p) => p.type === 'p');
      const canBeChased = this.foePieces('p').some(
        (p) => Math.abs(fileOf(p.square) - file) === 1 && relativeRank(p.square, this.me) > rank,
      );
      if (rank >= 4 && rank <= 6 && guarded && !canBeChased && file > 0 && file < 7) this.add('knight_outpost', this.piece);
      else if (CENTER.includes(to) && this.isSafe) this.add('knight_center', this.piece);
      else if ((file === 0 || file === 7) && !this.move.captured && this.realTargets().length === 0) this.add('knight_rim', this.piece);
    }
    if (piece === 'b' && !this.inOpening) {
      const diagonal = LONG_DIAGONALS.find((d) => d.includes(to) && !d.includes(from));
      if (diagonal && this.after.attacks(to).filter((square) => diagonal.includes(square)).length >= 5) this.add('long_diagonal', this.piece);
    }
  }

  private onDiagonal(a: string, b: string): boolean {
    return Math.abs(fileOf(a) - fileOf(b)) === Math.abs(rankOf(a) - rankOf(b));
  }

  /** Батарея смотрит в лагерь соперника. */
  private pointsAt(a: string, b: string): boolean {
    const front = relativeRank(a, this.me) > relativeRank(b, this.me) ? a : b;
    const back = front === a ? b : a;
    return this.after.attacks(front).some(
      (square) => relativeRank(square, this.me) >= 6 && this.onDiagonal(square, back) && !this.after.attacks(back).includes(square) &&
        Math.sign(fileOf(square) - fileOf(front)) === Math.sign(fileOf(front) - fileOf(back)),
    );
  }

  private pawns(): void {
    const { from, to, piece, captured } = this.move;
    const own = this.after.pieces(this.me, 'p');
    const passers = own.filter((p) => this.after.isPassed(p.square, this.me));
    const oldPassers = this.before.pieces(this.me, 'p').filter((p) => this.before.isPassed(p.square, this.me));

    if (piece === 'p' && !this.move.promotion) {
      const passed = this.after.isPassed(to, this.me);
      const wasPassed = this.before.isPassed(from, this.me);
      if (passed && wasPassed && relativeRank(to, this.me) >= 5) this.add('pushes_passer', this.piece);
      if (passed && this.after.attackers(to, this.me).some((p) => p.type === 'p') && relativeRank(to, this.me) >= 4) this.add('protected_passer', this.piece);
      const neighbour = passers.find((p) => p.square !== to && Math.abs(fileOf(p.square) - fileOf(to)) === 1 && Math.abs(rankOf(p.square) - rankOf(to)) <= 1);
      if (passed && neighbour) this.add('connected_passers', this.piece, [neighbour]);
    }
    const created = passers.find(
      (p) => relativeRank(p.square, this.me) >= 4 && !oldPassers.some((o) => o.square === (p.square === to ? from : p.square)),
    );
    if (created) this.add('creates_passer', created);

    if (piece !== 'p') {
      const blocked = this.foePieces('p').find(
        (p) => squareAt(fileOf(p.square), rankOf(p.square) + (this.foe === 'w' ? 1 : -1)) === to && relativeRank(p.square, this.foe) >= 4 && this.after.isPassed(p.square, this.foe),
      );
      if (blocked) this.add('blockades_passer', this.piece, [blocked]);
    }

    const doubled = (board: Board, color: Color) => {
      const files = board.pawnFiles(color);
      return files.length - new Set(files).size;
    };
    const isolated = (board: Board, color: Color) => {
      const files = board.pawnFiles(color);
      return board.pieces(color, 'p').filter((p) => !files.some((f) => Math.abs(f - fileOf(p.square)) === 1));
    };
    if (piece === 'p' && captured) {
      if (doubled(this.after, this.me) > doubled(this.before, this.me)) this.add('doubles_own_pawns', this.piece);
      const lonely = isolated(this.after, this.me);
      const known = isolated(this.before, this.me);
      const fresh = lonely.find((p) => !has(known, p.square) && !(p.square === to && has(known, from)));
      if (fresh) this.add('isolates_own_pawn', fresh);
    }
    if (captured === 'p') {
      const known = isolated(this.before, this.foe);
      const fresh = isolated(this.after, this.foe).find((p) => !has(known, p.square));
      if (fresh) this.add('isolates_enemy_pawn', fresh);
    }
    // Сдвоение пешек соперника: взятие, на которое он отвечает взятием пешкой (по главной линии).
    const [reply] = this.context.line ?? [];
    if (captured && reply && parseUci(reply).to === to && this.after.get(parseUci(reply).from)?.type === 'p') {
      const next = this.after.move(parseUci(reply).from, to);
      if (doubled(next, this.foe) > doubled(this.after, this.foe)) this.add('doubles_enemy_pawns', { type: 'p', square: to });
    }

    if (piece === 'p' && !captured) {
      const contact = this.after.attacks(to).filter((square) => this.after.get(square)?.color === this.foe && this.after.get(square)?.type === 'p');
      const alreadyNamed = this.found.some((m) => m.code === 'undermines_center');
      if (contact.length > 0 && !alreadyNamed && relativeRank(to, this.me) >= 4) this.add('pawn_break', this.piece, [{ type: 'p', square: contact[0]! }]);
      else if (contact.length === 0 && relativeRank(to, this.me) === 5 && this.isSafe && !this.after.isEndgame()) this.add('gains_space', this.piece);
    }
  }

  private blunders(): void {
    if (this.found.some((m) => m.code.startsWith('sacrifice'))) return;
    const gained = this.move.captured ? VALUE[this.move.captured] : 0;
    const loss = this.after.exchange(this.move.to, this.foe);
    if (this.piece.type !== 'p' && loss - gained >= 2) {
      this.add('hangs_moved_piece', this.piece);
      return;
    }
    const legal = new Set(this.chessAfter.moves({ verbose: true }).map((reply) => reply.to as string));
    const victims = this.after
      .pieces(this.me)
      .filter((p) => p.square !== this.move.to && p.type !== 'p' && p.type !== 'k' && legal.has(p.square))
      .map((p) => ({ p, loss: this.after.exchange(p.square, this.foe) }))
      .filter((v) => v.loss - gained >= 2)
      .sort((a, b) => b.loss - a.loss);
    const worst = victims[0];
    if (!worst) return;
    const wasHanging = this.before.exchange(worst.p.square, this.foe) >= 2;
    this.add(wasHanging ? 'leaves_hanging' : 'undefends_piece', worst.p);
  }
}

export function detectMotifs(fen: string, uci: string, context: MoveContext = {}): Motif[] {
  const move = new Chess(fen).move(parseUci(uci));
  return new Detector(move, context).run();
}
