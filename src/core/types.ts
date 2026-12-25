/** Контракты данных ядра (ТЗ, раздел 6). */

export type MoveBadge =
  | 'trilliant' // !!! (Pro)
  | 'brilliant' // !! (Free + Pro)
  | 'great' // ! (Free + Pro)
  | 'best' // ★
  | 'excellent' // 👍
  | 'good' // ✓
  | 'book' // 📖
  | 'tricky' // 🎭 (Pro: авантюрный)
  | 'inaccuracy' // ?!
  | 'mistake' // ?
  | 'blunder'; // ??

/** Линия движка. Оценка и winPct всегда со стороны игрока, сделавшего (делающего) ход. */
export interface EngineLine {
  multipv: number;
  scoreCp: number | null;
  /** Положительное число: мат ставит игрок; отрицательное: мат получает игрок; 0: мат уже на доске. */
  mateIn: number | null;
  winPct: number;
  pvUci: string[];
  pvSan: string[];
}

export interface HumanPrediction {
  uci: string;
  san: string;
  probability: number; // 0..1
  source: 'maia' | 'lichess' | 'hybrid';
}

export interface MoveAnalysis {
  ply: number; // 1-based полуход
  color: 'w' | 'b';
  fenBefore: string;
  fenAfter: string;
  playedUci: string;
  playedSan: string;
  bestUci: string;
  bestSan: string;
  linesBefore: EngineLine[]; // MultiPV = 3 до хода
  evalAfter: EngineLine; // Оценка после сыгранного хода
  winLossPct: number; // DeltaW
  accuracy: number; // 0..100
  badge: MoveBadge;
  isKeyMoment: boolean;
  // Pro-метрики (этап 2)
  humanFindPct: number;
  amateurTopMoves: HumanPrediction[];
  sharpness: number;
  moveRatingDelta: number;
  // Русские пояснения (этап 3)
  detectedMotifs: string[];
  shortCommentRu: string;
  detailedExplainRu: string;
}

type ProFields = 'humanFindPct' | 'amateurTopMoves' | 'sharpness' | 'moveRatingDelta';
type CoachFields = 'detectedMotifs' | 'shortCommentRu' | 'detailedExplainRu';

/** Часть MoveAnalysis, которую целиком даёт Stockfish. */
export type EngineMoveAnalysis = Omit<MoveAnalysis, ProFields | CoachFields>;

/** Метрики, которым нужна модель «как человек». */
export type ProMetrics = Pick<MoveAnalysis, ProFields>;

/** Ход после этапа 2. pro = null, пока Maia не посчитала позицию или если она недоступна. */
export type AnalyzedMove = EngineMoveAnalysis & { pro: ProMetrics | null };

export interface CoachProfile {
  id: string;
  nameRu: string;
  tone: 'friendly' | 'strict' | 'tactical';
  avatarDataUrl: string;
  source: 'bundled' | 'chesscom_harvested';
}

export type GameResult = '1-0' | '0-1' | '1/2-1/2' | '*';

export interface PlayerInfo {
  name: string;
  rating: number | null;
}

export interface GameMove {
  ply: number;
  color: 'w' | 'b';
  uci: string;
  san: string;
  fenBefore: string;
  fenAfter: string;
  /** Остаток на часах после хода, секунды (с долями). */
  clockSec: number | null;
}

export interface GameRecord {
  source: 'chesscom-api' | 'chesscom-board' | 'chesscom-dom' | 'pgn';
  pgn: string;
  white: PlayerInfo;
  black: PlayerInfo;
  result: GameResult;
  timeControl: string | null;
  /** Дата партии в виде ГГГГ-ММ-ДД. */
  date: string | null;
  initialFen: string;
  moves: GameMove[];
}

export type DepthProfile = 'fast' | 'standard' | 'deep';

/** Значение для каждой из сторон; null, если сторона не ходила. */
export interface BySide {
  white: number | null;
  black: number | null;
}
