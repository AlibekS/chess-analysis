import { Chess } from 'chess.js';
import { describe, expect, it } from 'vitest';
import { detectMotifs, MOTIF_CODES, type MotifCode, type MoveContext } from '../src/core/motifsDetector';

/** Позиция после ходов от начальной: дебютные примеры так читаются лучше FEN. */
const after = (moves: string) => {
  const chess = new Chess();
  for (const san of moves.split(' ').filter(Boolean)) chess.move(san);
  return chess.fen();
};

const OPERA =
  'e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6 Qb3 Qe7 Nc3 c6 Bg5 b5';

type Case = [MotifCode, string, string, MoveContext?];

const CASES: Case[] = [
  // Мат, шах, ничья
  ['checkmate', '7k/R7/8/8/8/8/8/1R4K1 w - - 0 1', 'b1b8'],
  ['back_rank_mate', '6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1', 'a1a8'],
  ['smothered_mate', '6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1', 'g5f7'],
  ['supported_queen_mate', '6k1/5p1p/5P1Q/8/8/8/8/6K1 w - - 0 1', 'h6g7'],
  ['pawn_mate', '7k/5P2/6PK/8/8/8/8/8 w - - 0 1', 'g6g7'],
  ['double_check', '4k3/8/8/8/4N3/8/8/K3R3 w - - 0 1', 'e4d6'],
  ['discovered_check', '4k3/8/8/4N3/8/8/8/K3R3 w - - 0 1', 'e5c4'],
  ['check', '4k3/8/8/8/8/8/8/R5K1 w - - 0 1', 'a1a8'],
  ['stalemate', '7k/8/8/6Q1/8/8/8/6K1 w - - 0 1', 'g5g6'],
  ['dead_draw', '7k/8/8/8/8/6n1/5K2/8 w - - 0 1', 'f2g3'],
  ['repetition', '7k/8/8/8/8/8/R7/6K1 w - - 0 1', 'a2a3', { isRepetition: true }],
  // Взятия
  ['wins_free_piece', '4k3/8/8/3n4/8/8/8/3R2K1 w - - 0 1', 'd1d5'],
  ['wins_free_pawn', '4k3/8/8/3p4/8/8/8/3R2K1 w - - 0 1', 'd1d5'],
  ['wins_exchange', '3rk3/8/8/6B1/8/8/8/6K1 w - - 0 1', 'g5d8'],
  ['wins_material', '3qk3/8/8/8/8/8/8/3R2K1 w - - 0 1', 'd1d8'],
  ['trade_queens', '3qk3/8/8/8/8/8/8/3Q2K1 w - - 0 1', 'd1d8'],
  ['trade_rooks', '3rk3/8/8/8/8/8/8/3R2K1 w - - 0 1', 'd1d8'],
  ['trade_minors', after('e4 e5 Nf3 Nc6 Nc3 Nf6 Nd5'), 'f6d5'],
  ['gives_bishop_pair', after('e4 e5 Nf3 Nc6 Bb5 a6'), 'b5c6'],
  ['breaks_bishop_pair', after('e4 e5 Nf3 d6 Bc4 Be6 Ng5 Nc6'), 'g5e6'],
  ['recapture', after('e4 e5 Nf3 Nc6 d4 exd4'), 'f3d4', { previous: { to: 'd4', captured: true } }],
  ['en_passant', '4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1', 'e5d6'],
  ['captures_to_center', after('e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4'), 'c3d4'],
  ['simplifies_ahead', '3qk3/8/8/8/8/8/8/R2Q2K1 w - - 0 1', 'd1d8'],
  ['opposite_bishops', '4k3/3r1b2/8/8/8/8/3R1B2/4K3 w - - 0 1', 'd2d7'],
  // Превращение
  ['promotion', '7k/P7/8/8/8/8/8/6K1 w - - 0 1', 'a7a8q'],
  ['underpromotion', '8/P7/8/8/8/8/8/k5K1 w - - 0 1', 'a7a8r'],
  ['promotion_threat', '7k/8/P7/8/8/8/8/6K1 w - - 0 1', 'a6a7'],
  // Двойные удары и линии
  ['fork_knight', '4k3/8/1r3r2/8/8/2N5/8/6K1 w - - 0 1', 'c3d5'],
  ['fork_bishop', '4k3/r5r1/8/8/8/2B5/8/7K w - - 0 1', 'c3d4'],
  ['fork_rook', '6k1/8/8/n5n1/8/8/8/3R2K1 w - - 0 1', 'd1d5'],
  ['fork_queen', '6k1/8/8/n5n1/8/8/8/3Q2K1 w - - 0 1', 'd1d2'],
  ['fork_pawn', '4k3/8/2n1n3/8/3P4/8/8/6K1 w - - 0 1', 'd4d5'],
  ['fork_king', '7k/8/8/2n1n3/8/3K4/8/8 w - - 0 1', 'd3d4'],
  ['royal_fork', '4k3/8/4q3/1N6/8/8/8/7K w - - 0 1', 'b5c7'],
  ['pin_absolute', '4k3/8/2n5/8/8/8/8/5BK1 w - - 0 1', 'f1b5'],
  ['pin_to_queen', after('e4 e5 Nf3 Nf6 d4 d6'), 'c1g5'],
  ['pin_to_rook', '4k2r/8/5n2/8/8/8/8/2B3K1 w - - 0 1', 'c1b2'],
  ['skewer', '8/8/8/q2k4/8/8/8/6KR w - - 0 1', 'h1h5'],
  ['discovered_attack', '3r1k2/8/8/8/8/3N4/8/3R2K1 w - - 0 1', 'd3e5'],
  // Угрозы
  ['attacks_queen', '4k3/8/3q4/8/8/2N5/8/6K1 w - - 0 1', 'c3b5'],
  ['attacks_rook', '4k3/8/3r4/8/8/8/8/2B3K1 w - - 0 1', 'c1f4'],
  ['attacks_loose_piece', '4k3/8/3n4/8/8/8/8/R5K1 w - - 0 1', 'a1d1'],
  ['attacks_pinned_piece', '4k3/4n3/8/8/8/8/8/2B1R1K1 w - - 0 1', 'c1g5'],
  ['traps_piece', '6k1/8/pp6/8/B1p5/8/2P5/6K1 b - - 0 1', 'b6b5'],
  ['traps_queen', 'qn4k1/p7/8/8/8/8/8/5BK1 w - - 0 1', 'f1g2'],
  ['mate_threat', 'r4rk1/ppp2ppp/8/6N1/8/8/PPP2PPP/3Q2K1 w - - 0 1', 'd1d3'],
  ['counter_threat', '3qk3/8/8/1p6/N7/5N2/8/2B3K1 w - - 0 1', 'c1g5'],
  // Приёмы
  ['removes_defender', '6k1/8/2n5/1B6/3b4/8/8/3R3K w - - 0 1', 'b5c6'],
  ['deflection', '3r2k1/5ppp/8/8/3q4/8/5PPP/3QR1K1 w - - 0 1', 'e1e8', { line: ['d8e8', 'd1d4'] }],
  ['decoy', '5rk1/5p1Q/8/6N1/8/8/8/6K1 w - - 0 1', 'h7g7', { line: ['g8g7', 'g5e6'] }],
  ['overload', '6k1/1n1r4/8/3n4/8/8/R7/1R4K1 w - - 0 1', 'a2d2'],
  ['interference', '3r2k1/8/8/8/3n4/4N3/8/3R2K1 w - - 0 1', 'e3d5'],
  ['zwischenzug', '4k3/8/8/8/3p4/8/8/3QKB2 w - - 0 1', 'f1b5', { previous: { to: 'd4', captured: true } }],
  ['sacrifice_queen', after(`${OPERA} Nxb5 cxb5 Bxb5+ Nbd7 O-O-O Rd8 Rxd7 Rxd7 Rd1 Qe6 Bxd7+ Nxd7`), 'b3b8', { line: ['d7b8', 'd1d8'] }],
  ['sacrifice_rook', '6k1/6pp/8/8/8/8/8/5RK1 w - - 0 1', 'f1f7', { line: ['g8f7', 'g1f2'] }],
  ['sacrifice_exchange', '4k3/3p4/2n5/8/8/2R5/8/6K1 w - - 0 1', 'c3c6', { line: ['d7c6', 'g1f2'] }],
  ['sacrifice_piece', '6k1/5ppp/8/8/8/3B4/8/6K1 w - - 0 1', 'd3h7', { line: ['g8h7', 'g1f2'] }],
  ['gambit', after('e4 e5'), 'f2f4', { ply: 3 }],
  // Защита
  ['escapes_check', '4k3/8/8/8/8/8/8/4RK2 b - - 0 1', 'e8d8'],
  ['blocks_check', '4k3/8/8/8/8/8/3b4/4RK2 b - - 0 1', 'd2e3'],
  ['captures_checker', '4k3/4R3/8/8/8/8/8/5K2 b - - 0 1', 'e8e7'],
  ['saves_piece', '4k3/8/8/3p4/4N3/8/8/6K1 w - - 0 1', 'e4c5'],
  ['defends_piece', '4k3/8/8/8/r2N4/8/8/2B3K1 w - - 0 1', 'c1e3'],
  ['removes_attacker', '4k3/8/8/r7/N7/8/3B4/6K1 w - - 0 1', 'd2a5'],
  ['blocks_attack', 'r3k3/8/8/8/N7/4B3/8/6K1 w - - 0 1', 'e3a7'],
  ['parries_mate', '4r1k1/8/8/8/8/8/5PPP/1N4K1 w - - 0 1', 'g2g3'],
  ['unpins', '4r1k1/8/8/8/4N3/8/8/4K3 w - - 0 1', 'e1f2'],
  ['luft', '4r1k1/8/8/8/8/8/5PPP/1R4K1 w - - 0 1', 'h2h3'],
  // Король
  ['castle_short', after('e4 e5 Nf3 Nc6 Bc4 Bc5'), 'e1g1'],
  ['castle_long', 'r3k2r/pppq1ppp/2np1n2/4p3/4P3/2NP1N2/PPPQ1PPP/R3K2R w KQkq - 0 8', 'e1c1'],
  ['loses_castling', after('e4 e5 Nf3 Nc6 Bc4 Bc5'), 'e1f1'],
  ['king_exposed', after('e4 e5'), 'e1e2'],
  ['king_activity', '7k/8/8/8/8/8/P7/K7 w - - 0 1', 'a1b2'],
  ['opposition', '8/4k3/8/8/4K3/4P3/8/8 w - - 0 1', 'e4e5'],
  ['king_escorts_passer', '7k/8/8/P7/8/1K6/8/8 w - - 0 1', 'b3b4'],
  ['weakens_king', 'r2q1rk1/pppb1ppp/2np1n2/4p3/4P3/2NP1N2/PPPB1PPP/R2Q1RK1 w - - 0 1', 'g2g4'],
  ['pawn_storm', '1k1rq2r/ppp2ppp/8/8/1P6/8/2PQ1PPP/2R2RK1 w - - 0 1', 'b4b5'],
  ['attacks_king_zone', 'r1bq1rk1/ppp2ppp/2n5/8/8/3B1N2/PPP2PPP/R1BQ1RK1 w - - 0 1', 'f3g5'],
  ['breaks_king_shield', 'r1bq1rk1/ppp2ppp/2n5/8/8/3B1N2/PPP2PPP/R1BQ1RK1 w - - 0 1', 'd3h7'],
  ['cuts_off_king', '8/8/4k3/8/8/8/P7/R5K1 w - - 0 1', 'a1d1'],
  // Развитие
  ['develops_knight', after(''), 'g1f3', { ply: 1 }],
  ['develops_bishop', after('e4 e5'), 'f1c4', { ply: 3 }],
  ['fianchetto', after('g3 d5'), 'f1g2', { ply: 3 }],
  ['early_queen', after('e4 e5'), 'd1h5', { ply: 3 }],
  ['moves_twice', after('Nf3 d5'), 'f3d4', { ply: 3 }],
  ['center_pawn', after(''), 'e2e4', { ply: 1 }],
  ['undermines_center', after('d4 d5'), 'c2c4', { ply: 3 }],
  ['connects_rooks', 'r4rk1/pppq1ppp/2np1n2/4p3/4P3/2NPBN2/PPP2PPP/R2Q1RK1 w - - 0 1', 'd1d2'],
  ['opens_bishop', after(''), 'e2e4', { ply: 1 }],
  ['prevents_pin', after('e4 e5 Nf3 d6'), 'h2h3', { ply: 5 }],
  ['retreat', 'r1bqkbnr/pppp1ppp/8/4p3/3nP3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1', 'd4c6'],
  // Активность
  ['open_file', 'r4rk1/ppp2ppp/8/8/8/8/PPP2PPP/R4RK1 w - - 0 1', 'a1d1'],
  ['semi_open_file', 'r4rk1/pppp1ppp/8/8/8/8/PPP2PPP/R4RK1 w - - 0 1', 'a1d1'],
  ['seventh_rank', '6k1/ppp2ppp/8/8/8/8/PPP2PPP/3R2K1 w - - 0 1', 'd1d7'],
  ['doubles_rooks', '6k1/ppp2ppp/8/8/8/3R4/PPP2PPP/4R1K1 w - - 0 1', 'e1d1'],
  ['battery_diagonal', '6k1/5ppp/8/8/8/3B4/5PPP/3Q2K1 w - - 0 1', 'd1c2'],
  ['battery_file', '6k1/ppp2ppp/8/8/8/8/PPP1QPPP/3R2K1 w - - 0 1', 'e2d2'],
  ['rook_behind_passer', '6k1/8/8/P7/8/8/8/4R1K1 w - - 0 1', 'e1a1'],
  ['knight_outpost', '6k1/pp3ppp/8/8/4P3/2N5/PP3PPP/6K1 w - - 0 1', 'c3d5'],
  ['knight_center', '6k1/ppp2ppp/8/8/8/2N5/PP3PPP/6K1 w - - 0 1', 'c3e4'],
  ['knight_rim', '6k1/ppp2ppp/8/8/8/2N5/PP3PPP/6K1 w - - 0 1', 'c3a4'],
  ['long_diagonal', '6k1/5p1p/6p1/8/8/8/5PPP/2B3K1 w - - 0 1', 'c1b2'],
  // Пешки
  ['creates_passer', '6k1/8/2p5/1P6/8/8/8/6K1 w - - 0 1', 'b5c6'],
  ['pushes_passer', '6k1/8/8/P7/8/8/8/6K1 w - - 0 1', 'a5a6'],
  ['protected_passer', '6k1/7p/8/8/2PP4/8/8/6K1 w - - 0 1', 'd4d5'],
  ['connected_passers', '6k1/7p/8/8/2PP4/8/8/6K1 w - - 0 1', 'd4d5'],
  ['blockades_passer', '6k1/8/8/8/3p4/8/5N2/6K1 w - - 0 1', 'f2d3'],
  ['doubles_enemy_pawns', after('e4 e5 Nf3 Nc6 Bb5 a6'), 'b5c6', { line: ['d7c6', 'b1c3'] }],
  ['doubles_own_pawns', after('e4 e5 Nf3 Nc6 Bb5 a6 Bxc6'), 'd7c6'],
  ['isolates_enemy_pawn', '6k1/5ppp/8/2pp4/8/8/8/2R3K1 w - - 0 1', 'c1c5'],
  ['isolates_own_pawn', '6k1/8/3p4/2P5/8/8/1P6/6K1 w - - 0 1', 'c5d6'],
  ['pawn_break', '6k1/p4ppp/8/1p6/8/P7/5PPP/6K1 w - - 0 1', 'a3a4'],
  ['gains_space', 'r1bqk2r/pppnbppp/4p3/8/2PP4/2N2N2/PP3PPP/R1BQKB1R w KQkq - 0 1', 'c4c5'],
  // Зевки
  ['hangs_moved_piece', '4k3/8/2p5/8/8/2N5/8/6K1 w - - 0 1', 'c3b5'],
  ['undefends_piece', '3rk3/8/8/8/3N4/4B3/8/6K1 w - - 0 1', 'e3f4'],
  ['leaves_hanging', '3rk3/8/8/8/3N4/8/P7/6K1 w - - 0 1', 'a2a3'],
];

const codes = (fen: string, uci: string, context?: MoveContext) =>
  detectMotifs(fen, uci, context).map((motif) => motif.code);

describe('детектор мотивов', () => {
  it.each(CASES)('%s', (code, fen, uci, context) => {
    expect(codes(fen, uci, context)).toContain(code);
  });

  it('пример есть для каждого кода, и кодов больше ста', () => {
    expect(MOTIF_CODES.length).toBeGreaterThan(100);
    expect(MOTIF_CODES.filter((code) => !CASES.some(([tested]) => tested === code))).toEqual([]);
  });

  // Похожие позиции, где мотива на самом деле нет.
  it.each<Case>([
    // Конь «вилкой» встаёт под бой пешки.
    ['fork_knight', '4k3/8/1rp2r2/8/8/2N5/8/6K1 w - - 0 1', 'c3d5'],
    // Обе цели защищены и дешевле ладьи.
    ['fork_rook', '6k1/8/1p5p/n5n1/8/8/8/3R2K1 w - - 0 1', 'd1d5'],
    // Фигура защищена: взятие её не выигрывает.
    ['wins_free_piece', '4k3/8/2p5/3n4/8/8/8/3R2K1 w - - 0 1', 'd1d5'],
    // Связка уже была до хода.
    ['pin_absolute', '4k3/8/2n5/1B6/8/8/8/6K1 w - - 0 1', 'g1f1'],
    // Связывающая фигура сама под боем.
    ['pin_absolute', '4k3/8/p1n5/8/8/8/8/5BK1 w - - 0 1', 'f1b5'],
    // У слона есть отступление.
    ['traps_piece', '6k1/8/pp6/8/B7/8/8/6K1 b - - 0 1', 'b6b5'],
    // Материал отыгрывается следующим ходом: размен, а не жертва.
    ['sacrifice_piece', after('e4 e5 Nf3 Nc6 Bb5 a6'), 'b5c6', { line: ['d7c6', 'f3e5'] }],
    // Мат уже грозил до хода.
    ['mate_threat', '6k1/5ppp/8/8/8/8/8/1R4K1 w - - 0 1', 'g1f1'],
    // На горизонтали у короля есть выход.
    ['back_rank_mate', '7k/R7/8/8/8/8/8/1R4K1 w - - 0 1', 'b1b8'],
    // Конь на d5 прогоняется пешкой c7.
    ['knight_outpost', '6k1/ppp2ppp/8/8/4P3/2N5/PP3PPP/6K1 w - - 0 1', 'c3d5'],
    // Защищённая фигура, оставшаяся под боем, не зевок.
    ['leaves_hanging', '3rk3/8/8/8/3N4/4B3/P7/6K1 w - - 0 1', 'a2a3'],
    // Рывок g2–g4 перед королём не форточка.
    ['luft', '4r1k1/8/8/8/8/8/5PPP/1R4K1 w - - 0 1', 'g2g4'],
  ])('ложный %s не засчитан', (code, fen, uci, context) => {
    expect(codes(fen, uci, context)).not.toContain(code);
  });

  it('на любых ходах реальных партий работает без сбоев', () => {
    const games = [
      `${OPERA} Nxb5 cxb5 Bxb5+ Nbd7 O-O-O Rd8 Rxd7 Rxd7 Rd1 Qe6 Bxd7+ Nxd7 Qb8+ Nxb8 Rd8#`,
      'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 e6 f4 Be7 Qf3 Qc7 O-O-O Nbd7 g4 b5 Bxf6 Nxf6 g5 Nd7 f5 Nc5 f6 gxf6 gxf6 Bf8 Rg1 Bd7 Rg7 Bxg7 fxg7 Rg8 e5 O-O-O exd6 Qb6 Ne4 Nxe4 Qxe4 f5 Qe5 Rxg7 Qxg7 Qxd4 Qxd4 e5 Qxe5 Bc6 Bh3 Bd7 Rd3 Kb8 Rc3 Rc8 Rc7 Rxc7 dxc7+ Kb7 Bg2+ Bc6 Bxc6+ Kxc6 c8=Q+',
    ];
    for (const moves of games) {
      const chess = new Chess();
      moves.split(' ').forEach((san, i) => {
        // Не только сыгранный ход, но и каждый восьмой из остальных легальных.
        const legal = chess.moves({ verbose: true });
        for (const move of legal.filter((m, j) => m.san === san || j % 8 === i % 8)) {
          expect(() => detectMotifs(chess.fen(), move.lan, { ply: i + 1 })).not.toThrow();
        }
        chess.move(san);
      });
    }
  }, 20_000);
});
