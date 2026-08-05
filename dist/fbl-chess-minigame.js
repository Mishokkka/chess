/* fbl-chess-minigame v1.1.0 | bundles js-chess-engine MIT */
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/js-chess-engine/dist/types/board.types.js
var require_board_types = __commonJS({
  "node_modules/js-chess-engine/dist/types/board.types.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.InternalColor = exports.Piece = void 0;
    var Piece;
    (function(Piece2) {
      Piece2[Piece2["EMPTY"] = 0] = "EMPTY";
      Piece2[Piece2["WHITE_PAWN"] = 1] = "WHITE_PAWN";
      Piece2[Piece2["WHITE_KNIGHT"] = 2] = "WHITE_KNIGHT";
      Piece2[Piece2["WHITE_BISHOP"] = 3] = "WHITE_BISHOP";
      Piece2[Piece2["WHITE_ROOK"] = 4] = "WHITE_ROOK";
      Piece2[Piece2["WHITE_QUEEN"] = 5] = "WHITE_QUEEN";
      Piece2[Piece2["WHITE_KING"] = 6] = "WHITE_KING";
      Piece2[Piece2["BLACK_PAWN"] = 7] = "BLACK_PAWN";
      Piece2[Piece2["BLACK_KNIGHT"] = 8] = "BLACK_KNIGHT";
      Piece2[Piece2["BLACK_BISHOP"] = 9] = "BLACK_BISHOP";
      Piece2[Piece2["BLACK_ROOK"] = 10] = "BLACK_ROOK";
      Piece2[Piece2["BLACK_QUEEN"] = 11] = "BLACK_QUEEN";
      Piece2[Piece2["BLACK_KING"] = 12] = "BLACK_KING";
    })(Piece || (exports.Piece = Piece = {}));
    var InternalColor;
    (function(InternalColor2) {
      InternalColor2[InternalColor2["WHITE"] = 0] = "WHITE";
      InternalColor2[InternalColor2["BLACK"] = 1] = "BLACK";
    })(InternalColor || (exports.InternalColor = InternalColor = {}));
  }
});

// node_modules/js-chess-engine/dist/types/move.types.js
var require_move_types = __commonJS({
  "node_modules/js-chess-engine/dist/types/move.types.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.MoveOrderType = exports.CastlingType = exports.PromotionPiece = exports.MoveFlag = void 0;
    var MoveFlag;
    (function(MoveFlag2) {
      MoveFlag2[MoveFlag2["NONE"] = 0] = "NONE";
      MoveFlag2[MoveFlag2["EN_PASSANT"] = 1] = "EN_PASSANT";
      MoveFlag2[MoveFlag2["CASTLING"] = 2] = "CASTLING";
      MoveFlag2[MoveFlag2["PROMOTION"] = 4] = "PROMOTION";
      MoveFlag2[MoveFlag2["PAWN_DOUBLE_PUSH"] = 8] = "PAWN_DOUBLE_PUSH";
      MoveFlag2[MoveFlag2["CAPTURE"] = 16] = "CAPTURE";
    })(MoveFlag || (exports.MoveFlag = MoveFlag = {}));
    var PromotionPiece;
    (function(PromotionPiece2) {
      PromotionPiece2[PromotionPiece2["QUEEN"] = 5] = "QUEEN";
      PromotionPiece2[PromotionPiece2["ROOK"] = 4] = "ROOK";
      PromotionPiece2[PromotionPiece2["BISHOP"] = 3] = "BISHOP";
      PromotionPiece2[PromotionPiece2["KNIGHT"] = 2] = "KNIGHT";
    })(PromotionPiece || (exports.PromotionPiece = PromotionPiece = {}));
    var CastlingType;
    (function(CastlingType2) {
      CastlingType2[CastlingType2["NONE"] = 0] = "NONE";
      CastlingType2[CastlingType2["WHITE_SHORT"] = 1] = "WHITE_SHORT";
      CastlingType2[CastlingType2["WHITE_LONG"] = 2] = "WHITE_LONG";
      CastlingType2[CastlingType2["BLACK_SHORT"] = 3] = "BLACK_SHORT";
      CastlingType2[CastlingType2["BLACK_LONG"] = 4] = "BLACK_LONG";
    })(CastlingType || (exports.CastlingType = CastlingType = {}));
    var MoveOrderType;
    (function(MoveOrderType2) {
      MoveOrderType2[MoveOrderType2["TT_MOVE"] = 1e6] = "TT_MOVE";
      MoveOrderType2[MoveOrderType2["WINNING_CAPTURE"] = 1e5] = "WINNING_CAPTURE";
      MoveOrderType2[MoveOrderType2["KILLER_1"] = 9e4] = "KILLER_1";
      MoveOrderType2[MoveOrderType2["KILLER_2"] = 8e4] = "KILLER_2";
      MoveOrderType2[MoveOrderType2["HISTORY"] = 0] = "HISTORY";
      MoveOrderType2[MoveOrderType2["LOSING_CAPTURE"] = -1e4] = "LOSING_CAPTURE";
    })(MoveOrderType || (exports.MoveOrderType = MoveOrderType = {}));
  }
});

// node_modules/js-chess-engine/dist/types/ai.types.js
var require_ai_types = __commonJS({
  "node_modules/js-chess-engine/dist/types/ai.types.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.TTEntryType = void 0;
    var TTEntryType;
    (function(TTEntryType2) {
      TTEntryType2[TTEntryType2["EXACT"] = 0] = "EXACT";
      TTEntryType2[TTEntryType2["LOWERBOUND"] = 1] = "LOWERBOUND";
      TTEntryType2[TTEntryType2["UPPERBOUND"] = 2] = "UPPERBOUND";
    })(TTEntryType || (exports.TTEntryType = TTEntryType = {}));
  }
});

// node_modules/js-chess-engine/dist/types/index.js
var require_types = __commonJS({
  "node_modules/js-chess-engine/dist/types/index.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __exportStar = exports && exports.__exportStar || function(m, exports2) {
      for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports2, p)) __createBinding(exports2, m, p);
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    __exportStar(require_board_types(), exports);
    __exportStar(require_move_types(), exports);
    __exportStar(require_ai_types(), exports);
  }
});

// node_modules/js-chess-engine/dist/utils/constants.js
var require_constants = __commonJS({
  "node_modules/js-chess-engine/dist/utils/constants.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CASTLING = exports.ROWS = exports.COLUMNS = exports.TOTAL_SQUARES = exports.BOARD_SIZE = void 0;
    exports.BOARD_SIZE = 8;
    exports.TOTAL_SQUARES = 64;
    exports.COLUMNS = ["A", "B", "C", "D", "E", "F", "G", "H"];
    exports.ROWS = ["1", "2", "3", "4", "5", "6", "7", "8"];
    exports.CASTLING = {
      WHITE_SHORT: {
        kingFrom: 4,
        // E1
        kingTo: 6,
        // G1
        rookFrom: 7,
        // H1
        rookTo: 5
        // F1
      },
      WHITE_LONG: {
        kingFrom: 4,
        // E1
        kingTo: 2,
        // C1
        rookFrom: 0,
        // A1
        rookTo: 3
        // D1
      },
      BLACK_SHORT: {
        kingFrom: 60,
        // E8
        kingTo: 62,
        // G8
        rookFrom: 63,
        // H8
        rookTo: 61
        // F8
      },
      BLACK_LONG: {
        kingFrom: 60,
        // E8
        kingTo: 58,
        // C8
        rookFrom: 56,
        // A8
        rookTo: 59
        // D8
      }
    };
  }
});

// node_modules/js-chess-engine/dist/core/Board.js
var require_Board = __commonJS({
  "node_modules/js-chess-engine/dist/core/Board.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.createEmptyBoard = createEmptyBoard;
    exports.createStartingBoard = createStartingBoard;
    exports.setPiece = setPiece;
    exports.removePiece = removePiece;
    exports.getPiece = getPiece;
    exports.getBitboard = getBitboard;
    exports.copyBoard = copyBoard;
    exports.isPieceColor = isPieceColor;
    exports.getPieceColor = getPieceColor;
    exports.oppositeColor = oppositeColor;
    exports.isSquareEmpty = isSquareEmpty;
    exports.isSquareEnemy = isSquareEnemy;
    exports.isSquareFriendly = isSquareFriendly;
    var types_1 = require_types();
    var constants_1 = require_constants();
    function createEmptyBoard() {
      return {
        // Mailbox (64 squares, each can hold a piece enum value)
        mailbox: new Int8Array(constants_1.TOTAL_SQUARES),
        // White piece bitboards
        whitePawns: 0n,
        whiteKnights: 0n,
        whiteBishops: 0n,
        whiteRooks: 0n,
        whiteQueens: 0n,
        whiteKing: 0n,
        // Black piece bitboards
        blackPawns: 0n,
        blackKnights: 0n,
        blackBishops: 0n,
        blackRooks: 0n,
        blackQueens: 0n,
        blackKing: 0n,
        // Composite bitboards
        whitePieces: 0n,
        blackPieces: 0n,
        allPieces: 0n,
        // Game state
        turn: types_1.InternalColor.WHITE,
        castlingRights: {
          whiteShort: true,
          blackShort: true,
          whiteLong: true,
          blackLong: true
        },
        enPassantSquare: null,
        halfMoveClock: 0,
        fullMoveNumber: 1,
        // Zobrist hash (will be computed)
        zobristHash: 0n,
        // Game status
        isCheck: false,
        isCheckmate: false,
        isStalemate: false
      };
    }
    function createStartingBoard() {
      const board = createEmptyBoard();
      for (let i = 8; i < 16; i++) {
        setPiece(board, i, types_1.Piece.WHITE_PAWN);
      }
      for (let i = 48; i < 56; i++) {
        setPiece(board, i, types_1.Piece.BLACK_PAWN);
      }
      setPiece(board, 0, types_1.Piece.WHITE_ROOK);
      setPiece(board, 1, types_1.Piece.WHITE_KNIGHT);
      setPiece(board, 2, types_1.Piece.WHITE_BISHOP);
      setPiece(board, 3, types_1.Piece.WHITE_QUEEN);
      setPiece(board, 4, types_1.Piece.WHITE_KING);
      setPiece(board, 5, types_1.Piece.WHITE_BISHOP);
      setPiece(board, 6, types_1.Piece.WHITE_KNIGHT);
      setPiece(board, 7, types_1.Piece.WHITE_ROOK);
      setPiece(board, 56, types_1.Piece.BLACK_ROOK);
      setPiece(board, 57, types_1.Piece.BLACK_KNIGHT);
      setPiece(board, 58, types_1.Piece.BLACK_BISHOP);
      setPiece(board, 59, types_1.Piece.BLACK_QUEEN);
      setPiece(board, 60, types_1.Piece.BLACK_KING);
      setPiece(board, 61, types_1.Piece.BLACK_BISHOP);
      setPiece(board, 62, types_1.Piece.BLACK_KNIGHT);
      setPiece(board, 63, types_1.Piece.BLACK_ROOK);
      board.castlingRights = {
        whiteShort: true,
        whiteLong: true,
        blackShort: true,
        blackLong: true
      };
      return board;
    }
    function setPiece(board, index, piece) {
      const existingPiece = board.mailbox[index];
      if (existingPiece !== types_1.Piece.EMPTY) {
        removePiece(board, index);
      }
      board.mailbox[index] = piece;
      if (piece === types_1.Piece.EMPTY) {
        return;
      }
      const bitboard = 1n << BigInt(index);
      switch (piece) {
        case types_1.Piece.WHITE_PAWN:
          board.whitePawns |= bitboard;
          board.whitePieces |= bitboard;
          break;
        case types_1.Piece.WHITE_KNIGHT:
          board.whiteKnights |= bitboard;
          board.whitePieces |= bitboard;
          break;
        case types_1.Piece.WHITE_BISHOP:
          board.whiteBishops |= bitboard;
          board.whitePieces |= bitboard;
          break;
        case types_1.Piece.WHITE_ROOK:
          board.whiteRooks |= bitboard;
          board.whitePieces |= bitboard;
          break;
        case types_1.Piece.WHITE_QUEEN:
          board.whiteQueens |= bitboard;
          board.whitePieces |= bitboard;
          break;
        case types_1.Piece.WHITE_KING:
          board.whiteKing |= bitboard;
          board.whitePieces |= bitboard;
          break;
        case types_1.Piece.BLACK_PAWN:
          board.blackPawns |= bitboard;
          board.blackPieces |= bitboard;
          break;
        case types_1.Piece.BLACK_KNIGHT:
          board.blackKnights |= bitboard;
          board.blackPieces |= bitboard;
          break;
        case types_1.Piece.BLACK_BISHOP:
          board.blackBishops |= bitboard;
          board.blackPieces |= bitboard;
          break;
        case types_1.Piece.BLACK_ROOK:
          board.blackRooks |= bitboard;
          board.blackPieces |= bitboard;
          break;
        case types_1.Piece.BLACK_QUEEN:
          board.blackQueens |= bitboard;
          board.blackPieces |= bitboard;
          break;
        case types_1.Piece.BLACK_KING:
          board.blackKing |= bitboard;
          board.blackPieces |= bitboard;
          break;
      }
      board.allPieces = board.whitePieces | board.blackPieces;
    }
    function removePiece(board, index) {
      const piece = board.mailbox[index];
      if (piece === types_1.Piece.EMPTY) {
        return;
      }
      board.mailbox[index] = types_1.Piece.EMPTY;
      const bitboard = ~(1n << BigInt(index));
      switch (piece) {
        case types_1.Piece.WHITE_PAWN:
          board.whitePawns &= bitboard;
          board.whitePieces &= bitboard;
          break;
        case types_1.Piece.WHITE_KNIGHT:
          board.whiteKnights &= bitboard;
          board.whitePieces &= bitboard;
          break;
        case types_1.Piece.WHITE_BISHOP:
          board.whiteBishops &= bitboard;
          board.whitePieces &= bitboard;
          break;
        case types_1.Piece.WHITE_ROOK:
          board.whiteRooks &= bitboard;
          board.whitePieces &= bitboard;
          break;
        case types_1.Piece.WHITE_QUEEN:
          board.whiteQueens &= bitboard;
          board.whitePieces &= bitboard;
          break;
        case types_1.Piece.WHITE_KING:
          board.whiteKing &= bitboard;
          board.whitePieces &= bitboard;
          break;
        case types_1.Piece.BLACK_PAWN:
          board.blackPawns &= bitboard;
          board.blackPieces &= bitboard;
          break;
        case types_1.Piece.BLACK_KNIGHT:
          board.blackKnights &= bitboard;
          board.blackPieces &= bitboard;
          break;
        case types_1.Piece.BLACK_BISHOP:
          board.blackBishops &= bitboard;
          board.blackPieces &= bitboard;
          break;
        case types_1.Piece.BLACK_ROOK:
          board.blackRooks &= bitboard;
          board.blackPieces &= bitboard;
          break;
        case types_1.Piece.BLACK_QUEEN:
          board.blackQueens &= bitboard;
          board.blackPieces &= bitboard;
          break;
        case types_1.Piece.BLACK_KING:
          board.blackKing &= bitboard;
          board.blackPieces &= bitboard;
          break;
      }
      board.allPieces = board.whitePieces | board.blackPieces;
    }
    function getPiece(board, index) {
      return board.mailbox[index];
    }
    function getBitboard(board, piece) {
      switch (piece) {
        case types_1.Piece.WHITE_PAWN:
          return board.whitePawns;
        case types_1.Piece.WHITE_KNIGHT:
          return board.whiteKnights;
        case types_1.Piece.WHITE_BISHOP:
          return board.whiteBishops;
        case types_1.Piece.WHITE_ROOK:
          return board.whiteRooks;
        case types_1.Piece.WHITE_QUEEN:
          return board.whiteQueens;
        case types_1.Piece.WHITE_KING:
          return board.whiteKing;
        case types_1.Piece.BLACK_PAWN:
          return board.blackPawns;
        case types_1.Piece.BLACK_KNIGHT:
          return board.blackKnights;
        case types_1.Piece.BLACK_BISHOP:
          return board.blackBishops;
        case types_1.Piece.BLACK_ROOK:
          return board.blackRooks;
        case types_1.Piece.BLACK_QUEEN:
          return board.blackQueens;
        case types_1.Piece.BLACK_KING:
          return board.blackKing;
        default:
          return 0n;
      }
    }
    function copyBoard(source) {
      return {
        // Copy mailbox
        mailbox: new Int8Array(source.mailbox),
        // Copy bitboards (primitives, so direct copy)
        whitePawns: source.whitePawns,
        whiteKnights: source.whiteKnights,
        whiteBishops: source.whiteBishops,
        whiteRooks: source.whiteRooks,
        whiteQueens: source.whiteQueens,
        whiteKing: source.whiteKing,
        blackPawns: source.blackPawns,
        blackKnights: source.blackKnights,
        blackBishops: source.blackBishops,
        blackRooks: source.blackRooks,
        blackQueens: source.blackQueens,
        blackKing: source.blackKing,
        whitePieces: source.whitePieces,
        blackPieces: source.blackPieces,
        allPieces: source.allPieces,
        // Copy game state
        turn: source.turn,
        castlingRights: { ...source.castlingRights },
        enPassantSquare: source.enPassantSquare,
        halfMoveClock: source.halfMoveClock,
        fullMoveNumber: source.fullMoveNumber,
        zobristHash: source.zobristHash,
        isCheck: source.isCheck,
        isCheckmate: source.isCheckmate,
        isStalemate: source.isStalemate
      };
    }
    function isPieceColor(piece, color) {
      if (piece === types_1.Piece.EMPTY) {
        return false;
      }
      if (color === types_1.InternalColor.WHITE) {
        return piece >= types_1.Piece.WHITE_PAWN && piece <= types_1.Piece.WHITE_KING;
      } else {
        return piece >= types_1.Piece.BLACK_PAWN && piece <= types_1.Piece.BLACK_KING;
      }
    }
    function getPieceColor(piece) {
      if (piece === types_1.Piece.EMPTY) {
        return null;
      }
      return piece >= types_1.Piece.WHITE_PAWN && piece <= types_1.Piece.WHITE_KING ? types_1.InternalColor.WHITE : types_1.InternalColor.BLACK;
    }
    function oppositeColor(color) {
      return color === types_1.InternalColor.WHITE ? types_1.InternalColor.BLACK : types_1.InternalColor.WHITE;
    }
    function isSquareEmpty(board, index) {
      return board.mailbox[index] === types_1.Piece.EMPTY;
    }
    function isSquareEnemy(board, index, color) {
      const piece = board.mailbox[index];
      if (piece === types_1.Piece.EMPTY) {
        return false;
      }
      const pieceColor = getPieceColor(piece);
      return pieceColor !== null && pieceColor !== color;
    }
    function isSquareFriendly(board, index, color) {
      const piece = board.mailbox[index];
      if (piece === types_1.Piece.EMPTY) {
        return false;
      }
      return isPieceColor(piece, color);
    }
  }
});

// node_modules/js-chess-engine/dist/utils/conversion.js
var require_conversion = __commonJS({
  "node_modules/js-chess-engine/dist/utils/conversion.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.squareToIndex = squareToIndex;
    exports.indexToSquare = indexToSquare;
    exports.getFileIndex = getFileIndex;
    exports.getRankIndex = getRankIndex;
    exports.getFile = getFile;
    exports.getRank = getRank;
    exports.fileRankToIndex = fileRankToIndex;
    exports.isValidSquare = isValidSquare;
    exports.isValidIndex = isValidIndex;
    exports.indexToBitboard = indexToBitboard;
    exports.squareToBitboard = squareToBitboard;
    exports.bitboardToIndices = bitboardToIndices;
    exports.getLowestSetBit = getLowestSetBit;
    exports.getHighestSetBit = getHighestSetBit;
    exports.popCount = popCount;
    exports.manhattanDistance = manhattanDistance;
    exports.chebyshevDistance = chebyshevDistance;
    exports.isOnEdge = isOnEdge;
    exports.isAFile = isAFile;
    exports.isHFile = isHFile;
    exports.isRank1 = isRank1;
    exports.isRank8 = isRank8;
    var constants_1 = require_constants();
    function squareToIndex(square) {
      const normalized = square.toUpperCase();
      if (normalized.length !== 2) {
        throw new Error(`Invalid square notation: ${square}`);
      }
      const file = normalized[0];
      const rank = normalized[1];
      const fileIndex = constants_1.COLUMNS.indexOf(file);
      const rankIndex = constants_1.ROWS.indexOf(rank);
      if (fileIndex === -1 || rankIndex === -1) {
        throw new Error(`Invalid square notation: ${square}`);
      }
      return rankIndex * 8 + fileIndex;
    }
    function indexToSquare(index) {
      if (index < 0 || index > 63) {
        throw new Error(`Invalid square index: ${index}`);
      }
      const fileIndex = index % 8;
      const rankIndex = Math.floor(index / 8);
      return `${constants_1.COLUMNS[fileIndex]}${constants_1.ROWS[rankIndex]}`;
    }
    function getFileIndex(index) {
      return index % 8;
    }
    function getRankIndex(index) {
      return Math.floor(index / 8);
    }
    function getFile(square) {
      const normalized = square.toUpperCase();
      const fileIndex = constants_1.COLUMNS.indexOf(normalized[0]);
      if (fileIndex === -1) {
        throw new Error(`Invalid square notation: ${square}`);
      }
      return fileIndex;
    }
    function getRank(square) {
      const normalized = square.toUpperCase();
      const rankIndex = constants_1.ROWS.indexOf(normalized[1]);
      if (rankIndex === -1) {
        throw new Error(`Invalid square notation: ${square}`);
      }
      return rankIndex;
    }
    function fileRankToIndex(file, rank) {
      return rank * 8 + file;
    }
    function isValidSquare(square) {
      if (typeof square !== "string" || square.length !== 2) {
        return false;
      }
      const normalized = square.toUpperCase();
      const file = normalized[0];
      const rank = normalized[1];
      return constants_1.COLUMNS.includes(file) && constants_1.ROWS.includes(rank);
    }
    function isValidIndex(index) {
      return Number.isInteger(index) && index >= 0 && index <= 63;
    }
    function indexToBitboard(index) {
      return 1n << BigInt(index);
    }
    function squareToBitboard(square) {
      return indexToBitboard(squareToIndex(square));
    }
    function bitboardToIndices(bitboard) {
      const indices = [];
      let bb = bitboard;
      while (bb !== 0n) {
        const index = getLowestSetBit(bb);
        indices.push(index);
        bb &= bb - 1n;
      }
      return indices;
    }
    var DE_BRUIJN_64 = 0x03f79d71b4cb0a89n;
    var MASK_64 = 0xffffffffffffffffn;
    var DE_BRUIJN_TABLE = new Int8Array(64);
    for (let i = 0; i < 64; i++) {
      DE_BRUIJN_TABLE[Number(((1n << BigInt(i)) * DE_BRUIJN_64 & MASK_64) >> 58n)] = i;
    }
    function getLowestSetBit(bitboard) {
      if (bitboard === 0n)
        return -1;
      const isolated = bitboard & -bitboard;
      return DE_BRUIJN_TABLE[Number((isolated * DE_BRUIJN_64 & MASK_64) >> 58n)];
    }
    function getHighestSetBit(bitboard) {
      if (bitboard === 0n)
        return -1;
      let bb = bitboard;
      bb |= bb >> 1n;
      bb |= bb >> 2n;
      bb |= bb >> 4n;
      bb |= bb >> 8n;
      bb |= bb >> 16n;
      bb |= bb >> 32n;
      const msb = bb - (bb >> 1n);
      return DE_BRUIJN_TABLE[Number((msb * DE_BRUIJN_64 & MASK_64) >> 58n)];
    }
    function popCount(bitboard) {
      let count = 0;
      let bb = bitboard;
      while (bb !== 0n) {
        bb &= bb - 1n;
        count++;
      }
      return count;
    }
    function manhattanDistance(from, to) {
      const fromFile = getFileIndex(from);
      const fromRank = getRankIndex(from);
      const toFile = getFileIndex(to);
      const toRank = getRankIndex(to);
      return Math.abs(fromFile - toFile) + Math.abs(fromRank - toRank);
    }
    function chebyshevDistance(from, to) {
      const fromFile = getFileIndex(from);
      const fromRank = getRankIndex(from);
      const toFile = getFileIndex(to);
      const toRank = getRankIndex(to);
      return Math.max(Math.abs(fromFile - toFile), Math.abs(fromRank - toRank));
    }
    function isOnEdge(index) {
      const file = getFileIndex(index);
      const rank = getRankIndex(index);
      return file === 0 || file === 7 || rank === 0 || rank === 7;
    }
    function isAFile(index) {
      return getFileIndex(index) === 0;
    }
    function isHFile(index) {
      return getFileIndex(index) === 7;
    }
    function isRank1(index) {
      return getRankIndex(index) === 0;
    }
    function isRank8(index) {
      return getRankIndex(index) === 7;
    }
  }
});

// node_modules/js-chess-engine/dist/core/Position.js
var require_Position = __commonJS({
  "node_modules/js-chess-engine/dist/core/Position.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.KNIGHT_ATTACKS = exports.KING_ATTACKS = exports.NOT_RANK_8 = exports.NOT_RANK_1 = exports.NOT_GH_FILE = exports.NOT_AB_FILE = exports.NOT_H_FILE = exports.NOT_A_FILE = exports.EDGE_MASK = exports.ANTI_DIAGONAL_MASKS = exports.DIAGONAL_MASKS = exports.RANK_MASKS = exports.FILE_MASKS = void 0;
    exports.shiftNorth = shiftNorth;
    exports.shiftSouth = shiftSouth;
    exports.shiftEast = shiftEast;
    exports.shiftWest = shiftWest;
    exports.shiftNorthEast = shiftNorthEast;
    exports.shiftNorthWest = shiftNorthWest;
    exports.shiftSouthEast = shiftSouthEast;
    exports.shiftSouthWest = shiftSouthWest;
    exports.getFileMask = getFileMask;
    exports.getRankMask = getRankMask;
    exports.getDiagonalMask = getDiagonalMask;
    exports.getAntiDiagonalMask = getAntiDiagonalMask;
    exports.getRookAttacks = getRookAttacks;
    exports.getBishopAttacks = getBishopAttacks;
    exports.getQueenAttacks = getQueenAttacks;
    exports.initializeAttackTables = initializeAttackTables;
    exports.getKingAttacks = getKingAttacks;
    exports.getKnightAttacks = getKnightAttacks;
    exports.getWhitePawnAttacks = getWhitePawnAttacks;
    exports.getBlackPawnAttacks = getBlackPawnAttacks;
    exports.getWhitePawnsAttacks = getWhitePawnsAttacks;
    exports.getBlackPawnsAttacks = getBlackPawnsAttacks;
    var conversion_1 = require_conversion();
    exports.FILE_MASKS = [
      0x0101010101010101n,
      // A-file
      0x0202020202020202n,
      // B-file
      0x0404040404040404n,
      // C-file
      0x0808080808080808n,
      // D-file
      0x1010101010101010n,
      // E-file
      0x2020202020202020n,
      // F-file
      0x4040404040404040n,
      // G-file
      0x8080808080808080n
      // H-file
    ];
    exports.RANK_MASKS = [
      0x00000000000000ffn,
      // Rank 1
      0x000000000000ff00n,
      // Rank 2
      0x0000000000ff0000n,
      // Rank 3
      0x00000000ff000000n,
      // Rank 4
      0x000000ff00000000n,
      // Rank 5
      0x0000ff0000000000n,
      // Rank 6
      0x00ff000000000000n,
      // Rank 7
      0xff00000000000000n
      // Rank 8
    ];
    exports.DIAGONAL_MASKS = [
      0x0000000000000001n,
      0x0000000000000102n,
      0x0000000000010204n,
      0x0000000001020408n,
      0x0000000102040810n,
      0x0000010204081020n,
      0x0001020408102040n,
      0x0102040810204080n,
      0x0204081020408000n,
      0x0408102040800000n,
      0x0810204080000000n,
      0x1020408000000000n,
      0x2040800000000000n,
      0x4080000000000000n,
      0x8000000000000000n
    ];
    exports.ANTI_DIAGONAL_MASKS = [
      0x0000000000000080n,
      0x0000000000008040n,
      0x0000000000804020n,
      0x0000000080402010n,
      0x0000008040201008n,
      0x0000804020100804n,
      0x0080402010080402n,
      0x8040201008040201n,
      0x4020100804020100n,
      0x2010080402010000n,
      0x1008040201000000n,
      0x0804020100000000n,
      0x0402010000000000n,
      0x0201000000000000n,
      0x0100000000000000n
    ];
    exports.EDGE_MASK = 0xff818181818181ffn;
    exports.NOT_A_FILE = 0xfefefefefefefefen;
    exports.NOT_H_FILE = 0x7f7f7f7f7f7f7f7fn;
    exports.NOT_AB_FILE = 0xfcfcfcfcfcfcfcfcn;
    exports.NOT_GH_FILE = 0x3f3f3f3f3f3f3f3fn;
    exports.NOT_RANK_1 = 0xffffffffffffff00n;
    exports.NOT_RANK_8 = 0x00ffffffffffffffn;
    function shiftNorth(bb) {
      return (bb & exports.NOT_RANK_8) << 8n;
    }
    function shiftSouth(bb) {
      return (bb & exports.NOT_RANK_1) >> 8n;
    }
    function shiftEast(bb) {
      return (bb & exports.NOT_H_FILE) << 1n;
    }
    function shiftWest(bb) {
      return (bb & exports.NOT_A_FILE) >> 1n;
    }
    function shiftNorthEast(bb) {
      return (bb & exports.NOT_H_FILE & exports.NOT_RANK_8) << 9n;
    }
    function shiftNorthWest(bb) {
      return (bb & exports.NOT_A_FILE & exports.NOT_RANK_8) << 7n;
    }
    function shiftSouthEast(bb) {
      return (bb & exports.NOT_H_FILE & exports.NOT_RANK_1) >> 7n;
    }
    function shiftSouthWest(bb) {
      return (bb & exports.NOT_A_FILE & exports.NOT_RANK_1) >> 9n;
    }
    function getFileMask(index) {
      const file = (0, conversion_1.getFileIndex)(index);
      return exports.FILE_MASKS[file];
    }
    function getRankMask(index) {
      const rank = (0, conversion_1.getRankIndex)(index);
      return exports.RANK_MASKS[rank];
    }
    function getDiagonalMask(index) {
      const file = (0, conversion_1.getFileIndex)(index);
      const rank = (0, conversion_1.getRankIndex)(index);
      const diagonalIndex = 7 + rank - file;
      return exports.DIAGONAL_MASKS[diagonalIndex];
    }
    function getAntiDiagonalMask(index) {
      const file = (0, conversion_1.getFileIndex)(index);
      const rank = (0, conversion_1.getRankIndex)(index);
      const antiDiagonalIndex = rank + file;
      return exports.ANTI_DIAGONAL_MASKS[antiDiagonalIndex];
    }
    var RAY_TABLE = Array.from({ length: 8 }, () => new Array(64));
    function initRayTables() {
      const directions = [8, -8, 1, -1, 9, 7, -7, -9];
      for (let dirIdx = 0; dirIdx < 8; dirIdx++) {
        const dir = directions[dirIdx];
        for (let sq = 0; sq < 64; sq++) {
          let attacks = 0n;
          let current = sq;
          while (true) {
            const next = current + dir;
            if (next < 0 || next > 63)
              break;
            const cf = current % 8;
            const nf = next % 8;
            const fd = Math.abs(nf - cf);
            if (dir === 1 || dir === -1) {
              if (fd !== 1)
                break;
            } else if (dir === 8 || dir === -8) {
              if (fd !== 0)
                break;
            } else {
              if (fd !== 1)
                break;
            }
            attacks |= 1n << BigInt(next);
            current = next;
          }
          RAY_TABLE[dirIdx][sq] = attacks;
        }
      }
    }
    initRayTables();
    function positiveRay(dirIdx, square, occupied) {
      const ray = RAY_TABLE[dirIdx][square];
      const blockers = ray & occupied;
      if (blockers === 0n)
        return ray;
      const first = (0, conversion_1.getLowestSetBit)(blockers);
      return ray ^ RAY_TABLE[dirIdx][first];
    }
    function negativeRay(dirIdx, square, occupied) {
      const ray = RAY_TABLE[dirIdx][square];
      const blockers = ray & occupied;
      if (blockers === 0n)
        return ray;
      const first = (0, conversion_1.getHighestSetBit)(blockers);
      return ray ^ RAY_TABLE[dirIdx][first];
    }
    function getRookAttacks(square, occupied) {
      return positiveRay(0, square, occupied) | // North
      negativeRay(1, square, occupied) | // South
      positiveRay(2, square, occupied) | // East
      negativeRay(3, square, occupied);
    }
    function getBishopAttacks(square, occupied) {
      return positiveRay(4, square, occupied) | // NE
      positiveRay(5, square, occupied) | // NW
      negativeRay(6, square, occupied) | // SE
      negativeRay(7, square, occupied);
    }
    function getQueenAttacks(square, occupied) {
      return getRookAttacks(square, occupied) | getBishopAttacks(square, occupied);
    }
    exports.KING_ATTACKS = new Array(64);
    exports.KNIGHT_ATTACKS = new Array(64);
    function initializeAttackTables() {
      for (let sq = 0; sq < 64; sq++) {
        let attacks = 0n;
        const sqBit = 1n << BigInt(sq);
        attacks |= shiftNorth(sqBit);
        attacks |= shiftSouth(sqBit);
        attacks |= shiftEast(sqBit);
        attacks |= shiftWest(sqBit);
        attacks |= shiftNorthEast(sqBit);
        attacks |= shiftNorthWest(sqBit);
        attacks |= shiftSouthEast(sqBit);
        attacks |= shiftSouthWest(sqBit);
        exports.KING_ATTACKS[sq] = attacks;
      }
      for (let sq = 0; sq < 64; sq++) {
        let attacks = 0n;
        const sqBit = 1n << BigInt(sq);
        const nnw = shiftNorth(shiftNorth(shiftWest(sqBit)));
        const nne = shiftNorth(shiftNorth(shiftEast(sqBit)));
        const nee = shiftEast(shiftEast(shiftNorth(sqBit)));
        const see = shiftEast(shiftEast(shiftSouth(sqBit)));
        const sse = shiftSouth(shiftSouth(shiftEast(sqBit)));
        const ssw = shiftSouth(shiftSouth(shiftWest(sqBit)));
        const sww = shiftWest(shiftWest(shiftSouth(sqBit)));
        const nww = shiftWest(shiftWest(shiftNorth(sqBit)));
        attacks = nnw | nne | nee | see | sse | ssw | sww | nww;
        exports.KNIGHT_ATTACKS[sq] = attacks;
      }
    }
    initializeAttackTables();
    function getKingAttacks(square) {
      const attacks = exports.KING_ATTACKS[square];
      return attacks !== void 0 ? attacks : 0n;
    }
    function getKnightAttacks(square) {
      const attacks = exports.KNIGHT_ATTACKS[square];
      return attacks !== void 0 ? attacks : 0n;
    }
    function getWhitePawnAttacks(square) {
      const sqBit = 1n << BigInt(square);
      return shiftNorthEast(sqBit) | shiftNorthWest(sqBit);
    }
    function getBlackPawnAttacks(square) {
      const sqBit = 1n << BigInt(square);
      return shiftSouthEast(sqBit) | shiftSouthWest(sqBit);
    }
    function getWhitePawnsAttacks(pawns) {
      return shiftNorthEast(pawns) | shiftNorthWest(pawns);
    }
    function getBlackPawnsAttacks(pawns) {
      return shiftSouthEast(pawns) | shiftSouthWest(pawns);
    }
  }
});

// node_modules/js-chess-engine/dist/core/AttackDetector.js
var require_AttackDetector = __commonJS({
  "node_modules/js-chess-engine/dist/core/AttackDetector.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.isSquareAttacked = isSquareAttacked;
    exports.isKingInCheck = isKingInCheck;
    exports.getAttackedSquares = getAttackedSquares;
    exports.getAttackers = getAttackers;
    exports.wouldLeaveKingInCheck = wouldLeaveKingInCheck;
    var types_1 = require_types();
    var Position_1 = require_Position();
    var conversion_1 = require_conversion();
    function isSquareAttacked(board, square, attackerColor) {
      const attackers = attackerColor === types_1.InternalColor.WHITE ? board.whitePieces : board.blackPieces;
      const pawnAttackOrigins = attackerColor === types_1.InternalColor.WHITE ? (0, Position_1.getBlackPawnAttacks)(square) : (0, Position_1.getWhitePawnAttacks)(square);
      const pawns = attackerColor === types_1.InternalColor.WHITE ? board.whitePawns : board.blackPawns;
      if ((pawnAttackOrigins & pawns) !== 0n) {
        return true;
      }
      const knightAttacks = (0, Position_1.getKnightAttacks)(square);
      const knights = attackerColor === types_1.InternalColor.WHITE ? board.whiteKnights : board.blackKnights;
      if ((knightAttacks & knights) !== 0n) {
        return true;
      }
      const bishopAttacks = (0, Position_1.getBishopAttacks)(square, board.allPieces);
      const bishops = attackerColor === types_1.InternalColor.WHITE ? board.whiteBishops : board.blackBishops;
      const queens = attackerColor === types_1.InternalColor.WHITE ? board.whiteQueens : board.blackQueens;
      if ((bishopAttacks & (bishops | queens)) !== 0n) {
        return true;
      }
      const rookAttacks = (0, Position_1.getRookAttacks)(square, board.allPieces);
      const rooks = attackerColor === types_1.InternalColor.WHITE ? board.whiteRooks : board.blackRooks;
      if ((rookAttacks & (rooks | queens)) !== 0n) {
        return true;
      }
      const kingAttacks = (0, Position_1.getKingAttacks)(square);
      const king = attackerColor === types_1.InternalColor.WHITE ? board.whiteKing : board.blackKing;
      if ((kingAttacks & king) !== 0n) {
        return true;
      }
      return false;
    }
    function isKingInCheck(board) {
      const kingBitboard = board.turn === types_1.InternalColor.WHITE ? board.whiteKing : board.blackKing;
      if (kingBitboard === 0n) {
        return false;
      }
      const kingSquare = (0, conversion_1.getLowestSetBit)(kingBitboard);
      const opponentColor = board.turn === types_1.InternalColor.WHITE ? types_1.InternalColor.BLACK : types_1.InternalColor.WHITE;
      return isSquareAttacked(board, kingSquare, opponentColor);
    }
    function getAttackedSquares(board, attackerColor) {
      let attacked = 0n;
      const pawns = attackerColor === types_1.InternalColor.WHITE ? board.whitePawns : board.blackPawns;
      if (attackerColor === types_1.InternalColor.WHITE) {
        attacked |= (pawns & 0xfefefefefefefefen) << 9n;
        attacked |= (pawns & 0x7f7f7f7f7f7f7f7fn) << 7n;
      } else {
        attacked |= (pawns & 0xfefefefefefefefen) >> 7n;
        attacked |= (pawns & 0x7f7f7f7f7f7f7f7fn) >> 9n;
      }
      const knights = attackerColor === types_1.InternalColor.WHITE ? board.whiteKnights : board.blackKnights;
      let knightsBB = knights;
      while (knightsBB !== 0n) {
        const sq = (0, conversion_1.getLowestSetBit)(knightsBB);
        attacked |= (0, Position_1.getKnightAttacks)(sq);
        knightsBB &= knightsBB - 1n;
      }
      const bishops = attackerColor === types_1.InternalColor.WHITE ? board.whiteBishops : board.blackBishops;
      let bishopsBB = bishops;
      while (bishopsBB !== 0n) {
        const sq = (0, conversion_1.getLowestSetBit)(bishopsBB);
        attacked |= (0, Position_1.getBishopAttacks)(sq, board.allPieces);
        bishopsBB &= bishopsBB - 1n;
      }
      const rooks = attackerColor === types_1.InternalColor.WHITE ? board.whiteRooks : board.blackRooks;
      let rooksBB = rooks;
      while (rooksBB !== 0n) {
        const sq = (0, conversion_1.getLowestSetBit)(rooksBB);
        attacked |= (0, Position_1.getRookAttacks)(sq, board.allPieces);
        rooksBB &= rooksBB - 1n;
      }
      const queens = attackerColor === types_1.InternalColor.WHITE ? board.whiteQueens : board.blackQueens;
      let queensBB = queens;
      while (queensBB !== 0n) {
        const sq = (0, conversion_1.getLowestSetBit)(queensBB);
        attacked |= (0, Position_1.getQueenAttacks)(sq, board.allPieces);
        queensBB &= queensBB - 1n;
      }
      const king = attackerColor === types_1.InternalColor.WHITE ? board.whiteKing : board.blackKing;
      if (king !== 0n) {
        const kingSquare = (0, conversion_1.getLowestSetBit)(king);
        attacked |= (0, Position_1.getKingAttacks)(kingSquare);
      }
      return attacked;
    }
    function getAttackers(board, square, attackerColor) {
      let attackers = 0n;
      const pawnAttackOrigins = attackerColor === types_1.InternalColor.WHITE ? (0, Position_1.getBlackPawnAttacks)(square) : (0, Position_1.getWhitePawnAttacks)(square);
      const pawns = attackerColor === types_1.InternalColor.WHITE ? board.whitePawns : board.blackPawns;
      attackers |= pawnAttackOrigins & pawns;
      const knightAttacks = (0, Position_1.getKnightAttacks)(square);
      const knights = attackerColor === types_1.InternalColor.WHITE ? board.whiteKnights : board.blackKnights;
      attackers |= knightAttacks & knights;
      const bishopAttacks = (0, Position_1.getBishopAttacks)(square, board.allPieces);
      const bishops = attackerColor === types_1.InternalColor.WHITE ? board.whiteBishops : board.blackBishops;
      const queens = attackerColor === types_1.InternalColor.WHITE ? board.whiteQueens : board.blackQueens;
      attackers |= bishopAttacks & (bishops | queens);
      const rookAttacks = (0, Position_1.getRookAttacks)(square, board.allPieces);
      const rooks = attackerColor === types_1.InternalColor.WHITE ? board.whiteRooks : board.blackRooks;
      attackers |= rookAttacks & (rooks | queens);
      const kingAttacks = (0, Position_1.getKingAttacks)(square);
      const king = attackerColor === types_1.InternalColor.WHITE ? board.whiteKing : board.blackKing;
      attackers |= kingAttacks & king;
      return attackers;
    }
    function wouldLeaveKingInCheck(board, from, to) {
      const piece = board.mailbox[from];
      const capturedPiece = board.mailbox[to];
      const color = board.turn;
      board.mailbox[from] = types_1.Piece.EMPTY;
      board.mailbox[to] = piece;
      const fromBit = 1n << BigInt(from);
      const toBit = 1n << BigInt(to);
      const moveBits = fromBit | toBit;
      let originalPieceBB;
      let originalCapturedBB = null;
      switch (piece) {
        case types_1.Piece.WHITE_PAWN:
          originalPieceBB = board.whitePawns;
          board.whitePawns = board.whitePawns & ~fromBit | toBit;
          break;
        case types_1.Piece.WHITE_KNIGHT:
          originalPieceBB = board.whiteKnights;
          board.whiteKnights = board.whiteKnights & ~fromBit | toBit;
          break;
        case types_1.Piece.WHITE_BISHOP:
          originalPieceBB = board.whiteBishops;
          board.whiteBishops = board.whiteBishops & ~fromBit | toBit;
          break;
        case types_1.Piece.WHITE_ROOK:
          originalPieceBB = board.whiteRooks;
          board.whiteRooks = board.whiteRooks & ~fromBit | toBit;
          break;
        case types_1.Piece.WHITE_QUEEN:
          originalPieceBB = board.whiteQueens;
          board.whiteQueens = board.whiteQueens & ~fromBit | toBit;
          break;
        case types_1.Piece.WHITE_KING:
          originalPieceBB = board.whiteKing;
          board.whiteKing = board.whiteKing & ~fromBit | toBit;
          break;
        case types_1.Piece.BLACK_PAWN:
          originalPieceBB = board.blackPawns;
          board.blackPawns = board.blackPawns & ~fromBit | toBit;
          break;
        case types_1.Piece.BLACK_KNIGHT:
          originalPieceBB = board.blackKnights;
          board.blackKnights = board.blackKnights & ~fromBit | toBit;
          break;
        case types_1.Piece.BLACK_BISHOP:
          originalPieceBB = board.blackBishops;
          board.blackBishops = board.blackBishops & ~fromBit | toBit;
          break;
        case types_1.Piece.BLACK_ROOK:
          originalPieceBB = board.blackRooks;
          board.blackRooks = board.blackRooks & ~fromBit | toBit;
          break;
        case types_1.Piece.BLACK_QUEEN:
          originalPieceBB = board.blackQueens;
          board.blackQueens = board.blackQueens & ~fromBit | toBit;
          break;
        case types_1.Piece.BLACK_KING:
          originalPieceBB = board.blackKing;
          board.blackKing = board.blackKing & ~fromBit | toBit;
          break;
        default:
          originalPieceBB = 0n;
      }
      if (capturedPiece !== types_1.Piece.EMPTY) {
        switch (capturedPiece) {
          case types_1.Piece.WHITE_PAWN:
            originalCapturedBB = board.whitePawns;
            board.whitePawns &= ~toBit;
            break;
          case types_1.Piece.WHITE_KNIGHT:
            originalCapturedBB = board.whiteKnights;
            board.whiteKnights &= ~toBit;
            break;
          case types_1.Piece.WHITE_BISHOP:
            originalCapturedBB = board.whiteBishops;
            board.whiteBishops &= ~toBit;
            break;
          case types_1.Piece.WHITE_ROOK:
            originalCapturedBB = board.whiteRooks;
            board.whiteRooks &= ~toBit;
            break;
          case types_1.Piece.WHITE_QUEEN:
            originalCapturedBB = board.whiteQueens;
            board.whiteQueens &= ~toBit;
            break;
          case types_1.Piece.BLACK_PAWN:
            originalCapturedBB = board.blackPawns;
            board.blackPawns &= ~toBit;
            break;
          case types_1.Piece.BLACK_KNIGHT:
            originalCapturedBB = board.blackKnights;
            board.blackKnights &= ~toBit;
            break;
          case types_1.Piece.BLACK_BISHOP:
            originalCapturedBB = board.blackBishops;
            board.blackBishops &= ~toBit;
            break;
          case types_1.Piece.BLACK_ROOK:
            originalCapturedBB = board.blackRooks;
            board.blackRooks &= ~toBit;
            break;
          case types_1.Piece.BLACK_QUEEN:
            originalCapturedBB = board.blackQueens;
            board.blackQueens &= ~toBit;
            break;
        }
      }
      const originalWhitePieces = board.whitePieces;
      const originalBlackPieces = board.blackPieces;
      const originalAllPieces = board.allPieces;
      board.whitePieces = board.whitePawns | board.whiteKnights | board.whiteBishops | board.whiteRooks | board.whiteQueens | board.whiteKing;
      board.blackPieces = board.blackPawns | board.blackKnights | board.blackBishops | board.blackRooks | board.blackQueens | board.blackKing;
      board.allPieces = board.whitePieces | board.blackPieces;
      const inCheck = isKingInCheck(board);
      board.mailbox[from] = piece;
      board.mailbox[to] = capturedPiece;
      switch (piece) {
        case types_1.Piece.WHITE_PAWN:
          board.whitePawns = originalPieceBB;
          break;
        case types_1.Piece.WHITE_KNIGHT:
          board.whiteKnights = originalPieceBB;
          break;
        case types_1.Piece.WHITE_BISHOP:
          board.whiteBishops = originalPieceBB;
          break;
        case types_1.Piece.WHITE_ROOK:
          board.whiteRooks = originalPieceBB;
          break;
        case types_1.Piece.WHITE_QUEEN:
          board.whiteQueens = originalPieceBB;
          break;
        case types_1.Piece.WHITE_KING:
          board.whiteKing = originalPieceBB;
          break;
        case types_1.Piece.BLACK_PAWN:
          board.blackPawns = originalPieceBB;
          break;
        case types_1.Piece.BLACK_KNIGHT:
          board.blackKnights = originalPieceBB;
          break;
        case types_1.Piece.BLACK_BISHOP:
          board.blackBishops = originalPieceBB;
          break;
        case types_1.Piece.BLACK_ROOK:
          board.blackRooks = originalPieceBB;
          break;
        case types_1.Piece.BLACK_QUEEN:
          board.blackQueens = originalPieceBB;
          break;
        case types_1.Piece.BLACK_KING:
          board.blackKing = originalPieceBB;
          break;
      }
      if (originalCapturedBB !== null) {
        switch (capturedPiece) {
          case types_1.Piece.WHITE_PAWN:
            board.whitePawns = originalCapturedBB;
            break;
          case types_1.Piece.WHITE_KNIGHT:
            board.whiteKnights = originalCapturedBB;
            break;
          case types_1.Piece.WHITE_BISHOP:
            board.whiteBishops = originalCapturedBB;
            break;
          case types_1.Piece.WHITE_ROOK:
            board.whiteRooks = originalCapturedBB;
            break;
          case types_1.Piece.WHITE_QUEEN:
            board.whiteQueens = originalCapturedBB;
            break;
          case types_1.Piece.BLACK_PAWN:
            board.blackPawns = originalCapturedBB;
            break;
          case types_1.Piece.BLACK_KNIGHT:
            board.blackKnights = originalCapturedBB;
            break;
          case types_1.Piece.BLACK_BISHOP:
            board.blackBishops = originalCapturedBB;
            break;
          case types_1.Piece.BLACK_ROOK:
            board.blackRooks = originalCapturedBB;
            break;
          case types_1.Piece.BLACK_QUEEN:
            board.blackQueens = originalCapturedBB;
            break;
        }
      }
      board.whitePieces = originalWhitePieces;
      board.blackPieces = originalBlackPieces;
      board.allPieces = originalAllPieces;
      return inCheck;
    }
  }
});

// node_modules/js-chess-engine/dist/core/zobrist.js
var require_zobrist = __commonJS({
  "node_modules/js-chess-engine/dist/core/zobrist.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.initZobrist = initZobrist;
    exports.computeZobristHash = computeZobristHash;
    exports.updateHashMove = updateHashMove;
    exports.updateHashCapture = updateHashCapture;
    exports.toggleSide = toggleSide;
    exports.updateHashCastling = updateHashCastling;
    exports.updateHashEnPassant = updateHashEnPassant;
    exports.addPieceToHash = addPieceToHash;
    exports.removePieceFromHash = removePieceFromHash;
    var types_1 = require_types();
    var constants_1 = require_constants();
    var pieceKeys = [];
    var sideKey = 0n;
    var castlingKeys = [];
    var enPassantKeys = [];
    function initZobrist() {
      let seed = 12345n;
      const rand64 = () => {
        seed ^= seed << 13n;
        seed ^= seed >> 7n;
        seed ^= seed << 17n;
        return seed;
      };
      pieceKeys = [];
      for (let piece = 0; piece <= 12; piece++) {
        pieceKeys[piece] = [];
        for (let square = 0; square < constants_1.TOTAL_SQUARES; square++) {
          pieceKeys[piece][square] = rand64();
        }
      }
      sideKey = rand64();
      castlingKeys = [
        rand64(),
        // white short
        rand64(),
        // white long
        rand64(),
        // black short
        rand64()
        // black long
      ];
      enPassantKeys = [];
      for (let file = 0; file < 8; file++) {
        enPassantKeys[file] = rand64();
      }
    }
    function computeZobristHash(board) {
      let hash = 0n;
      for (let square = 0; square < constants_1.TOTAL_SQUARES; square++) {
        const piece = board.mailbox[square];
        if (piece !== types_1.Piece.EMPTY) {
          hash ^= pieceKeys[piece][square];
        }
      }
      if (board.turn === types_1.InternalColor.WHITE) {
        hash ^= sideKey;
      }
      if (board.castlingRights.whiteShort) {
        hash ^= castlingKeys[0];
      }
      if (board.castlingRights.whiteLong) {
        hash ^= castlingKeys[1];
      }
      if (board.castlingRights.blackShort) {
        hash ^= castlingKeys[2];
      }
      if (board.castlingRights.blackLong) {
        hash ^= castlingKeys[3];
      }
      if (board.enPassantSquare !== null) {
        const file = board.enPassantSquare % 8;
        hash ^= enPassantKeys[file];
      }
      return hash;
    }
    function updateHashMove(hash, piece, from, to) {
      hash ^= pieceKeys[piece][from];
      hash ^= pieceKeys[piece][to];
      return hash;
    }
    function updateHashCapture(hash, capturedPiece, square) {
      hash ^= pieceKeys[capturedPiece][square];
      return hash;
    }
    function toggleSide(hash) {
      return hash ^ sideKey;
    }
    function updateHashCastling(hash, whiteShortOld, whiteShortNew, whiteLongOld, whiteLongNew, blackShortOld, blackShortNew, blackLongOld, blackLongNew) {
      if (whiteShortOld)
        hash ^= castlingKeys[0];
      if (whiteLongOld)
        hash ^= castlingKeys[1];
      if (blackShortOld)
        hash ^= castlingKeys[2];
      if (blackLongOld)
        hash ^= castlingKeys[3];
      if (whiteShortNew)
        hash ^= castlingKeys[0];
      if (whiteLongNew)
        hash ^= castlingKeys[1];
      if (blackShortNew)
        hash ^= castlingKeys[2];
      if (blackLongNew)
        hash ^= castlingKeys[3];
      return hash;
    }
    function updateHashEnPassant(hash, oldSquare, newSquare) {
      if (oldSquare !== null) {
        const oldFile = oldSquare % 8;
        hash ^= enPassantKeys[oldFile];
      }
      if (newSquare !== null) {
        const newFile = newSquare % 8;
        hash ^= enPassantKeys[newFile];
      }
      return hash;
    }
    function addPieceToHash(hash, piece, square) {
      return hash ^ pieceKeys[piece][square];
    }
    function removePieceFromHash(hash, piece, square) {
      return hash ^ pieceKeys[piece][square];
    }
    initZobrist();
  }
});

// node_modules/js-chess-engine/dist/core/MoveGenerator.js
var require_MoveGenerator = __commonJS({
  "node_modules/js-chess-engine/dist/core/MoveGenerator.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.generateLegalMoves = generateLegalMoves;
    exports.generatePseudoLegalMoves = generatePseudoLegalMoves;
    exports.getMovesForPiece = getMovesForPiece;
    exports.isMoveLegal = isMoveLegal;
    exports.applyMoveComplete = applyMoveComplete;
    var types_1 = require_types();
    var Position_1 = require_Position();
    var AttackDetector_1 = require_AttackDetector();
    var conversion_1 = require_conversion();
    var Board_1 = require_Board();
    var constants_1 = require_constants();
    var zobrist_1 = require_zobrist();
    function generateLegalMoves(board) {
      const pseudoLegalMoves = generatePseudoLegalMoves(board);
      const currentColor = board.turn;
      const ourKingBitboard = currentColor === types_1.InternalColor.WHITE ? board.whiteKing : board.blackKing;
      if (ourKingBitboard === 0n) {
        return pseudoLegalMoves;
      }
      return pseudoLegalMoves.filter((move) => {
        if (move.flags & types_1.MoveFlag.CASTLING) {
          return true;
        }
        const testBoard = (0, Board_1.copyBoard)(board);
        const originalTurn = testBoard.turn;
        makeMove(testBoard, move);
        const kingBitboardAfter = originalTurn === types_1.InternalColor.WHITE ? testBoard.whiteKing : testBoard.blackKing;
        if (kingBitboardAfter === 0n) {
          return true;
        }
        const kingSquare = (0, conversion_1.getLowestSetBit)(kingBitboardAfter);
        const opponentColor = originalTurn === types_1.InternalColor.WHITE ? types_1.InternalColor.BLACK : types_1.InternalColor.WHITE;
        return !(0, AttackDetector_1.isSquareAttacked)(testBoard, kingSquare, opponentColor);
      });
    }
    function makeMove(board, move) {
      if (move.flags & types_1.MoveFlag.CASTLING) {
        (0, Board_1.removePiece)(board, move.from);
        (0, Board_1.setPiece)(board, move.to, move.piece);
        const color = board.turn;
        if (color === types_1.InternalColor.WHITE) {
          if (move.to === constants_1.CASTLING.WHITE_SHORT.kingTo) {
            (0, Board_1.removePiece)(board, constants_1.CASTLING.WHITE_SHORT.rookFrom);
            (0, Board_1.setPiece)(board, constants_1.CASTLING.WHITE_SHORT.rookTo, types_1.Piece.WHITE_ROOK);
          } else {
            (0, Board_1.removePiece)(board, constants_1.CASTLING.WHITE_LONG.rookFrom);
            (0, Board_1.setPiece)(board, constants_1.CASTLING.WHITE_LONG.rookTo, types_1.Piece.WHITE_ROOK);
          }
        } else {
          if (move.to === constants_1.CASTLING.BLACK_SHORT.kingTo) {
            (0, Board_1.removePiece)(board, constants_1.CASTLING.BLACK_SHORT.rookFrom);
            (0, Board_1.setPiece)(board, constants_1.CASTLING.BLACK_SHORT.rookTo, types_1.Piece.BLACK_ROOK);
          } else {
            (0, Board_1.removePiece)(board, constants_1.CASTLING.BLACK_LONG.rookFrom);
            (0, Board_1.setPiece)(board, constants_1.CASTLING.BLACK_LONG.rookTo, types_1.Piece.BLACK_ROOK);
          }
        }
      } else if (move.flags & types_1.MoveFlag.EN_PASSANT) {
        (0, Board_1.removePiece)(board, move.from);
        (0, Board_1.setPiece)(board, move.to, move.piece);
        const capturedPawnSquare = board.turn === types_1.InternalColor.WHITE ? move.to - 8 : move.to + 8;
        (0, Board_1.removePiece)(board, capturedPawnSquare);
      } else if (move.flags & types_1.MoveFlag.PROMOTION) {
        (0, Board_1.removePiece)(board, move.from);
        if (move.capturedPiece !== types_1.Piece.EMPTY) {
          (0, Board_1.removePiece)(board, move.to);
        }
        (0, Board_1.setPiece)(board, move.to, move.promotionPiece);
      } else {
        (0, Board_1.removePiece)(board, move.from);
        if (move.capturedPiece !== types_1.Piece.EMPTY) {
          (0, Board_1.removePiece)(board, move.to);
        }
        (0, Board_1.setPiece)(board, move.to, move.piece);
      }
      if (move.flags & types_1.MoveFlag.PAWN_DOUBLE_PUSH) {
        const epSquare = board.turn === types_1.InternalColor.WHITE ? move.from + 8 : move.from - 8;
        board.enPassantSquare = epSquare;
      } else {
        board.enPassantSquare = null;
      }
      board.turn = board.turn === types_1.InternalColor.WHITE ? types_1.InternalColor.BLACK : types_1.InternalColor.WHITE;
    }
    function generatePseudoLegalMoves(board) {
      const moves = [];
      const color = board.turn;
      const friendlyPieces = color === types_1.InternalColor.WHITE ? board.whitePieces : board.blackPieces;
      const enemyPieces = color === types_1.InternalColor.WHITE ? board.blackPieces : board.whitePieces;
      generatePawnMoves(board, moves, color, friendlyPieces, enemyPieces);
      generateKnightMoves(board, moves, color, friendlyPieces);
      generateBishopMoves(board, moves, color, friendlyPieces);
      generateRookMoves(board, moves, color, friendlyPieces);
      generateQueenMoves(board, moves, color, friendlyPieces);
      generateKingMoves(board, moves, color, friendlyPieces);
      generateCastlingMoves(board, moves, color);
      return moves;
    }
    function generatePawnMoves(board, moves, color, _friendlyPieces, enemyPieces) {
      const pawns = color === types_1.InternalColor.WHITE ? board.whitePawns : board.blackPawns;
      const pawnPiece = color === types_1.InternalColor.WHITE ? types_1.Piece.WHITE_PAWN : types_1.Piece.BLACK_PAWN;
      const promotionRank = color === types_1.InternalColor.WHITE ? 7 : 0;
      const empty = ~board.allPieces;
      if (color === types_1.InternalColor.WHITE) {
        let singlePushBB = (0, Position_1.shiftNorth)(pawns) & empty;
        while (singlePushBB !== 0n) {
          const to = (0, conversion_1.getLowestSetBit)(singlePushBB);
          singlePushBB &= singlePushBB - 1n;
          const from = to - 8;
          const toRank = (0, conversion_1.getRankIndex)(to);
          if (toRank === promotionRank) {
            moves.push(createMove(from, to, pawnPiece, types_1.Piece.EMPTY, types_1.MoveFlag.PROMOTION, types_1.Piece.WHITE_QUEEN));
            moves.push(createMove(from, to, pawnPiece, types_1.Piece.EMPTY, types_1.MoveFlag.PROMOTION, types_1.Piece.WHITE_ROOK));
            moves.push(createMove(from, to, pawnPiece, types_1.Piece.EMPTY, types_1.MoveFlag.PROMOTION, types_1.Piece.WHITE_BISHOP));
            moves.push(createMove(from, to, pawnPiece, types_1.Piece.EMPTY, types_1.MoveFlag.PROMOTION, types_1.Piece.WHITE_KNIGHT));
          } else {
            moves.push(createMove(from, to, pawnPiece, types_1.Piece.EMPTY, types_1.MoveFlag.NONE));
          }
        }
        const doublePushSource = pawns & 0x000000000000ff00n;
        let doublePushBB = (0, Position_1.shiftNorth)((0, Position_1.shiftNorth)(doublePushSource) & empty) & empty;
        while (doublePushBB !== 0n) {
          const to = (0, conversion_1.getLowestSetBit)(doublePushBB);
          doublePushBB &= doublePushBB - 1n;
          const from = to - 16;
          moves.push(createMove(from, to, pawnPiece, types_1.Piece.EMPTY, types_1.MoveFlag.PAWN_DOUBLE_PUSH));
        }
        let capturesNEBB = (0, Position_1.shiftNorthEast)(pawns) & enemyPieces;
        while (capturesNEBB !== 0n) {
          const to = (0, conversion_1.getLowestSetBit)(capturesNEBB);
          capturesNEBB &= capturesNEBB - 1n;
          const from = to - 9;
          const capturedPiece = (0, Board_1.getPiece)(board, to);
          const toRank = (0, conversion_1.getRankIndex)(to);
          if (toRank === promotionRank) {
            moves.push(createMove(from, to, pawnPiece, capturedPiece, types_1.MoveFlag.PROMOTION | types_1.MoveFlag.CAPTURE, types_1.Piece.WHITE_QUEEN));
            moves.push(createMove(from, to, pawnPiece, capturedPiece, types_1.MoveFlag.PROMOTION | types_1.MoveFlag.CAPTURE, types_1.Piece.WHITE_ROOK));
            moves.push(createMove(from, to, pawnPiece, capturedPiece, types_1.MoveFlag.PROMOTION | types_1.MoveFlag.CAPTURE, types_1.Piece.WHITE_BISHOP));
            moves.push(createMove(from, to, pawnPiece, capturedPiece, types_1.MoveFlag.PROMOTION | types_1.MoveFlag.CAPTURE, types_1.Piece.WHITE_KNIGHT));
          } else {
            moves.push(createMove(from, to, pawnPiece, capturedPiece, types_1.MoveFlag.CAPTURE));
          }
        }
        let capturesNWBB = (0, Position_1.shiftNorthWest)(pawns) & enemyPieces;
        while (capturesNWBB !== 0n) {
          const to = (0, conversion_1.getLowestSetBit)(capturesNWBB);
          capturesNWBB &= capturesNWBB - 1n;
          const from = to - 7;
          const capturedPiece = (0, Board_1.getPiece)(board, to);
          const toRank = (0, conversion_1.getRankIndex)(to);
          if (toRank === promotionRank) {
            moves.push(createMove(from, to, pawnPiece, capturedPiece, types_1.MoveFlag.PROMOTION | types_1.MoveFlag.CAPTURE, types_1.Piece.WHITE_QUEEN));
            moves.push(createMove(from, to, pawnPiece, capturedPiece, types_1.MoveFlag.PROMOTION | types_1.MoveFlag.CAPTURE, types_1.Piece.WHITE_ROOK));
            moves.push(createMove(from, to, pawnPiece, capturedPiece, types_1.MoveFlag.PROMOTION | types_1.MoveFlag.CAPTURE, types_1.Piece.WHITE_BISHOP));
            moves.push(createMove(from, to, pawnPiece, capturedPiece, types_1.MoveFlag.PROMOTION | types_1.MoveFlag.CAPTURE, types_1.Piece.WHITE_KNIGHT));
          } else {
            moves.push(createMove(from, to, pawnPiece, capturedPiece, types_1.MoveFlag.CAPTURE));
          }
        }
        if (board.enPassantSquare !== null) {
          const epSquare = board.enPassantSquare;
          const epTarget = 1n << BigInt(epSquare);
          const canCaptureEP = ((0, Position_1.shiftSouthWest)(epTarget) | (0, Position_1.shiftSouthEast)(epTarget)) & pawns;
          let epBB = canCaptureEP;
          while (epBB !== 0n) {
            const from = (0, conversion_1.getLowestSetBit)(epBB);
            epBB &= epBB - 1n;
            const capturedPiece = types_1.Piece.BLACK_PAWN;
            moves.push(createMove(from, epSquare, pawnPiece, capturedPiece, types_1.MoveFlag.EN_PASSANT | types_1.MoveFlag.CAPTURE));
          }
        }
      } else {
        let singlePushBB = (0, Position_1.shiftSouth)(pawns) & empty;
        while (singlePushBB !== 0n) {
          const to = (0, conversion_1.getLowestSetBit)(singlePushBB);
          singlePushBB &= singlePushBB - 1n;
          const from = to + 8;
          const toRank = (0, conversion_1.getRankIndex)(to);
          if (toRank === promotionRank) {
            moves.push(createMove(from, to, pawnPiece, types_1.Piece.EMPTY, types_1.MoveFlag.PROMOTION, types_1.Piece.BLACK_QUEEN));
            moves.push(createMove(from, to, pawnPiece, types_1.Piece.EMPTY, types_1.MoveFlag.PROMOTION, types_1.Piece.BLACK_ROOK));
            moves.push(createMove(from, to, pawnPiece, types_1.Piece.EMPTY, types_1.MoveFlag.PROMOTION, types_1.Piece.BLACK_BISHOP));
            moves.push(createMove(from, to, pawnPiece, types_1.Piece.EMPTY, types_1.MoveFlag.PROMOTION, types_1.Piece.BLACK_KNIGHT));
          } else {
            moves.push(createMove(from, to, pawnPiece, types_1.Piece.EMPTY, types_1.MoveFlag.NONE));
          }
        }
        const doublePushSource = pawns & 0x00ff000000000000n;
        let doublePushBB = (0, Position_1.shiftSouth)((0, Position_1.shiftSouth)(doublePushSource) & empty) & empty;
        while (doublePushBB !== 0n) {
          const to = (0, conversion_1.getLowestSetBit)(doublePushBB);
          doublePushBB &= doublePushBB - 1n;
          const from = to + 16;
          moves.push(createMove(from, to, pawnPiece, types_1.Piece.EMPTY, types_1.MoveFlag.PAWN_DOUBLE_PUSH));
        }
        let capturesSEBB = (0, Position_1.shiftSouthEast)(pawns) & enemyPieces;
        while (capturesSEBB !== 0n) {
          const to = (0, conversion_1.getLowestSetBit)(capturesSEBB);
          capturesSEBB &= capturesSEBB - 1n;
          const from = to + 7;
          const capturedPiece = (0, Board_1.getPiece)(board, to);
          const toRank = (0, conversion_1.getRankIndex)(to);
          if (toRank === promotionRank) {
            moves.push(createMove(from, to, pawnPiece, capturedPiece, types_1.MoveFlag.PROMOTION | types_1.MoveFlag.CAPTURE, types_1.Piece.BLACK_QUEEN));
            moves.push(createMove(from, to, pawnPiece, capturedPiece, types_1.MoveFlag.PROMOTION | types_1.MoveFlag.CAPTURE, types_1.Piece.BLACK_ROOK));
            moves.push(createMove(from, to, pawnPiece, capturedPiece, types_1.MoveFlag.PROMOTION | types_1.MoveFlag.CAPTURE, types_1.Piece.BLACK_BISHOP));
            moves.push(createMove(from, to, pawnPiece, capturedPiece, types_1.MoveFlag.PROMOTION | types_1.MoveFlag.CAPTURE, types_1.Piece.BLACK_KNIGHT));
          } else {
            moves.push(createMove(from, to, pawnPiece, capturedPiece, types_1.MoveFlag.CAPTURE));
          }
        }
        let capturesSWBB = (0, Position_1.shiftSouthWest)(pawns) & enemyPieces;
        while (capturesSWBB !== 0n) {
          const to = (0, conversion_1.getLowestSetBit)(capturesSWBB);
          capturesSWBB &= capturesSWBB - 1n;
          const from = to + 9;
          const capturedPiece = (0, Board_1.getPiece)(board, to);
          const toRank = (0, conversion_1.getRankIndex)(to);
          if (toRank === promotionRank) {
            moves.push(createMove(from, to, pawnPiece, capturedPiece, types_1.MoveFlag.PROMOTION | types_1.MoveFlag.CAPTURE, types_1.Piece.BLACK_QUEEN));
            moves.push(createMove(from, to, pawnPiece, capturedPiece, types_1.MoveFlag.PROMOTION | types_1.MoveFlag.CAPTURE, types_1.Piece.BLACK_ROOK));
            moves.push(createMove(from, to, pawnPiece, capturedPiece, types_1.MoveFlag.PROMOTION | types_1.MoveFlag.CAPTURE, types_1.Piece.BLACK_BISHOP));
            moves.push(createMove(from, to, pawnPiece, capturedPiece, types_1.MoveFlag.PROMOTION | types_1.MoveFlag.CAPTURE, types_1.Piece.BLACK_KNIGHT));
          } else {
            moves.push(createMove(from, to, pawnPiece, capturedPiece, types_1.MoveFlag.CAPTURE));
          }
        }
        if (board.enPassantSquare !== null) {
          const epSquare = board.enPassantSquare;
          const epTarget = 1n << BigInt(epSquare);
          const canCaptureEP = ((0, Position_1.shiftNorthWest)(epTarget) | (0, Position_1.shiftNorthEast)(epTarget)) & pawns;
          let epBB = canCaptureEP;
          while (epBB !== 0n) {
            const from = (0, conversion_1.getLowestSetBit)(epBB);
            epBB &= epBB - 1n;
            const capturedPiece = types_1.Piece.WHITE_PAWN;
            moves.push(createMove(from, epSquare, pawnPiece, capturedPiece, types_1.MoveFlag.EN_PASSANT | types_1.MoveFlag.CAPTURE));
          }
        }
      }
    }
    function generateKnightMoves(board, moves, color, friendlyPieces) {
      const knights = color === types_1.InternalColor.WHITE ? board.whiteKnights : board.blackKnights;
      const knightPiece = color === types_1.InternalColor.WHITE ? types_1.Piece.WHITE_KNIGHT : types_1.Piece.BLACK_KNIGHT;
      let knightsBB = knights;
      while (knightsBB !== 0n) {
        const from = (0, conversion_1.getLowestSetBit)(knightsBB);
        const attacks = (0, Position_1.getKnightAttacks)(from) & ~friendlyPieces;
        let attacksBB = attacks;
        while (attacksBB !== 0n) {
          const to = (0, conversion_1.getLowestSetBit)(attacksBB);
          attacksBB &= attacksBB - 1n;
          const capturedPiece = (0, Board_1.getPiece)(board, to);
          const flags = capturedPiece !== types_1.Piece.EMPTY ? types_1.MoveFlag.CAPTURE : types_1.MoveFlag.NONE;
          moves.push(createMove(from, to, knightPiece, capturedPiece, flags));
        }
        knightsBB &= knightsBB - 1n;
      }
    }
    function generateBishopMoves(board, moves, color, friendlyPieces) {
      const bishops = color === types_1.InternalColor.WHITE ? board.whiteBishops : board.blackBishops;
      const bishopPiece = color === types_1.InternalColor.WHITE ? types_1.Piece.WHITE_BISHOP : types_1.Piece.BLACK_BISHOP;
      let bishopsBB = bishops;
      while (bishopsBB !== 0n) {
        const from = (0, conversion_1.getLowestSetBit)(bishopsBB);
        const attacks = (0, Position_1.getBishopAttacks)(from, board.allPieces) & ~friendlyPieces;
        let attacksBB = attacks;
        while (attacksBB !== 0n) {
          const to = (0, conversion_1.getLowestSetBit)(attacksBB);
          attacksBB &= attacksBB - 1n;
          const capturedPiece = (0, Board_1.getPiece)(board, to);
          const flags = capturedPiece !== types_1.Piece.EMPTY ? types_1.MoveFlag.CAPTURE : types_1.MoveFlag.NONE;
          moves.push(createMove(from, to, bishopPiece, capturedPiece, flags));
        }
        bishopsBB &= bishopsBB - 1n;
      }
    }
    function generateRookMoves(board, moves, color, friendlyPieces) {
      const rooks = color === types_1.InternalColor.WHITE ? board.whiteRooks : board.blackRooks;
      const rookPiece = color === types_1.InternalColor.WHITE ? types_1.Piece.WHITE_ROOK : types_1.Piece.BLACK_ROOK;
      let rooksBB = rooks;
      while (rooksBB !== 0n) {
        const from = (0, conversion_1.getLowestSetBit)(rooksBB);
        const attacks = (0, Position_1.getRookAttacks)(from, board.allPieces) & ~friendlyPieces;
        let attacksBB = attacks;
        while (attacksBB !== 0n) {
          const to = (0, conversion_1.getLowestSetBit)(attacksBB);
          attacksBB &= attacksBB - 1n;
          const capturedPiece = (0, Board_1.getPiece)(board, to);
          const flags = capturedPiece !== types_1.Piece.EMPTY ? types_1.MoveFlag.CAPTURE : types_1.MoveFlag.NONE;
          moves.push(createMove(from, to, rookPiece, capturedPiece, flags));
        }
        rooksBB &= rooksBB - 1n;
      }
    }
    function generateQueenMoves(board, moves, color, friendlyPieces) {
      const queens = color === types_1.InternalColor.WHITE ? board.whiteQueens : board.blackQueens;
      const queenPiece = color === types_1.InternalColor.WHITE ? types_1.Piece.WHITE_QUEEN : types_1.Piece.BLACK_QUEEN;
      let queensBB = queens;
      while (queensBB !== 0n) {
        const from = (0, conversion_1.getLowestSetBit)(queensBB);
        const attacks = (0, Position_1.getQueenAttacks)(from, board.allPieces) & ~friendlyPieces;
        let attacksBB = attacks;
        while (attacksBB !== 0n) {
          const to = (0, conversion_1.getLowestSetBit)(attacksBB);
          attacksBB &= attacksBB - 1n;
          const capturedPiece = (0, Board_1.getPiece)(board, to);
          const flags = capturedPiece !== types_1.Piece.EMPTY ? types_1.MoveFlag.CAPTURE : types_1.MoveFlag.NONE;
          moves.push(createMove(from, to, queenPiece, capturedPiece, flags));
        }
        queensBB &= queensBB - 1n;
      }
    }
    function generateKingMoves(board, moves, color, friendlyPieces) {
      const king = color === types_1.InternalColor.WHITE ? board.whiteKing : board.blackKing;
      const kingPiece = color === types_1.InternalColor.WHITE ? types_1.Piece.WHITE_KING : types_1.Piece.BLACK_KING;
      if (king === 0n)
        return;
      const from = (0, conversion_1.getLowestSetBit)(king);
      const attacks = (0, Position_1.getKingAttacks)(from) & ~friendlyPieces;
      let attacksBB = attacks;
      while (attacksBB !== 0n) {
        const to = (0, conversion_1.getLowestSetBit)(attacksBB);
        attacksBB &= attacksBB - 1n;
        const capturedPiece = (0, Board_1.getPiece)(board, to);
        const flags = capturedPiece !== types_1.Piece.EMPTY ? types_1.MoveFlag.CAPTURE : types_1.MoveFlag.NONE;
        moves.push(createMove(from, to, kingPiece, capturedPiece, flags));
      }
    }
    function generateCastlingMoves(board, moves, color) {
      const opponentColor = color === types_1.InternalColor.WHITE ? types_1.InternalColor.BLACK : types_1.InternalColor.WHITE;
      if (color === types_1.InternalColor.WHITE) {
        if (board.castlingRights.whiteShort && (0, Board_1.getPiece)(board, constants_1.CASTLING.WHITE_SHORT.kingFrom) === types_1.Piece.WHITE_KING && (0, Board_1.getPiece)(board, constants_1.CASTLING.WHITE_SHORT.rookFrom) === types_1.Piece.WHITE_ROOK && (0, Board_1.isSquareEmpty)(board, 5) && // F1
        (0, Board_1.isSquareEmpty)(board, 6) && // G1
        !(0, AttackDetector_1.isSquareAttacked)(board, 4, opponentColor) && // E1 not in check
        !(0, AttackDetector_1.isSquareAttacked)(board, 5, opponentColor) && // F1 not attacked
        !(0, AttackDetector_1.isSquareAttacked)(board, 6, opponentColor)) {
          moves.push(createMove(constants_1.CASTLING.WHITE_SHORT.kingFrom, constants_1.CASTLING.WHITE_SHORT.kingTo, types_1.Piece.WHITE_KING, types_1.Piece.EMPTY, types_1.MoveFlag.CASTLING));
        }
        if (board.castlingRights.whiteLong && (0, Board_1.getPiece)(board, constants_1.CASTLING.WHITE_LONG.kingFrom) === types_1.Piece.WHITE_KING && (0, Board_1.getPiece)(board, constants_1.CASTLING.WHITE_LONG.rookFrom) === types_1.Piece.WHITE_ROOK && (0, Board_1.isSquareEmpty)(board, 1) && // B1
        (0, Board_1.isSquareEmpty)(board, 2) && // C1
        (0, Board_1.isSquareEmpty)(board, 3) && // D1
        !(0, AttackDetector_1.isSquareAttacked)(board, 4, opponentColor) && // E1 not in check
        !(0, AttackDetector_1.isSquareAttacked)(board, 3, opponentColor) && // D1 not attacked
        !(0, AttackDetector_1.isSquareAttacked)(board, 2, opponentColor)) {
          moves.push(createMove(constants_1.CASTLING.WHITE_LONG.kingFrom, constants_1.CASTLING.WHITE_LONG.kingTo, types_1.Piece.WHITE_KING, types_1.Piece.EMPTY, types_1.MoveFlag.CASTLING));
        }
      } else {
        if (board.castlingRights.blackShort && (0, Board_1.getPiece)(board, constants_1.CASTLING.BLACK_SHORT.kingFrom) === types_1.Piece.BLACK_KING && (0, Board_1.getPiece)(board, constants_1.CASTLING.BLACK_SHORT.rookFrom) === types_1.Piece.BLACK_ROOK && (0, Board_1.isSquareEmpty)(board, 61) && // F8
        (0, Board_1.isSquareEmpty)(board, 62) && // G8
        !(0, AttackDetector_1.isSquareAttacked)(board, 60, opponentColor) && // E8 not in check
        !(0, AttackDetector_1.isSquareAttacked)(board, 61, opponentColor) && // F8 not attacked
        !(0, AttackDetector_1.isSquareAttacked)(board, 62, opponentColor)) {
          moves.push(createMove(constants_1.CASTLING.BLACK_SHORT.kingFrom, constants_1.CASTLING.BLACK_SHORT.kingTo, types_1.Piece.BLACK_KING, types_1.Piece.EMPTY, types_1.MoveFlag.CASTLING));
        }
        if (board.castlingRights.blackLong && (0, Board_1.getPiece)(board, constants_1.CASTLING.BLACK_LONG.kingFrom) === types_1.Piece.BLACK_KING && (0, Board_1.getPiece)(board, constants_1.CASTLING.BLACK_LONG.rookFrom) === types_1.Piece.BLACK_ROOK && (0, Board_1.isSquareEmpty)(board, 57) && // B8
        (0, Board_1.isSquareEmpty)(board, 58) && // C8
        (0, Board_1.isSquareEmpty)(board, 59) && // D8
        !(0, AttackDetector_1.isSquareAttacked)(board, 60, opponentColor) && // E8 not in check
        !(0, AttackDetector_1.isSquareAttacked)(board, 59, opponentColor) && // D8 not attacked
        !(0, AttackDetector_1.isSquareAttacked)(board, 58, opponentColor)) {
          moves.push(createMove(constants_1.CASTLING.BLACK_LONG.kingFrom, constants_1.CASTLING.BLACK_LONG.kingTo, types_1.Piece.BLACK_KING, types_1.Piece.EMPTY, types_1.MoveFlag.CASTLING));
        }
      }
    }
    function createMove(from, to, piece, capturedPiece, flags, promotionPiece) {
      return {
        from,
        to,
        piece,
        capturedPiece,
        flags,
        promotionPiece
      };
    }
    function getMovesForPiece(board, square) {
      const allMoves = generateLegalMoves(board);
      return allMoves.filter((move) => move.from === square);
    }
    function isMoveLegal(board, from, to) {
      const legalMoves = generateLegalMoves(board);
      return legalMoves.some((move) => move.from === from && move.to === to);
    }
    function applyMoveComplete(board, move) {
      const { from, to, piece, capturedPiece, flags, promotionPiece } = move;
      const oldEnPassant = board.enPassantSquare;
      const oldCastling = { ...board.castlingRights };
      board.enPassantSquare = null;
      if (capturedPiece !== types_1.Piece.EMPTY) {
        (0, Board_1.removePiece)(board, to);
        board.zobristHash = (0, zobrist_1.updateHashCapture)(board.zobristHash, capturedPiece, to);
        board.halfMoveClock = 0;
      } else {
        board.halfMoveClock++;
      }
      if (flags & types_1.MoveFlag.EN_PASSANT) {
        const captureSquare = board.turn === types_1.InternalColor.WHITE ? to - 8 : to + 8;
        const capturedPawn = board.turn === types_1.InternalColor.WHITE ? types_1.Piece.BLACK_PAWN : types_1.Piece.WHITE_PAWN;
        (0, Board_1.removePiece)(board, captureSquare);
        board.zobristHash = (0, zobrist_1.updateHashCapture)(board.zobristHash, capturedPawn, captureSquare);
        board.halfMoveClock = 0;
      }
      if (flags & types_1.MoveFlag.CASTLING) {
        if (to === constants_1.CASTLING.WHITE_SHORT.kingTo) {
          (0, Board_1.removePiece)(board, constants_1.CASTLING.WHITE_SHORT.rookFrom);
          (0, Board_1.setPiece)(board, constants_1.CASTLING.WHITE_SHORT.rookTo, types_1.Piece.WHITE_ROOK);
          board.zobristHash = (0, zobrist_1.updateHashMove)(board.zobristHash, types_1.Piece.WHITE_ROOK, constants_1.CASTLING.WHITE_SHORT.rookFrom, constants_1.CASTLING.WHITE_SHORT.rookTo);
        } else if (to === constants_1.CASTLING.WHITE_LONG.kingTo) {
          (0, Board_1.removePiece)(board, constants_1.CASTLING.WHITE_LONG.rookFrom);
          (0, Board_1.setPiece)(board, constants_1.CASTLING.WHITE_LONG.rookTo, types_1.Piece.WHITE_ROOK);
          board.zobristHash = (0, zobrist_1.updateHashMove)(board.zobristHash, types_1.Piece.WHITE_ROOK, constants_1.CASTLING.WHITE_LONG.rookFrom, constants_1.CASTLING.WHITE_LONG.rookTo);
        } else if (to === constants_1.CASTLING.BLACK_SHORT.kingTo) {
          (0, Board_1.removePiece)(board, constants_1.CASTLING.BLACK_SHORT.rookFrom);
          (0, Board_1.setPiece)(board, constants_1.CASTLING.BLACK_SHORT.rookTo, types_1.Piece.BLACK_ROOK);
          board.zobristHash = (0, zobrist_1.updateHashMove)(board.zobristHash, types_1.Piece.BLACK_ROOK, constants_1.CASTLING.BLACK_SHORT.rookFrom, constants_1.CASTLING.BLACK_SHORT.rookTo);
        } else if (to === constants_1.CASTLING.BLACK_LONG.kingTo) {
          (0, Board_1.removePiece)(board, constants_1.CASTLING.BLACK_LONG.rookFrom);
          (0, Board_1.setPiece)(board, constants_1.CASTLING.BLACK_LONG.rookTo, types_1.Piece.BLACK_ROOK);
          board.zobristHash = (0, zobrist_1.updateHashMove)(board.zobristHash, types_1.Piece.BLACK_ROOK, constants_1.CASTLING.BLACK_LONG.rookFrom, constants_1.CASTLING.BLACK_LONG.rookTo);
        }
      }
      (0, Board_1.removePiece)(board, from);
      board.zobristHash = (0, zobrist_1.updateHashMove)(board.zobristHash, piece, from, to);
      if (flags & types_1.MoveFlag.PROMOTION && promotionPiece) {
        board.zobristHash = (0, zobrist_1.removePieceFromHash)(board.zobristHash, piece, to);
        board.zobristHash = (0, zobrist_1.addPieceToHash)(board.zobristHash, promotionPiece, to);
        (0, Board_1.setPiece)(board, to, promotionPiece);
      } else {
        (0, Board_1.setPiece)(board, to, piece);
      }
      if (piece === types_1.Piece.WHITE_PAWN || piece === types_1.Piece.BLACK_PAWN) {
        board.halfMoveClock = 0;
      }
      if (flags & types_1.MoveFlag.PAWN_DOUBLE_PUSH) {
        const enPassantSquare = board.turn === types_1.InternalColor.WHITE ? from + 8 : from - 8;
        board.enPassantSquare = enPassantSquare;
      }
      updateCastlingRights(board, from, to, piece);
      board.zobristHash = (0, zobrist_1.updateHashEnPassant)(board.zobristHash, oldEnPassant, board.enPassantSquare);
      board.zobristHash = (0, zobrist_1.updateHashCastling)(board.zobristHash, oldCastling.whiteShort, board.castlingRights.whiteShort, oldCastling.whiteLong, board.castlingRights.whiteLong, oldCastling.blackShort, board.castlingRights.blackShort, oldCastling.blackLong, board.castlingRights.blackLong);
      board.turn = board.turn === types_1.InternalColor.WHITE ? types_1.InternalColor.BLACK : types_1.InternalColor.WHITE;
      board.zobristHash = (0, zobrist_1.toggleSide)(board.zobristHash);
      if (board.turn === types_1.InternalColor.WHITE) {
        board.fullMoveNumber++;
      }
      updateGameStatus(board);
      return move;
    }
    function updateCastlingRights(board, from, to, piece) {
      if (piece === types_1.Piece.WHITE_KING) {
        board.castlingRights.whiteShort = false;
        board.castlingRights.whiteLong = false;
      } else if (piece === types_1.Piece.BLACK_KING) {
        board.castlingRights.blackShort = false;
        board.castlingRights.blackLong = false;
      }
      if (piece === types_1.Piece.WHITE_ROOK) {
        if (from === constants_1.CASTLING.WHITE_SHORT.rookFrom) {
          board.castlingRights.whiteShort = false;
        } else if (from === constants_1.CASTLING.WHITE_LONG.rookFrom) {
          board.castlingRights.whiteLong = false;
        }
      } else if (piece === types_1.Piece.BLACK_ROOK) {
        if (from === constants_1.CASTLING.BLACK_SHORT.rookFrom) {
          board.castlingRights.blackShort = false;
        } else if (from === constants_1.CASTLING.BLACK_LONG.rookFrom) {
          board.castlingRights.blackLong = false;
        }
      }
      if (to === constants_1.CASTLING.WHITE_SHORT.rookFrom) {
        board.castlingRights.whiteShort = false;
      } else if (to === constants_1.CASTLING.WHITE_LONG.rookFrom) {
        board.castlingRights.whiteLong = false;
      } else if (to === constants_1.CASTLING.BLACK_SHORT.rookFrom) {
        board.castlingRights.blackShort = false;
      } else if (to === constants_1.CASTLING.BLACK_LONG.rookFrom) {
        board.castlingRights.blackLong = false;
      }
    }
    function updateGameStatus(board) {
      const currentColor = board.turn;
      const kingBitboard = currentColor === types_1.InternalColor.WHITE ? board.whiteKing : board.blackKing;
      if (kingBitboard === 0n) {
        board.isCheck = false;
        board.isCheckmate = false;
        board.isStalemate = false;
        return;
      }
      const kingSquare = (0, conversion_1.getLowestSetBit)(kingBitboard);
      const opponentColor = currentColor === types_1.InternalColor.WHITE ? types_1.InternalColor.BLACK : types_1.InternalColor.WHITE;
      const inCheck = (0, AttackDetector_1.isSquareAttacked)(board, kingSquare, opponentColor);
      board.isCheck = inCheck;
      board.isCheckmate = false;
      board.isStalemate = false;
    }
  }
});

// node_modules/js-chess-engine/dist/utils/fen.js
var require_fen = __commonJS({
  "node_modules/js-chess-engine/dist/utils/fen.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.parseFEN = parseFEN;
    exports.validateFEN = validateFEN;
    exports.toFEN = toFEN;
    exports.getStartingFEN = getStartingFEN;
    var types_1 = require_types();
    var Board_1 = require_Board();
    var AttackDetector_1 = require_AttackDetector();
    var zobrist_1 = require_zobrist();
    var conversion_1 = require_conversion();
    var FEN_CASTLING_RE = /^(-|[KQkq]{1,4})$/;
    var FEN_EN_PASSANT_RE = /^(-|[a-h][36])$/;
    function parseFEN(fen) {
      const parts = fen.trim().split(/\s+/);
      if (parts.length !== 6) {
        throw new Error(`Invalid FEN: expected 6 parts, got ${parts.length}`);
      }
      const [piecePlacement, activeColor, castling, enPassant, halfMove, fullMove] = parts;
      const board = (0, Board_1.createEmptyBoard)();
      const ranks = piecePlacement.split("/");
      if (ranks.length !== 8) {
        throw new Error(`Invalid FEN: expected 8 ranks, got ${ranks.length}`);
      }
      for (let rank = 0; rank < 8; rank++) {
        const rankStr = ranks[rank];
        let file = 0;
        for (const char of rankStr) {
          if (char >= "1" && char <= "8") {
            file += parseInt(char, 10);
          } else {
            const piece = fenCharToPiece(char);
            if (piece === null) {
              throw new Error(`Invalid FEN: unknown piece character '${char}'`);
            }
            const squareIndex = (7 - rank) * 8 + file;
            (0, Board_1.setPiece)(board, squareIndex, piece);
            file++;
          }
        }
        if (file !== 8) {
          throw new Error(`Invalid FEN: rank ${8 - rank} has ${file} files instead of 8`);
        }
      }
      let whiteKings = 0;
      let blackKings = 0;
      for (const p of board.mailbox) {
        if (p === types_1.Piece.WHITE_KING)
          whiteKings++;
        if (p === types_1.Piece.BLACK_KING)
          blackKings++;
      }
      if (whiteKings !== 1 || blackKings !== 1) {
        throw new Error(`Invalid FEN: expected exactly one white king and one black king`);
      }
      if (activeColor === "w") {
        board.turn = types_1.InternalColor.WHITE;
      } else if (activeColor === "b") {
        board.turn = types_1.InternalColor.BLACK;
      } else {
        throw new Error(`Invalid FEN: unknown active color '${activeColor}'`);
      }
      if (!FEN_CASTLING_RE.test(castling)) {
        throw new Error(`Invalid FEN: invalid castling rights '${castling}'`);
      }
      if (castling !== "-") {
        const unique = new Set(castling.split(""));
        if (unique.size !== castling.length) {
          throw new Error(`Invalid FEN: duplicate castling rights '${castling}'`);
        }
      }
      board.castlingRights.whiteShort = castling.includes("K");
      board.castlingRights.whiteLong = castling.includes("Q");
      board.castlingRights.blackShort = castling.includes("k");
      board.castlingRights.blackLong = castling.includes("q");
      if (!FEN_EN_PASSANT_RE.test(enPassant)) {
        throw new Error(`Invalid FEN: invalid en passant square '${enPassant}'`);
      }
      if (enPassant !== "-") {
        board.enPassantSquare = (0, conversion_1.squareToIndex)(enPassant.toUpperCase());
      }
      board.halfMoveClock = parseInt(halfMove, 10);
      if (isNaN(board.halfMoveClock)) {
        throw new Error(`Invalid FEN: invalid half-move clock '${halfMove}'`);
      }
      if (board.halfMoveClock < 0) {
        throw new Error(`Invalid FEN: half-move clock must be >= 0`);
      }
      board.fullMoveNumber = parseInt(fullMove, 10);
      if (isNaN(board.fullMoveNumber)) {
        throw new Error(`Invalid FEN: invalid full move number '${fullMove}'`);
      }
      if (board.fullMoveNumber < 1) {
        throw new Error(`Invalid FEN: full move number must be >= 1`);
      }
      board.zobristHash = (0, zobrist_1.computeZobristHash)(board);
      const notToMove = board.turn === types_1.InternalColor.WHITE ? types_1.InternalColor.BLACK : types_1.InternalColor.WHITE;
      const originalTurn = board.turn;
      try {
        board.turn = notToMove;
        if ((0, AttackDetector_1.isKingInCheck)(board)) {
          const side = notToMove === types_1.InternalColor.WHITE ? "white" : "black";
          throw new Error(`Invalid FEN: ${side} is in check but it is not ${side}'s turn`);
        }
      } finally {
        board.turn = originalTurn;
      }
      return board;
    }
    function validateFEN(fen) {
      parseFEN(fen);
    }
    function toFEN(board) {
      const parts = [];
      const rankStrings = [];
      for (let rank = 7; rank >= 0; rank--) {
        let rankStr = "";
        let emptyCount = 0;
        for (let file = 0; file < 8; file++) {
          const squareIndex = rank * 8 + file;
          const piece = board.mailbox[squareIndex];
          if (piece === types_1.Piece.EMPTY) {
            emptyCount++;
          } else {
            if (emptyCount > 0) {
              rankStr += emptyCount.toString();
              emptyCount = 0;
            }
            rankStr += pieceToFenChar(piece);
          }
        }
        if (emptyCount > 0) {
          rankStr += emptyCount.toString();
        }
        rankStrings.push(rankStr);
      }
      parts.push(rankStrings.join("/"));
      parts.push(board.turn === types_1.InternalColor.WHITE ? "w" : "b");
      let castling = "";
      if (board.castlingRights.whiteShort)
        castling += "K";
      if (board.castlingRights.whiteLong)
        castling += "Q";
      if (board.castlingRights.blackShort)
        castling += "k";
      if (board.castlingRights.blackLong)
        castling += "q";
      parts.push(castling || "-");
      if (board.enPassantSquare !== null) {
        parts.push((0, conversion_1.indexToSquare)(board.enPassantSquare).toLowerCase());
      } else {
        parts.push("-");
      }
      parts.push(board.halfMoveClock.toString());
      parts.push(board.fullMoveNumber.toString());
      return parts.join(" ");
    }
    function fenCharToPiece(char) {
      switch (char) {
        case "K":
          return types_1.Piece.WHITE_KING;
        case "Q":
          return types_1.Piece.WHITE_QUEEN;
        case "R":
          return types_1.Piece.WHITE_ROOK;
        case "B":
          return types_1.Piece.WHITE_BISHOP;
        case "N":
          return types_1.Piece.WHITE_KNIGHT;
        case "P":
          return types_1.Piece.WHITE_PAWN;
        case "k":
          return types_1.Piece.BLACK_KING;
        case "q":
          return types_1.Piece.BLACK_QUEEN;
        case "r":
          return types_1.Piece.BLACK_ROOK;
        case "b":
          return types_1.Piece.BLACK_BISHOP;
        case "n":
          return types_1.Piece.BLACK_KNIGHT;
        case "p":
          return types_1.Piece.BLACK_PAWN;
        default:
          return null;
      }
    }
    function pieceToFenChar(piece) {
      switch (piece) {
        case types_1.Piece.WHITE_KING:
          return "K";
        case types_1.Piece.WHITE_QUEEN:
          return "Q";
        case types_1.Piece.WHITE_ROOK:
          return "R";
        case types_1.Piece.WHITE_BISHOP:
          return "B";
        case types_1.Piece.WHITE_KNIGHT:
          return "N";
        case types_1.Piece.WHITE_PAWN:
          return "P";
        case types_1.Piece.BLACK_KING:
          return "k";
        case types_1.Piece.BLACK_QUEEN:
          return "q";
        case types_1.Piece.BLACK_ROOK:
          return "r";
        case types_1.Piece.BLACK_BISHOP:
          return "b";
        case types_1.Piece.BLACK_KNIGHT:
          return "n";
        case types_1.Piece.BLACK_PAWN:
          return "p";
        default:
          return "";
      }
    }
    function getStartingFEN() {
      return "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
    }
  }
});

// node_modules/js-chess-engine/dist/ai/Evaluator.js
var require_Evaluator = __commonJS({
  "node_modules/js-chess-engine/dist/ai/Evaluator.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Evaluator = exports.SCORE_MAX = exports.SCORE_MIN = void 0;
    var types_1 = require_types();
    exports.SCORE_MIN = -1e6;
    exports.SCORE_MAX = 1e6;
    var V = {
      [types_1.Piece.EMPTY]: 0,
      [types_1.Piece.WHITE_PAWN]: 100,
      [types_1.Piece.BLACK_PAWN]: 100,
      [types_1.Piece.WHITE_KNIGHT]: 320,
      [types_1.Piece.BLACK_KNIGHT]: 320,
      [types_1.Piece.WHITE_BISHOP]: 320,
      [types_1.Piece.BLACK_BISHOP]: 320,
      [types_1.Piece.WHITE_ROOK]: 500,
      [types_1.Piece.BLACK_ROOK]: 500,
      [types_1.Piece.WHITE_QUEEN]: 900,
      [types_1.Piece.BLACK_QUEEN]: 900,
      [types_1.Piece.WHITE_KING]: 0,
      [types_1.Piece.BLACK_KING]: 0
    };
    var PST_PAWN = new Int16Array([
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      10,
      10,
      10,
      10,
      10,
      10,
      10,
      10,
      2,
      2,
      4,
      6,
      6,
      4,
      2,
      2,
      1,
      1,
      2,
      8,
      8,
      2,
      1,
      1,
      0,
      0,
      0,
      6,
      6,
      0,
      0,
      0,
      1,
      1,
      1,
      -2,
      -2,
      1,
      1,
      1,
      1,
      1,
      1,
      -4,
      -4,
      1,
      1,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ]);
    var PST_KNIGHT = new Int16Array([
      -20,
      -10,
      -10,
      -10,
      -10,
      -10,
      -10,
      -20,
      -10,
      0,
      0,
      0,
      0,
      0,
      0,
      -10,
      -10,
      0,
      5,
      6,
      6,
      5,
      0,
      -10,
      -10,
      2,
      6,
      8,
      8,
      6,
      2,
      -10,
      -10,
      0,
      6,
      8,
      8,
      6,
      0,
      -10,
      -10,
      2,
      4,
      6,
      6,
      4,
      2,
      -10,
      -10,
      0,
      0,
      0,
      0,
      0,
      0,
      -10,
      -20,
      -10,
      -10,
      -10,
      -10,
      -10,
      -10,
      -20
    ]);
    var PST_BISHOP = new Int16Array([
      -10,
      -5,
      -5,
      -5,
      -5,
      -5,
      -5,
      -10,
      -5,
      0,
      0,
      0,
      0,
      0,
      0,
      -5,
      -5,
      0,
      3,
      5,
      5,
      3,
      0,
      -5,
      -5,
      2,
      5,
      7,
      7,
      5,
      2,
      -5,
      -5,
      0,
      5,
      7,
      7,
      5,
      0,
      -5,
      -5,
      2,
      3,
      5,
      5,
      3,
      2,
      -5,
      -5,
      0,
      0,
      0,
      0,
      0,
      0,
      -5,
      -10,
      -5,
      -5,
      -5,
      -5,
      -5,
      -5,
      -10
    ]);
    var PST_ROOK = new Int16Array([
      0,
      0,
      2,
      4,
      4,
      2,
      0,
      0,
      0,
      0,
      2,
      4,
      4,
      2,
      0,
      0,
      0,
      0,
      2,
      4,
      4,
      2,
      0,
      0,
      0,
      0,
      2,
      4,
      4,
      2,
      0,
      0,
      0,
      0,
      2,
      4,
      4,
      2,
      0,
      0,
      2,
      2,
      4,
      6,
      6,
      4,
      2,
      2,
      5,
      5,
      5,
      7,
      7,
      5,
      5,
      5,
      0,
      0,
      2,
      4,
      4,
      2,
      0,
      0
    ]);
    var PST_QUEEN = new Int16Array([
      -10,
      -5,
      -5,
      -2,
      -2,
      -5,
      -5,
      -10,
      -5,
      0,
      0,
      0,
      0,
      0,
      0,
      -5,
      -5,
      0,
      2,
      2,
      2,
      2,
      0,
      -5,
      -2,
      0,
      2,
      3,
      3,
      2,
      0,
      -2,
      -2,
      0,
      2,
      3,
      3,
      2,
      0,
      -2,
      -5,
      0,
      2,
      2,
      2,
      2,
      0,
      -5,
      -5,
      0,
      0,
      0,
      0,
      0,
      0,
      -5,
      -10,
      -5,
      -5,
      -2,
      -2,
      -5,
      -5,
      -10
    ]);
    var PST_KING = new Int16Array([
      -30,
      -40,
      -40,
      -50,
      -50,
      -40,
      -40,
      -30,
      -30,
      -40,
      -40,
      -50,
      -50,
      -40,
      -40,
      -30,
      -30,
      -40,
      -40,
      -50,
      -50,
      -40,
      -40,
      -30,
      -30,
      -40,
      -40,
      -50,
      -50,
      -40,
      -40,
      -30,
      -20,
      -30,
      -30,
      -40,
      -40,
      -30,
      -30,
      -20,
      -10,
      -20,
      -20,
      -20,
      -20,
      -20,
      -20,
      -10,
      10,
      10,
      0,
      0,
      0,
      0,
      10,
      10,
      20,
      30,
      10,
      0,
      0,
      10,
      30,
      20
    ]);
    function mirrorSquare(sq) {
      const rank = sq / 8 | 0;
      const file = sq & 7;
      return (7 - rank) * 8 + file;
    }
    function pst(piece, square) {
      const isWhite = piece >= types_1.Piece.WHITE_PAWN && piece <= types_1.Piece.WHITE_KING;
      const sq = isWhite ? mirrorSquare(square) : square;
      switch (piece) {
        case types_1.Piece.WHITE_PAWN:
        case types_1.Piece.BLACK_PAWN:
          return PST_PAWN[sq];
        case types_1.Piece.WHITE_KNIGHT:
        case types_1.Piece.BLACK_KNIGHT:
          return PST_KNIGHT[sq];
        case types_1.Piece.WHITE_BISHOP:
        case types_1.Piece.BLACK_BISHOP:
          return PST_BISHOP[sq];
        case types_1.Piece.WHITE_ROOK:
        case types_1.Piece.BLACK_ROOK:
          return PST_ROOK[sq];
        case types_1.Piece.WHITE_QUEEN:
        case types_1.Piece.BLACK_QUEEN:
          return PST_QUEEN[sq];
        case types_1.Piece.WHITE_KING:
        case types_1.Piece.BLACK_KING:
          return PST_KING[sq];
        default:
          return 0;
      }
    }
    var Evaluator = class {
      static evaluate(board, playerColor, plyFromRoot = 0) {
        if (board.isCheckmate) {
          const losing = board.turn === playerColor;
          return losing ? exports.SCORE_MIN + plyFromRoot : exports.SCORE_MAX - plyFromRoot;
        }
        if (board.isStalemate)
          return 0;
        let white = 0;
        let black = 0;
        const mb = board.mailbox;
        for (let sq = 0; sq < 64; sq++) {
          const p = mb[sq];
          if (!p)
            continue;
          const val = (V[p] ?? 0) + pst(p, sq);
          if (p <= types_1.Piece.WHITE_KING)
            white += val;
          else
            black += val;
        }
        const scoreFromWhite = white - black;
        return playerColor === types_1.InternalColor.WHITE ? scoreFromWhite : -scoreFromWhite;
      }
    };
    exports.Evaluator = Evaluator;
  }
});

// node_modules/js-chess-engine/dist/utils/environment.js
var require_environment = __commonJS({
  "node_modules/js-chess-engine/dist/utils/environment.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.isNodeEnvironment = isNodeEnvironment;
    exports.isBrowserEnvironment = isBrowserEnvironment;
    exports.getDefaultTTSize = getDefaultTTSize;
    function isNodeEnvironment() {
      return typeof process !== "undefined" && process.versions != null && process.versions.node != null;
    }
    function isBrowserEnvironment() {
      return !isNodeEnvironment();
    }
    function getDefaultTTSize() {
      return isNodeEnvironment() ? 4 : 2;
    }
  }
});

// node_modules/js-chess-engine/dist/ai/TranspositionTable.js
var require_TranspositionTable = __commonJS({
  "node_modules/js-chess-engine/dist/ai/TranspositionTable.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.TranspositionTable = exports.TTEntryType = void 0;
    exports.getRecommendedTTSize = getRecommendedTTSize;
    var Evaluator_1 = require_Evaluator();
    var environment_1 = require_environment();
    var MATE_THRESHOLD = 500;
    function getRecommendedTTSize(level) {
      if ((0, environment_1.isNodeEnvironment)()) {
        const nodeSizes = {
          1: 0.5,
          // Level 1: 0.5 MB
          2: 1,
          // Level 2: 1 MB
          3: 4,
          // Level 3: 4 MB (default)
          4: 16,
          // Level 4: 16 MB
          5: 40
          // Level 5: 40 MB
        };
        return nodeSizes[level] ?? 4;
      } else {
        const browserSizes = {
          1: 0.25,
          // Level 1: 0.25 MB (ultra-lightweight)
          2: 0.5,
          // Level 2: 0.5 MB (mobile-friendly)
          3: 2,
          // Level 3: 2 MB (balanced default)
          4: 8,
          // Level 4: 8 MB (strong performance)
          5: 20
          // Level 5: 20 MB (maximum strength)
        };
        return browserSizes[level] ?? 2;
      }
    }
    function adjustMateScoreForStorage(score, ply) {
      if (score > Evaluator_1.SCORE_MAX - MATE_THRESHOLD)
        return score + ply;
      if (score < Evaluator_1.SCORE_MIN + MATE_THRESHOLD)
        return score - ply;
      return score;
    }
    function adjustMateScoreForRetrieval(score, ply) {
      if (score > Evaluator_1.SCORE_MAX - MATE_THRESHOLD)
        return score - ply;
      if (score < Evaluator_1.SCORE_MIN + MATE_THRESHOLD)
        return score + ply;
      return score;
    }
    var TTEntryType;
    (function(TTEntryType2) {
      TTEntryType2[TTEntryType2["EXACT"] = 0] = "EXACT";
      TTEntryType2[TTEntryType2["LOWER_BOUND"] = 1] = "LOWER_BOUND";
      TTEntryType2[TTEntryType2["UPPER_BOUND"] = 2] = "UPPER_BOUND";
    })(TTEntryType || (exports.TTEntryType = TTEntryType = {}));
    var TranspositionTable = class {
      table;
      size;
      currentAge = 0;
      hits = 0;
      misses = 0;
      /**
       * Create a new transposition table
       *
       * @param sizeMB - Size in megabytes (default: 16MB)
       */
      constructor(sizeMB = 16) {
        const entrySize = 40;
        const bytesPerMB = 1024 * 1024;
        const totalBytes = sizeMB * bytesPerMB;
        this.size = Math.pow(2, Math.floor(Math.log2(totalBytes / entrySize)));
        this.table = new Array(this.size).fill(null);
      }
      /**
       * Store a position in the transposition table
       *
       * @param zobristHash - Position hash
       * @param depth - Search depth
       * @param score - Position score
       * @param type - Entry type
       * @param bestMove - Best move found
       */
      store(zobristHash, depth, score, type, bestMove, ply = 0) {
        const index = this.getIndex(zobristHash);
        const existingEntry = this.table[index];
        const shouldReplace = !existingEntry || existingEntry.zobristHash === zobristHash || depth >= existingEntry.depth || existingEntry.age < this.currentAge;
        if (shouldReplace) {
          this.table[index] = {
            zobristHash,
            depth,
            score: adjustMateScoreForStorage(score, ply),
            type,
            bestMove,
            age: this.currentAge
          };
        }
      }
      /**
       * Probe the transposition table
       *
       * @param zobristHash - Position hash
       * @param depth - Current search depth
       * @param alpha - Alpha bound
       * @param beta - Beta bound
       * @returns Entry if found and usable, null otherwise
       */
      probe(zobristHash, depth, alpha, beta, ply = 0) {
        const index = this.getIndex(zobristHash);
        const entry = this.table[index];
        if (!entry || entry.zobristHash !== zobristHash) {
          this.misses++;
          return null;
        }
        if (entry.depth < depth) {
          this.misses++;
          return null;
        }
        const adjustedScore = adjustMateScoreForRetrieval(entry.score, ply);
        switch (entry.type) {
          case TTEntryType.EXACT:
            this.hits++;
            return { ...entry, score: adjustedScore };
          case TTEntryType.LOWER_BOUND:
            if (adjustedScore >= beta) {
              this.hits++;
              return { ...entry, score: adjustedScore };
            }
            break;
          case TTEntryType.UPPER_BOUND:
            if (adjustedScore <= alpha) {
              this.hits++;
              return { ...entry, score: adjustedScore };
            }
            break;
        }
        return { ...entry, score: adjustedScore };
      }
      /**
       * Get best move from transposition table (for move ordering)
       *
       * @param zobristHash - Position hash
       * @returns Best move if found, null otherwise
       */
      getBestMove(zobristHash) {
        const index = this.getIndex(zobristHash);
        const entry = this.table[index];
        if (entry && entry.zobristHash === zobristHash) {
          return entry.bestMove;
        }
        return null;
      }
      /**
       * Clear the transposition table
       */
      clear() {
        this.table.fill(null);
        this.currentAge = 0;
        this.hits = 0;
        this.misses = 0;
      }
      /**
       * Increment search age (call at start of new search)
       */
      newSearch() {
        this.currentAge++;
      }
      /**
       * Get index for a hash value
       *
       * @param hash - Zobrist hash
       * @returns Table index
       */
      getIndex(hash) {
        return Number(hash & BigInt(this.size - 1));
      }
      /**
       * Get cache statistics
       *
       * @returns Statistics object
       */
      getStats() {
        const total = this.hits + this.misses;
        const hitRate = total > 0 ? this.hits / total : 0;
        return {
          hits: this.hits,
          misses: this.misses,
          hitRate,
          size: this.size
        };
      }
    };
    exports.TranspositionTable = TranspositionTable;
  }
});

// node_modules/js-chess-engine/dist/adapters/APIAdapter.js
var require_APIAdapter = __commonJS({
  "node_modules/js-chess-engine/dist/adapters/APIAdapter.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.boardToConfig = boardToConfig;
    exports.configToBoard = configToBoard;
    exports.configToFEN = configToFEN;
    exports.movesToMap = movesToMap;
    exports.movesFromSquare = movesFromSquare;
    exports.pieceToSymbol = pieceToSymbol;
    exports.symbolToPiece = symbolToPiece;
    exports.colorToInternal = colorToInternal;
    exports.internalToColor = internalToColor;
    exports.normalizeSquare = normalizeSquare;
    var types_1 = require_types();
    var conversion_1 = require_conversion();
    function boardToConfig(board) {
      const pieces = {};
      for (let i = 0; i < 64; i++) {
        const piece = board.mailbox[i];
        if (piece !== types_1.Piece.EMPTY) {
          const square = (0, conversion_1.indexToSquare)(i);
          const symbol = pieceToSymbol(piece);
          if (symbol) {
            pieces[square] = symbol;
          }
        }
      }
      return {
        pieces,
        turn: board.turn === types_1.InternalColor.WHITE ? "white" : "black",
        isFinished: board.isCheckmate || board.isStalemate,
        check: board.isCheck,
        checkMate: board.isCheckmate,
        staleMate: board.isStalemate,
        castling: { ...board.castlingRights },
        enPassant: board.enPassantSquare !== null ? (0, conversion_1.indexToSquare)(board.enPassantSquare) : null,
        halfMove: board.halfMoveClock,
        fullMove: board.fullMoveNumber
      };
    }
    function configToBoard(config) {
      const { parseFEN } = require_fen();
      const fen = configToFEN(config);
      return parseFEN(fen);
    }
    function configToFEN(config) {
      const ranks = [];
      for (let rank = 7; rank >= 0; rank--) {
        let rankStr = "";
        let emptyCount = 0;
        for (let file = 0; file < 8; file++) {
          const square = (0, conversion_1.indexToSquare)(rank * 8 + file);
          const piece = config.pieces[square];
          if (!piece) {
            emptyCount++;
          } else {
            if (emptyCount > 0) {
              rankStr += emptyCount.toString();
              emptyCount = 0;
            }
            rankStr += piece;
          }
        }
        if (emptyCount > 0) {
          rankStr += emptyCount.toString();
        }
        ranks.push(rankStr);
      }
      const piecePlacement = ranks.join("/");
      const activeColor = config.turn === "white" ? "w" : "b";
      let castling = "";
      if (config.castling.whiteShort)
        castling += "K";
      if (config.castling.whiteLong)
        castling += "Q";
      if (config.castling.blackShort)
        castling += "k";
      if (config.castling.blackLong)
        castling += "q";
      if (!castling)
        castling = "-";
      const enPassant = config.enPassant ? config.enPassant.toLowerCase() : "-";
      const halfMove = config.halfMove.toString();
      const fullMove = config.fullMove.toString();
      return `${piecePlacement} ${activeColor} ${castling} ${enPassant} ${halfMove} ${fullMove}`;
    }
    function movesToMap(moves) {
      const movesMap = {};
      for (const move of moves) {
        const fromSquare = (0, conversion_1.indexToSquare)(move.from);
        const toSquare = (0, conversion_1.indexToSquare)(move.to);
        if (!movesMap[fromSquare]) {
          movesMap[fromSquare] = [];
        }
        movesMap[fromSquare].push(toSquare);
      }
      return movesMap;
    }
    function movesFromSquare(moves, fromIndex) {
      return moves.filter((move) => move.from === fromIndex).map((move) => (0, conversion_1.indexToSquare)(move.to));
    }
    function pieceToSymbol(piece) {
      switch (piece) {
        case types_1.Piece.WHITE_KING:
          return "K";
        case types_1.Piece.WHITE_QUEEN:
          return "Q";
        case types_1.Piece.WHITE_ROOK:
          return "R";
        case types_1.Piece.WHITE_BISHOP:
          return "B";
        case types_1.Piece.WHITE_KNIGHT:
          return "N";
        case types_1.Piece.WHITE_PAWN:
          return "P";
        case types_1.Piece.BLACK_KING:
          return "k";
        case types_1.Piece.BLACK_QUEEN:
          return "q";
        case types_1.Piece.BLACK_ROOK:
          return "r";
        case types_1.Piece.BLACK_BISHOP:
          return "b";
        case types_1.Piece.BLACK_KNIGHT:
          return "n";
        case types_1.Piece.BLACK_PAWN:
          return "p";
        default:
          return null;
      }
    }
    function symbolToPiece(symbol) {
      switch (symbol) {
        case "K":
          return types_1.Piece.WHITE_KING;
        case "Q":
          return types_1.Piece.WHITE_QUEEN;
        case "R":
          return types_1.Piece.WHITE_ROOK;
        case "B":
          return types_1.Piece.WHITE_BISHOP;
        case "N":
          return types_1.Piece.WHITE_KNIGHT;
        case "P":
          return types_1.Piece.WHITE_PAWN;
        case "k":
          return types_1.Piece.BLACK_KING;
        case "q":
          return types_1.Piece.BLACK_QUEEN;
        case "r":
          return types_1.Piece.BLACK_ROOK;
        case "b":
          return types_1.Piece.BLACK_BISHOP;
        case "n":
          return types_1.Piece.BLACK_KNIGHT;
        case "p":
          return types_1.Piece.BLACK_PAWN;
      }
    }
    function colorToInternal(color) {
      return color === "white" ? types_1.InternalColor.WHITE : types_1.InternalColor.BLACK;
    }
    function internalToColor(color) {
      return color === types_1.InternalColor.WHITE ? "white" : "black";
    }
    function normalizeSquare(square) {
      return square.toUpperCase();
    }
  }
});

// node_modules/js-chess-engine/dist/ai/MoveOrdering.js
var require_MoveOrdering = __commonJS({
  "node_modules/js-chess-engine/dist/ai/MoveOrdering.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.MoveSelector = exports.KillerMoves = void 0;
    var types_1 = require_types();
    var PIECE_VALUE = {
      [types_1.Piece.EMPTY]: 0,
      [types_1.Piece.WHITE_PAWN]: 100,
      [types_1.Piece.BLACK_PAWN]: 100,
      [types_1.Piece.WHITE_KNIGHT]: 320,
      [types_1.Piece.BLACK_KNIGHT]: 320,
      [types_1.Piece.WHITE_BISHOP]: 320,
      [types_1.Piece.BLACK_BISHOP]: 320,
      [types_1.Piece.WHITE_ROOK]: 500,
      [types_1.Piece.BLACK_ROOK]: 500,
      [types_1.Piece.WHITE_QUEEN]: 900,
      [types_1.Piece.BLACK_QUEEN]: 900,
      [types_1.Piece.WHITE_KING]: 2e4,
      [types_1.Piece.BLACK_KING]: 2e4
    };
    var KillerMoves = class {
      killers;
      maxPly;
      constructor(maxPly = 64) {
        this.maxPly = maxPly;
        this.killers = Array.from({ length: maxPly }, () => [null, null]);
      }
      clear() {
        this.killers = Array.from({ length: this.maxPly }, () => [null, null]);
      }
      store(move, ply) {
        if (ply < 0 || ply >= this.maxPly)
          return;
        if (move.flags & types_1.MoveFlag.CAPTURE)
          return;
        const k1 = this.killers[ply][0];
        if (k1 && k1.from === move.from && k1.to === move.to)
          return;
        this.killers[ply][1] = k1;
        this.killers[ply][0] = move;
      }
      isKiller(move, ply) {
        if (ply < 0 || ply >= this.maxPly)
          return false;
        const [k1, k2] = this.killers[ply];
        return !!(k1 && k1.from === move.from && k1.to === move.to || k2 && k2.from === move.from && k2.to === move.to);
      }
    };
    exports.KillerMoves = KillerMoves;
    function mvvLvaScore(move) {
      const victim = PIECE_VALUE[move.capturedPiece] ?? 0;
      const attacker = PIECE_VALUE[move.piece] ?? 0;
      return victim * 16 - attacker;
    }
    var MoveSelector = class {
      moves;
      scores;
      n;
      cursor = 0;
      constructor(moves, ttMove, killers, ply) {
        this.moves = moves;
        this.n = moves.length;
        const scores = new Int32Array(this.n);
        for (let i = 0; i < this.n; i++) {
          const m = moves[i];
          let score = 0;
          if (ttMove && m.from === ttMove.from && m.to === ttMove.to) {
            score += 1e7;
          }
          if (m.flags & types_1.MoveFlag.PROMOTION && (m.promotionPiece === types_1.Piece.WHITE_QUEEN || m.promotionPiece === types_1.Piece.BLACK_QUEEN)) {
            score += 9e6;
          }
          if (m.flags & types_1.MoveFlag.CAPTURE) {
            score += 5e6 + mvvLvaScore(m);
          }
          if (killers && killers.isKiller(m, ply)) {
            score += 3e6;
          }
          scores[i] = score;
        }
        this.scores = scores;
      }
      /** Return the next best move, or null when exhausted. */
      pickNext() {
        const { cursor, n, scores, moves } = this;
        if (cursor >= n)
          return null;
        let bestIdx = cursor;
        let bestScore = scores[cursor];
        for (let j = cursor + 1; j < n; j++) {
          if (scores[j] > bestScore) {
            bestScore = scores[j];
            bestIdx = j;
          }
        }
        if (bestIdx !== cursor) {
          const tmpMove = moves[cursor];
          moves[cursor] = moves[bestIdx];
          moves[bestIdx] = tmpMove;
          scores[bestIdx] = scores[cursor];
        }
        this.cursor++;
        return moves[cursor];
      }
    };
    exports.MoveSelector = MoveSelector;
  }
});

// node_modules/js-chess-engine/dist/ai/Search.js
var require_Search = __commonJS({
  "node_modules/js-chess-engine/dist/ai/Search.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Search = void 0;
    var types_1 = require_types();
    var MoveGenerator_1 = require_MoveGenerator();
    var Board_1 = require_Board();
    var AttackDetector_1 = require_AttackDetector();
    var conversion_1 = require_conversion();
    var Evaluator_1 = require_Evaluator();
    var TranspositionTable_1 = require_TranspositionTable();
    var MoveOrdering_1 = require_MoveOrdering();
    var INF = Evaluator_1.SCORE_MAX;
    var Search = class {
      nodesSearched = 0;
      qMaxDepth = 4;
      checkExtension = true;
      transpositionTable;
      killerMoves;
      constructor(ttSizeMB = 16) {
        this.transpositionTable = ttSizeMB > 0 ? new TranspositionTable_1.TranspositionTable(ttSizeMB) : null;
        this.killerMoves = new MoveOrdering_1.KillerMoves();
      }
      clear() {
        this.transpositionTable?.clear();
        this.killerMoves.clear();
      }
      findBestMove(board, baseDepth, qMaxDepth = 4, checkExtension = true, options = {}) {
        this.qMaxDepth = qMaxDepth;
        this.checkExtension = checkExtension;
        this.nodesSearched = 0;
        this.transpositionTable?.newSearch();
        this.killerMoves.clear();
        const analysis = options.analysis ?? false;
        const randomness = options.randomness ?? 0;
        const moves = (0, MoveGenerator_1.generateLegalMoves)(board);
        if (moves.length === 0) {
          const inCheck = (0, AttackDetector_1.isKingInCheck)(board);
          const score = inCheck ? Evaluator_1.SCORE_MIN + 0 : 0;
          return { move: null, score, depth: 0, nodesSearched: this.nodesSearched };
        }
        let bestMove = null;
        let bestScore = Evaluator_1.SCORE_MIN;
        let scoredMoves;
        const ASPIRATION_DELTA = 25;
        for (let d = 1; d <= baseDepth; d++) {
          const collectScores = d === baseDepth && (randomness > 0 || analysis);
          let alpha = Evaluator_1.SCORE_MIN;
          let beta = Evaluator_1.SCORE_MAX;
          let delta = ASPIRATION_DELTA;
          if (d >= 4 && bestScore > Evaluator_1.SCORE_MIN && bestScore < Evaluator_1.SCORE_MAX) {
            alpha = bestScore - delta;
            beta = bestScore + delta;
          }
          let iterBestMove = null;
          let iterBestScore = Evaluator_1.SCORE_MIN;
          let iterScoredMoves = null;
          while (true) {
            const pvMove = this.transpositionTable?.getBestMove(board.zobristHash) ?? null;
            const selector = new MoveOrdering_1.MoveSelector(moves, pvMove, this.killerMoves, 0);
            iterScoredMoves = collectScores ? [] : null;
            iterBestMove = null;
            iterBestScore = Evaluator_1.SCORE_MIN;
            let iterAlpha = alpha;
            let move;
            let moveIndex = 0;
            while ((move = selector.pickNext()) !== null) {
              if (move.flags & types_1.MoveFlag.PROMOTION && move.promotionPiece) {
                const isQueenPromotion = move.promotionPiece === types_1.Piece.WHITE_QUEEN || move.promotionPiece === types_1.Piece.BLACK_QUEEN;
                if (!isQueenPromotion)
                  continue;
              }
              const child = (0, Board_1.copyBoard)(board);
              (0, MoveGenerator_1.applyMoveComplete)(child, move);
              const extension = this.checkExtension && child.isCheck ? 1 : 0;
              let score;
              if (moveIndex === 0) {
                score = -this.negamax(child, d - 1 + extension, -beta, -iterAlpha, 1);
              } else {
                score = -this.negamax(child, d - 1 + extension, -iterAlpha - 1, -iterAlpha, 1);
                if (score > iterAlpha && score < beta) {
                  score = -this.negamax(child, d - 1 + extension, -beta, -iterAlpha, 1);
                }
              }
              moveIndex++;
              if (iterScoredMoves) {
                iterScoredMoves.push({ move, score });
              }
              if (score > iterBestScore || iterBestMove === null) {
                iterBestScore = score;
                iterBestMove = move;
              }
              if (score > iterAlpha)
                iterAlpha = score;
              if (iterAlpha >= beta)
                break;
            }
            if (d >= 4 && (alpha > Evaluator_1.SCORE_MIN || beta < Evaluator_1.SCORE_MAX)) {
              if (iterBestScore <= alpha) {
                delta *= 2;
                alpha = delta > 400 ? Evaluator_1.SCORE_MIN : Math.max(Evaluator_1.SCORE_MIN, alpha - delta);
                continue;
              }
              if (iterBestScore >= beta) {
                delta *= 2;
                beta = delta > 400 ? Evaluator_1.SCORE_MAX : Math.min(Evaluator_1.SCORE_MAX, beta + delta);
                continue;
              }
            }
            break;
          }
          if (iterScoredMoves) {
            iterScoredMoves.sort((a, b) => b.score - a.score);
            scoredMoves = iterScoredMoves;
            if (iterScoredMoves.length > 0) {
              bestMove = iterScoredMoves[0].move;
              bestScore = iterScoredMoves[0].score;
            }
          } else if (iterBestMove) {
            bestMove = iterBestMove;
            bestScore = iterBestScore;
          }
        }
        if (randomness > 0 && scoredMoves && scoredMoves.length > 1) {
          const threshold = bestScore - randomness;
          let candidates = scoredMoves.filter((e) => e.score >= threshold);
          if (candidates.length > 1) {
            const bestIsCapture = !!(scoredMoves[0].move.flags & types_1.MoveFlag.CAPTURE);
            if (bestIsCapture) {
              const captureCandidates = candidates.filter((e) => e.move.flags & types_1.MoveFlag.CAPTURE);
              if (captureCandidates.length > 0)
                candidates = captureCandidates;
            }
            bestMove = candidates[Math.floor(Math.random() * candidates.length)].move;
          }
        }
        return bestMove ? { move: bestMove, score: bestScore, depth: baseDepth, nodesSearched: this.nodesSearched, scoredMoves } : null;
      }
      negamax(board, depth, alpha, beta, ply) {
        this.nodesSearched++;
        if (depth <= 0) {
          return this.quiescence(board, alpha, beta, ply, 0);
        }
        const tt = this.transpositionTable;
        const hash = board.zobristHash;
        let ttMove = null;
        if (tt) {
          const entry = tt.probe(hash, depth, alpha, beta, ply);
          if (entry) {
            ttMove = entry.bestMove;
            if (entry.type === TranspositionTable_1.TTEntryType.EXACT)
              return entry.score;
            if (entry.type === TranspositionTable_1.TTEntryType.LOWER_BOUND && entry.score >= beta)
              return entry.score;
            if (entry.type === TranspositionTable_1.TTEntryType.UPPER_BOUND && entry.score <= alpha)
              return entry.score;
          }
        }
        const moves = (0, MoveGenerator_1.generatePseudoLegalMoves)(board);
        const selector = new MoveOrdering_1.MoveSelector(moves, ttMove, this.killerMoves, ply);
        const startAlpha = alpha;
        let bestScore = -INF;
        let bestMove = null;
        let legalMoveCount = 0;
        let move;
        while ((move = selector.pickNext()) !== null) {
          if (move.flags & types_1.MoveFlag.PROMOTION && move.promotionPiece) {
            const isQueenPromotion = move.promotionPiece === types_1.Piece.WHITE_QUEEN || move.promotionPiece === types_1.Piece.BLACK_QUEEN;
            if (!isQueenPromotion)
              continue;
          }
          const child = (0, Board_1.copyBoard)(board);
          (0, MoveGenerator_1.applyMoveComplete)(child, move);
          if (this.isIllegalMove(child))
            continue;
          legalMoveCount++;
          const extension = this.checkExtension && child.isCheck ? 1 : 0;
          let score;
          if (legalMoveCount === 1) {
            score = -this.negamax(child, depth - 1 + extension, -beta, -alpha, ply + 1);
          } else {
            score = -this.negamax(child, depth - 1 + extension, -alpha - 1, -alpha, ply + 1);
            if (score > alpha && score < beta) {
              score = -this.negamax(child, depth - 1 + extension, -beta, -alpha, ply + 1);
            }
          }
          if (score > bestScore || bestMove === null) {
            bestScore = score;
            bestMove = move;
          }
          if (score > alpha)
            alpha = score;
          if (alpha >= beta) {
            this.killerMoves.store(move, ply);
            break;
          }
        }
        if (legalMoveCount === 0) {
          if ((0, AttackDetector_1.isKingInCheck)(board))
            return Evaluator_1.SCORE_MIN + ply;
          return 0;
        }
        if (tt && bestMove) {
          let type = TranspositionTable_1.TTEntryType.EXACT;
          if (bestScore <= startAlpha)
            type = TranspositionTable_1.TTEntryType.UPPER_BOUND;
          else if (bestScore >= beta)
            type = TranspositionTable_1.TTEntryType.LOWER_BOUND;
          tt.store(hash, depth, bestScore, type, bestMove, ply);
        }
        return bestScore;
      }
      quiescence(board, alpha, beta, ply, qDepth) {
        this.nodesSearched++;
        const standPat = Evaluator_1.Evaluator.evaluate(board, board.turn, ply);
        if (standPat >= beta)
          return standPat;
        if (standPat > alpha)
          alpha = standPat;
        if (qDepth >= this.qMaxDepth)
          return standPat;
        const allMoves = (0, MoveGenerator_1.generatePseudoLegalMoves)(board);
        const forcingMask = types_1.MoveFlag.CAPTURE | types_1.MoveFlag.PROMOTION;
        const forcing = [];
        for (let i = 0; i < allMoves.length; i++) {
          if (allMoves[i].flags & forcingMask)
            forcing.push(allMoves[i]);
        }
        const tt = this.transpositionTable;
        const ttMove = tt ? tt.getBestMove(board.zobristHash) : null;
        const selector = new MoveOrdering_1.MoveSelector(forcing, ttMove, this.killerMoves, ply);
        let bestScore = standPat;
        let legalForcingFound = false;
        let move;
        while ((move = selector.pickNext()) !== null) {
          if (move.flags & types_1.MoveFlag.PROMOTION && move.promotionPiece) {
            const isQueenPromotion = move.promotionPiece === types_1.Piece.WHITE_QUEEN || move.promotionPiece === types_1.Piece.BLACK_QUEEN;
            if (!isQueenPromotion)
              continue;
          }
          const child = (0, Board_1.copyBoard)(board);
          (0, MoveGenerator_1.applyMoveComplete)(child, move);
          if (this.isIllegalMove(child))
            continue;
          legalForcingFound = true;
          const score = -this.quiescence(child, -beta, -alpha, ply + 1, qDepth + 1);
          if (score > bestScore)
            bestScore = score;
          if (score >= beta)
            return score;
          if (score > alpha)
            alpha = score;
        }
        if (!legalForcingFound && (0, AttackDetector_1.isKingInCheck)(board)) {
          for (const m of allMoves) {
            if (m.flags & types_1.MoveFlag.CAPTURE || m.flags & types_1.MoveFlag.PROMOTION)
              continue;
            const child = (0, Board_1.copyBoard)(board);
            (0, MoveGenerator_1.applyMoveComplete)(child, m);
            if (!this.isIllegalMove(child))
              return standPat;
          }
          return Evaluator_1.SCORE_MIN + ply;
        }
        return bestScore;
      }
      /**
       * Check if a move was illegal (left own king in check) after applyMoveComplete.
       * After applyMoveComplete, board.turn has switched, so the "previous" side
       * is the opponent of board.turn.
       */
      isIllegalMove(child) {
        const prevColor = child.turn === types_1.InternalColor.WHITE ? types_1.InternalColor.BLACK : types_1.InternalColor.WHITE;
        const prevKingBB = prevColor === types_1.InternalColor.WHITE ? child.whiteKing : child.blackKing;
        if (prevKingBB === 0n)
          return false;
        const prevKingSq = (0, conversion_1.getLowestSetBit)(prevKingBB);
        return (0, AttackDetector_1.isSquareAttacked)(child, prevKingSq, child.turn);
      }
    };
    exports.Search = Search;
  }
});

// node_modules/js-chess-engine/dist/ai/AIEngine.js
var require_AIEngine = __commonJS({
  "node_modules/js-chess-engine/dist/ai/AIEngine.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.AIEngine = void 0;
    var Search_1 = require_Search();
    var MoveGenerator_1 = require_MoveGenerator();
    var types_1 = require_types();
    var LEVEL_CONFIG = {
      // NOTE: Depth is the single biggest speed lever.
      // These values are intentionally conservative for browser-friendliness.
      // Tuning note (2026-02): lower levels intentionally omit tactical extensions
      // (check extensions + deep quiescence) so they're easier to beat.
      1: { baseDepth: 1, extendedDepth: 0, checkExtension: false, qMaxDepth: 0 },
      // Beginner
      2: { baseDepth: 2, extendedDepth: 0, checkExtension: true, qMaxDepth: 0 },
      // Easy
      3: { baseDepth: 2, extendedDepth: 1, checkExtension: true, qMaxDepth: 1 },
      // Intermediate (default)
      4: { baseDepth: 3, extendedDepth: 2, checkExtension: true, qMaxDepth: 2 },
      // Advanced
      5: { baseDepth: 4, extendedDepth: 3, checkExtension: true, qMaxDepth: 4 }
      // Expert (unchanged)
    };
    var AIEngine = class {
      search;
      currentTTSize = 16;
      constructor() {
        this.search = new Search_1.Search(this.currentTTSize);
      }
      /**
       * Find the best move for the current position
       *
       * @param board - Current board state
      * @param level - AI difficulty level (1-5, default 3)
       * @param ttSizeMB - Transposition table size in MB (0 to disable, min 0.25 MB, auto-scaled by level)
       * @returns Best move found by the AI
       */
      findBestMove(board, level = 3, ttSizeMB = 16, depth, randomness) {
        const result = this.findBestMoveDetailed(board, { level, ttSizeMB, depth, analysis: false, randomness });
        return result ? result.move : null;
      }
      /**
       * Find the best move, including optional analysis (root move scores).
       *
       * Used by the public `ai(..., { analysis: true })` API.
       */
      findBestMoveDetailed(board, options = {}) {
        const level = options.level ?? 3;
        const ttSizeMB = options.ttSizeMB ?? 16;
        if (ttSizeMB !== this.currentTTSize) {
          this.currentTTSize = ttSizeMB;
          this.search = new Search_1.Search(ttSizeMB);
        }
        const config = LEVEL_CONFIG[level];
        const baseDepth = options.depth?.base ?? config.baseDepth;
        const extendedDepth = options.depth?.extended ?? config.extendedDepth;
        const qMaxDepth = options.depth?.quiescence ?? config.qMaxDepth;
        const checkExtension = options.depth?.check ?? config.checkExtension;
        const effectiveDepth = this.getAdaptiveDepth(board, baseDepth, extendedDepth);
        const OPENING_RANDOMNESS = 5;
        const effectiveRandomness = options.randomness === void 0 && board.fullMoveNumber === 1 ? OPENING_RANDOMNESS : options.randomness ?? 0;
        return this.search.findBestMove(board, effectiveDepth, qMaxDepth, checkExtension, {
          analysis: options.analysis ?? false,
          randomness: effectiveRandomness
        });
      }
      /**
      * Get the search depth for a given AI level
       *
      * @param level - AI level (1-5)
       * @returns Depth configuration
       */
      static getLevelDepth(level) {
        return LEVEL_CONFIG[level];
      }
      /**
       * Adaptive depth heuristic.
       *
       * Contract:
       * - Input: board + baseDepth (from level)
       * - Output: adjusted depth (>= 1)
       *
      * Heuristic goals:
      * - Never search shallower than the requested level depth.
      * - If there are very few root legal moves (tactical / constrained), allow +1.
      * - If the position is simplified (few pieces), allow +1 or +2.
       */
      getAdaptiveDepth(board, baseDepth, allowedExtendedDepth) {
        if (allowedExtendedDepth <= 0)
          return Math.max(1, baseDepth);
        const rootMoves = (0, MoveGenerator_1.generateLegalMoves)(board).length;
        let pieceCount = 0;
        for (const p of board.mailbox) {
          if (p !== types_1.Piece.EMPTY)
            pieceCount++;
        }
        let depth = baseDepth;
        if (pieceCount <= 10)
          depth += 2;
        else if (pieceCount <= 18)
          depth += 1;
        if (rootMoves <= 12)
          depth += 1;
        if (depth < baseDepth)
          depth = baseDepth;
        if (depth < 1)
          depth = 1;
        const maxDepth = baseDepth + allowedExtendedDepth;
        if (depth > maxDepth)
          depth = maxDepth;
        return depth;
      }
    };
    exports.AIEngine = AIEngine;
  }
});

// node_modules/js-chess-engine/dist/index.js
var require_dist = __commonJS({
  "node_modules/js-chess-engine/dist/index.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __exportStar = exports && exports.__exportStar || function(m, exports2) {
      for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports2, p)) __createBinding(exports2, m, p);
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Game = void 0;
    exports.moves = moves;
    exports.status = status;
    exports.getFen = getFen;
    exports.move = move;
    exports.aiMove = aiMove;
    exports.ai = ai;
    var Board_1 = require_Board();
    var MoveGenerator_1 = require_MoveGenerator();
    var AttackDetector_1 = require_AttackDetector();
    var fen_1 = require_fen();
    var conversion_1 = require_conversion();
    var TranspositionTable_1 = require_TranspositionTable();
    var APIAdapter_1 = require_APIAdapter();
    var AIEngine_1 = require_AIEngine();
    __exportStar(require_types(), exports);
    var Game2 = class {
      board;
      history = [];
      aiEngine;
      /**
       * Create a new game
       *
       * @param configuration - Optional board configuration (JSON object, FEN string, or undefined for new game)
       */
      constructor(configuration) {
        this.aiEngine = new AIEngine_1.AIEngine();
        if (!configuration) {
          this.board = (0, Board_1.createStartingBoard)();
        } else if (typeof configuration === "string") {
          (0, fen_1.validateFEN)(configuration);
          this.board = (0, fen_1.parseFEN)(configuration);
        } else {
          this.board = (0, APIAdapter_1.configToBoard)(configuration);
        }
      }
      /**
       * Make a move
       *
       * @param from - From square (case-insensitive, e.g., 'E2' or 'e2')
       * @param to - To square (case-insensitive, e.g., 'E4' or 'e4')
       * @returns Board configuration after the move
       */
      move(from, to) {
        const fromNorm = (0, APIAdapter_1.normalizeSquare)(from);
        const toNorm = (0, APIAdapter_1.normalizeSquare)(to);
        const fromIndex = (0, conversion_1.squareToIndex)(fromNorm);
        const toIndex = (0, conversion_1.squareToIndex)(toNorm);
        const legalMoves = (0, MoveGenerator_1.generateLegalMoves)(this.board);
        const move2 = legalMoves.find((m) => m.from === fromIndex && m.to === toIndex);
        if (!move2) {
          throw new Error(`Invalid move from ${fromNorm} to ${toNorm}`);
        }
        const historyEntry = { [fromNorm]: toNorm };
        this.history.push(historyEntry);
        (0, MoveGenerator_1.applyMoveComplete)(this.board, move2);
        return (0, APIAdapter_1.boardToConfig)(this.board);
      }
      /**
       * Get all legal moves, optionally filtered by from-square
       *
       * @param from - Optional from square to filter moves
       * @returns Map of from-squares to array of to-squares
       */
      moves(from) {
        if (from) {
          const fromNorm = (0, APIAdapter_1.normalizeSquare)(from);
          const fromIndex = (0, conversion_1.squareToIndex)(fromNorm);
          const pieceMoves = (0, MoveGenerator_1.getMovesForPiece)(this.board, fromIndex);
          const toSquares = (0, APIAdapter_1.movesFromSquare)(pieceMoves, fromIndex);
          return { [fromNorm]: toSquares };
        } else {
          const allMoves = (0, MoveGenerator_1.generateLegalMoves)(this.board);
          return (0, APIAdapter_1.movesToMap)(allMoves);
        }
      }
      /**
       * Set a piece on a square
       *
       * @param square - Square to place piece (case-insensitive)
       * @param piece - Piece symbol (K, Q, R, B, N, P, k, q, r, b, n, p)
       */
      setPiece(square, piece) {
        const squareNorm = (0, APIAdapter_1.normalizeSquare)(square);
        const squareIndex = (0, conversion_1.squareToIndex)(squareNorm);
        const pieceEnum = (0, APIAdapter_1.symbolToPiece)(piece);
        (0, Board_1.setPiece)(this.board, squareIndex, pieceEnum);
      }
      /**
       * Remove a piece from a square
       *
       * @param square - Square to remove piece from (case-insensitive)
       */
      removePiece(square) {
        const squareNorm = (0, APIAdapter_1.normalizeSquare)(square);
        const squareIndex = (0, conversion_1.squareToIndex)(squareNorm);
        (0, Board_1.removePiece)(this.board, squareIndex);
      }
      /**
       * Get move history
       *
       * @returns Array of history entries with board state after each move
       */
      getHistory() {
        const result = [];
        const startingBoard = typeof this.board === "string" ? (0, fen_1.parseFEN)(this.board) : (0, Board_1.createStartingBoard)();
        const tempBoard = (0, Board_1.copyBoard)(startingBoard);
        for (const move2 of this.history) {
          const [from, to] = Object.entries(move2)[0];
          const fromIndex = (0, conversion_1.squareToIndex)(from);
          const toIndex = (0, conversion_1.squareToIndex)(to);
          const legalMoves = (0, MoveGenerator_1.generateLegalMoves)(tempBoard);
          const matchingMove = legalMoves.find((m) => m.from === fromIndex && m.to === toIndex);
          if (matchingMove) {
            (0, MoveGenerator_1.applyMoveComplete)(tempBoard, matchingMove);
            const config = (0, APIAdapter_1.boardToConfig)(tempBoard);
            result.push({ ...config, move: move2 });
          }
        }
        return result;
      }
      /**
       * Export current board state as JSON configuration
       *
       * @returns Board configuration object
       */
      exportJson() {
        const cfg = (0, APIAdapter_1.boardToConfig)(this.board);
        this.updateConfigStatusFromBoard(this.board, cfg);
        return cfg;
      }
      /**
       * Export current board state as FEN string
       *
       * @returns FEN string
       */
      exportFEN() {
        return (0, fen_1.toFEN)(this.board);
      }
      /**
       * Print board to console (Unicode chess pieces)
       */
      printToConsole() {
        process.stdout.write("\n");
        for (let rank = 7; rank >= 0; rank--) {
          process.stdout.write(`${rank + 1}`);
          for (let file = 0; file < 8; file++) {
            const index = rank * 8 + file;
            const piece = this.board.mailbox[index];
            const isWhiteSquare = (rank + file) % 2 === 0;
            const symbol = pieceToUnicode(piece, isWhiteSquare);
            process.stdout.write(symbol);
          }
          process.stdout.write("\n");
        }
        process.stdout.write(" ABCDEFGH\n");
      }
      /**
       * Make an AI move (v1 compatible - returns only the move)
       *
       * @deprecated Use `ai()` instead. This method will be removed in v3.0.0.
       * @param level - AI level (1-5, default 3)
       * @returns The played move object (e.g., {"E2": "E4"})
       */
      aiMove(level = 3) {
        if (level < 1 || level > 5) {
          throw new Error("AI level must be between 1 and 5");
        }
        const ttSizeMB = (0, TranspositionTable_1.getRecommendedTTSize)(level);
        const bestMove = this.aiEngine.findBestMove(this.board, level, ttSizeMB);
        if (!bestMove) {
          throw new Error("Game is already finished");
        }
        const fromSquare = (0, conversion_1.indexToSquare)(bestMove.from);
        const toSquare = (0, conversion_1.indexToSquare)(bestMove.to);
        const historyEntry = { [fromSquare]: toSquare };
        this.history.push(historyEntry);
        (0, MoveGenerator_1.applyMoveComplete)(this.board, bestMove);
        return historyEntry;
      }
      /**
       * Make an AI move and return both move and board state
       *
       * @param options - Optional configuration object
       * @param options.level - AI difficulty level (1-5, default: 3). Values > 5 are clamped to 5.
       * @param options.play - Whether to apply the move to the game (default: true). If false, only returns the move without modifying game state.
       * @param options.ttSizeMB - Transposition table size in MB (0 to disable, min 0.25 MB). Default: auto-scaled by level (e.g., level 3: 2 MB Node.js, 1 MB browser)
       * @param options.randomness - Centipawn threshold for move variety. The engine picks randomly
       *   among all moves scoring within this many centipawns of the best move.
       *   Makes the engine less predictable without playing blunders.
       *   Default: 0 (fully deterministic). Set to a positive value for variety.
       *
       *   Reference values:
       *     0   – fully deterministic (default; same position always plays the same move)
       *     10  – very subtle (only nearly-identical moves ever swap)
       *     30  – slight variety (moves within ~½ pawn of best may vary)
       *     80  – noticeable (moves within ~1½ pawns of best may vary; fun casual play)
       *     200 – chaotic (may play obviously weaker moves; not recommended)
       * @returns Object containing the move and board configuration (current state if play=false, updated state if play=true)
       */
      ai(options = {}) {
        const requestedLevel = options.level ?? 3;
        const level = Math.max(1, Math.min(5, requestedLevel));
        const play = options.play ?? true;
        const analysis = options.analysis ?? false;
        const defaultSize = (0, TranspositionTable_1.getRecommendedTTSize)(level);
        const ttSizeMB = options.ttSizeMB === 0 ? 0 : Math.max(0.25, options.ttSizeMB ?? defaultSize);
        if (requestedLevel < 1 || requestedLevel > 5) {
          throw new Error("AI level must be between 1 and 5");
        }
        if (options.depth) {
          const d = options.depth;
          if (d.base !== void 0 && (!Number.isInteger(d.base) || d.base < 1)) {
            throw new Error("depth.base must be an integer > 0");
          }
          if (d.extended !== void 0 && (!Number.isInteger(d.extended) || d.extended < 0 || d.extended > 3)) {
            throw new Error("depth.extended must be an integer between 0 and 3");
          }
          if (d.quiescence !== void 0 && (!Number.isInteger(d.quiescence) || d.quiescence < 0)) {
            throw new Error("depth.quiescence must be an integer >= 0");
          }
          if (d.check !== void 0 && typeof d.check !== "boolean") {
            throw new Error("depth.check must be a boolean");
          }
        }
        if (options.randomness !== void 0) {
          if (typeof options.randomness !== "number" || !isFinite(options.randomness) || options.randomness < 0) {
            throw new Error("randomness must be a non-negative number");
          }
        }
        const searchResult = analysis ? this.aiEngine.findBestMoveDetailed(this.board, { level, ttSizeMB, depth: options.depth, analysis: true, randomness: options.randomness }) : null;
        const bestMove = searchResult ? searchResult.move : this.aiEngine.findBestMove(this.board, level, ttSizeMB, options.depth, options.randomness);
        if (!bestMove) {
          throw new Error("Game is already finished");
        }
        const fromSquare = (0, conversion_1.indexToSquare)(bestMove.from);
        const toSquare = (0, conversion_1.indexToSquare)(bestMove.to);
        const historyEntry = { [fromSquare]: toSquare };
        const analysisFields = analysis && searchResult?.scoredMoves ? {
          analysis: searchResult.scoredMoves.map(({ move: move2, score }) => {
            const from = (0, conversion_1.indexToSquare)(move2.from);
            const to = (0, conversion_1.indexToSquare)(move2.to);
            const historyMove = { [from]: to };
            return { move: historyMove, score };
          }),
          depth: searchResult.depth,
          nodesSearched: searchResult.nodesSearched,
          bestScore: searchResult.score
        } : void 0;
        if (!play) {
          const cfg2 = (0, APIAdapter_1.boardToConfig)(this.board);
          this.updateConfigStatusFromBoard(this.board, cfg2);
          return { move: historyEntry, board: cfg2, ...analysisFields ?? {} };
        }
        this.history.push(historyEntry);
        (0, MoveGenerator_1.applyMoveComplete)(this.board, bestMove);
        const cfg = (0, APIAdapter_1.boardToConfig)(this.board);
        this.updateConfigStatusFromBoard(this.board, cfg);
        return {
          move: historyEntry,
          board: cfg,
          ...analysisFields ?? {}
        };
      }
      updateConfigStatusFromBoard(board, cfg) {
        const inCheck = (0, AttackDetector_1.isKingInCheck)(board);
        const moves2 = (0, MoveGenerator_1.generateLegalMoves)(board);
        const isMate = inCheck && moves2.length === 0;
        const isStalemate = !inCheck && moves2.length === 0;
        cfg.check = inCheck;
        cfg.checkMate = isMate;
        cfg.staleMate = isStalemate;
        cfg.isFinished = isMate || isStalemate;
      }
    };
    exports.Game = Game2;
    function pieceToUnicode(piece, isWhiteSquare) {
      const symbols = {
        0: isWhiteSquare ? "\u2588" : "\u2591",
        // EMPTY - filled/light block
        1: "\u2659",
        // WHITE_PAWN ♙
        2: "\u2658",
        // WHITE_KNIGHT ♘
        3: "\u2657",
        // WHITE_BISHOP ♗
        4: "\u2656",
        // WHITE_ROOK ♖
        5: "\u2655",
        // WHITE_QUEEN ♕
        6: "\u2654",
        // WHITE_KING ♔
        7: "\u265F",
        // BLACK_PAWN ♟
        8: "\u265E",
        // BLACK_KNIGHT ♞
        9: "\u265D",
        // BLACK_BISHOP ♝
        10: "\u265C",
        // BLACK_ROOK ♜
        11: "\u265B",
        // BLACK_QUEEN ♛
        12: "\u265A"
        // BLACK_KING ♚
      };
      return symbols[piece] || (isWhiteSquare ? "\u2588" : "\u2591");
    }
    function moves(config) {
      const game2 = new Game2(config);
      return game2.moves();
    }
    function status(config) {
      const game2 = new Game2(config);
      return game2.exportJson();
    }
    function getFen(config) {
      const game2 = new Game2(config);
      return game2.exportFEN();
    }
    function move(config, from, to) {
      const game2 = new Game2(config);
      return game2.move(from, to);
    }
    function aiMove(config, level = 3) {
      const game2 = new Game2(config);
      return game2.aiMove(level);
    }
    function ai(config, options = {}) {
      const game2 = new Game2(config);
      return game2.ai(options);
    }
  }
});

// src/constants.js
var MODULE_ID = "fbl-chess-minigame";
var SOCKET = `module.${MODULE_ID}`;
var FLAGS = Object.freeze({
  KIND: "kind",
  GAME: "game",
  FOLDER: "folder"
});
var DOCUMENT_KIND = "chess-game";
var FOLDER_NAME = "Chess Games";
var GAME_STATUS = Object.freeze({
  WAITING: "waiting",
  ACTIVE: "active",
  FINISHED: "finished",
  ARCHIVED: "archived"
});
var GAME_RESULT = Object.freeze({
  WHITE: "white",
  BLACK: "black",
  DRAW: "draw"
});
var GAME_MODE = Object.freeze({
  PLAYER_VS_PLAYER: "player-vs-player",
  PLAYER_VS_AI: "player-vs-ai"
});
var AI_USER_ID = "__FBL_CHESS_AI__";
var RESULT_REASON = Object.freeze({
  CHECKMATE: "checkmate",
  STALEMATE: "stalemate",
  RESIGNATION: "resignation",
  AGREEMENT: "agreement",
  MANUAL: "manual",
  FIFTY_MOVE: "fifty-move-rule",
  THREEFOLD_REPETITION: "threefold-repetition",
  TIMEOUT: "timeout"
});
var CREATE_PERMISSION = Object.freeze({
  GM_ONLY: "gm-only",
  PARTICIPANTS: "participants",
  ANYONE: "anyone"
});
var COLORS = Object.freeze({
  WHITE: "white",
  BLACK: "black"
});
var PROMOTION_PIECES = Object.freeze(["Q", "R", "B", "N"]);
var FILES = Object.freeze(["A", "B", "C", "D", "E", "F", "G", "H"]);
var RANKS = Object.freeze(["1", "2", "3", "4", "5", "6", "7", "8"]);
var OWNERSHIP = Object.freeze({
  NONE: 0,
  LIMITED: 1,
  OBSERVER: 2,
  OWNER: 3
});
var BOARD_THEMES = Object.freeze({
  CLASSIC: "classic",
  GREEN: "green",
  ASH: "ash"
});
var CLOCK_PRESETS = Object.freeze({
  NONE: "none",
  RAPID_5: "300000:0",
  RAPID_10: "600000:0",
  RAPID_15_10: "900000:10000",
  CLASSICAL_30: "1800000:0",
  CUSTOM: "custom"
});
var SETTINGS = Object.freeze({
  CHAT_NOTIFICATIONS: "chatNotifications",
  CREATE_PERMISSION: "createPermission",
  ALLOW_SPECTATORS_DEFAULT: "allowSpectatorsDefault",
  BOARD_THEME: "boardTheme",
  AI_DELAY_MS: "aiDelayMs",
  PIECE_IMAGES: "pieceImages",
  SOUND_SETTINGS: "soundSettings"
});

// src/apps/BaseApplication.js
var { ApplicationV2, HandlebarsApplicationMixin } = foundry.applications.api;
var BaseApplication = class extends HandlebarsApplicationMixin(ApplicationV2) {
  async refresh() {
    return this.render({ force: true });
  }
};

// src/apps/ChessAppRegistry.js
var ChessAppRegistry = class {
  static lobby = null;
  static boards = /* @__PURE__ */ new Map();
  static #pendingGameIds = /* @__PURE__ */ new Set();
  static #pendingAll = false;
  static #renderScheduled = false;
  static setLobby(app) {
    this.lobby = app;
  }
  static getLobby() {
    return this.lobby ?? null;
  }
  static deleteLobby(app) {
    if (this.lobby === app) this.lobby = null;
  }
  static setBoard(gameId, app) {
    this.boards.set(gameId, app);
  }
  static deleteBoard(gameId, app) {
    if (this.boards.get(gameId) === app) this.boards.delete(gameId);
  }
  static getBoard(gameId) {
    return this.boards.get(gameId) ?? null;
  }
  static isBoardOpen(gameId) {
    return this.boards.has(gameId);
  }
  static requestRender(gameId = null) {
    if (gameId) this.#pendingGameIds.add(gameId);
    else this.#pendingAll = true;
    if (this.#renderScheduled) return;
    this.#renderScheduled = true;
    globalThis.requestAnimationFrame?.(() => this.#flushRenderQueue()) ?? setTimeout(() => this.#flushRenderQueue(), 0);
  }
  static renderAll(gameId = null) {
    this.requestRender(gameId);
  }
  static #safeRender(app) {
    if (!app) return;
    Promise.resolve(app.render({ force: true })).catch((error) => console.debug(`${MODULE_ID} | Window refresh skipped`, error));
  }
  static #flushRenderQueue() {
    this.#renderScheduled = false;
    const renderAllBoards = this.#pendingAll;
    const gameIds = Array.from(this.#pendingGameIds);
    this.#pendingAll = false;
    this.#pendingGameIds.clear();
    this.#safeRender(this.lobby);
    if (renderAllBoards) {
      for (const app of this.boards.values()) this.#safeRender(app);
      return;
    }
    for (const gameId of gameIds) this.#safeRender(this.boards.get(gameId));
  }
};

// src/ui/ChessPieceSvg.js
var PIECE_IMAGE_CODES = Object.freeze(["K", "Q", "R", "B", "N", "P", "k", "q", "r", "b", "n", "p"]);
var PIECE_IMAGE_LABELS = Object.freeze({
  K: "\u0411\u0435\u043B\u044B\u0439 \u043A\u043E\u0440\u043E\u043B\u044C",
  Q: "\u0411\u0435\u043B\u044B\u0439 \u0444\u0435\u0440\u0437\u044C",
  R: "\u0411\u0435\u043B\u0430\u044F \u043B\u0430\u0434\u044C\u044F",
  B: "\u0411\u0435\u043B\u044B\u0439 \u0441\u043B\u043E\u043D",
  N: "\u0411\u0435\u043B\u044B\u0439 \u043A\u043E\u043D\u044C",
  P: "\u0411\u0435\u043B\u0430\u044F \u043F\u0435\u0448\u043A\u0430",
  k: "\u0427\u0451\u0440\u043D\u044B\u0439 \u043A\u043E\u0440\u043E\u043B\u044C",
  q: "\u0427\u0451\u0440\u043D\u044B\u0439 \u0444\u0435\u0440\u0437\u044C",
  r: "\u0427\u0451\u0440\u043D\u0430\u044F \u043B\u0430\u0434\u044C\u044F",
  b: "\u0427\u0451\u0440\u043D\u044B\u0439 \u0441\u043B\u043E\u043D",
  n: "\u0427\u0451\u0440\u043D\u044B\u0439 \u043A\u043E\u043D\u044C",
  p: "\u0427\u0451\u0440\u043D\u0430\u044F \u043F\u0435\u0448\u043A\u0430"
});
var CHESS_SVG = Object.freeze({
  "fa-chess-king": {
    viewBox: "0 0 448 512",
    path: "M224 0c17.7 0 32 14.3 32 32l0 16 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 48 152 0c22.1 0 40 17.9 40 40c0 5.3-1 10.5-3.1 15.4L368 400 80 400 3.1 215.4C1 210.5 0 205.3 0 200c0-22.1 17.9-40 40-40l152 0 0-48-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-16c0-17.7 14.3-32 32-32zM38.6 473.4L80 432l288 0 41.4 41.4c4.2 4.2 6.6 10 6.6 16c0 12.5-10.1 22.6-22.6 22.6L54.6 512C42.1 512 32 501.9 32 489.4c0-6 2.4-11.8 6.6-16z"
  },
  "fa-chess-queen": {
    viewBox: "0 0 512 512",
    path: "M256 0a56 56 0 1 1 0 112A56 56 0 1 1 256 0zM134.1 143.8c3.3-13 15-23.8 30.2-23.8c12.3 0 22.6 7.2 27.7 17c12 23.2 36.2 39 64 39s52-15.8 64-39c5.1-9.8 15.4-17 27.7-17c15.3 0 27 10.8 30.2 23.8c7 27.8 32.2 48.3 62.1 48.3c10.8 0 21-2.7 29.8-7.4c8.4-4.4 18.9-4.5 27.6 .9c13 8 17.1 25 9.2 38L399.7 400 384 400l-40.4 0-175.1 0L128 400l-15.7 0L5.4 223.6c-7.9-13-3.8-30 9.2-38c8.7-5.3 19.2-5.3 27.6-.9c8.9 4.7 19 7.4 29.8 7.4c29.9 0 55.1-20.5 62.1-48.3zM256 224s0 0 0 0s0 0 0 0s0 0 0 0zM112 432l288 0 41.4 41.4c4.2 4.2 6.6 10 6.6 16c0 12.5-10.1 22.6-22.6 22.6L86.6 512C74.1 512 64 501.9 64 489.4c0-6 2.4-11.8 6.6-16L112 432z"
  },
  "fa-chess-rook": {
    viewBox: "0 0 448 512",
    path: "M32 192L32 48c0-8.8 7.2-16 16-16l64 0c8.8 0 16 7.2 16 16l0 40c0 4.4 3.6 8 8 8l32 0c4.4 0 8-3.6 8-8l0-40c0-8.8 7.2-16 16-16l64 0c8.8 0 16 7.2 16 16l0 40c0 4.4 3.6 8 8 8l32 0c4.4 0 8-3.6 8-8l0-40c0-8.8 7.2-16 16-16l64 0c8.8 0 16 7.2 16 16l0 144c0 10.1-4.7 19.6-12.8 25.6L352 256l16 144L80 400 96 256 44.8 217.6C36.7 211.6 32 202.1 32 192zm176 96l32 0c8.8 0 16-7.2 16-16l0-48c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 48c0 8.8 7.2 16 16 16zM22.6 473.4L64 432l320 0 41.4 41.4c4.2 4.2 6.6 10 6.6 16c0 12.5-10.1 22.6-22.6 22.6L38.6 512C26.1 512 16 501.9 16 489.4c0-6 2.4-11.8 6.6-16z"
  },
  "fa-chess-bishop": {
    viewBox: "0 0 320 512",
    path: "M128 0C110.3 0 96 14.3 96 32c0 16.1 11.9 29.4 27.4 31.7C78.4 106.8 8 190 8 288c0 47.4 30.8 72.3 56 84.7L64 400l192 0 0-27.3c25.2-12.5 56-37.4 56-84.7c0-37.3-10.2-72.4-25.3-104.1l-99.4 99.4c-6.2 6.2-16.4 6.2-22.6 0s-6.2-16.4 0-22.6L270.8 154.6c-23.2-38.1-51.8-69.5-74.2-90.9C212.1 61.4 224 48.1 224 32c0-17.7-14.3-32-32-32L128 0zM48 432L6.6 473.4c-4.2 4.2-6.6 10-6.6 16C0 501.9 10.1 512 22.6 512l274.7 0c12.5 0 22.6-10.1 22.6-22.6c0-6-2.4-11.8-6.6-16L272 432 48 432z"
  },
  "fa-chess-knight": {
    viewBox: "0 0 448 512",
    path: "M96 48L82.7 61.3C70.7 73.3 64 89.5 64 106.5l0 132.4c0 10.7 5.3 20.7 14.2 26.6l10.6 7c14.3 9.6 32.7 10.7 48.1 3l3.2-1.6c2.6-1.3 5-2.8 7.3-4.5l49.4-37c6.6-5 15.7-5 22.3 0c10.2 7.7 9.9 23.1-.7 30.3L90.4 350C73.9 361.3 64 380 64 400l320 0 28.9-159c2.1-11.3 3.1-22.8 3.1-34.3l0-14.7C416 86 330 0 224 0L83.8 0C72.9 0 64 8.9 64 19.8c0 7.5 4.2 14.3 10.9 17.7L96 48zm24 68a20 20 0 1 1 40 0 20 20 0 1 1 -40 0zM22.6 473.4c-4.2 4.2-6.6 10-6.6 16C16 501.9 26.1 512 38.6 512l370.7 0c12.5 0 22.6-10.1 22.6-22.6c0-6-2.4-11.8-6.6-16L384 432 64 432 22.6 473.4z"
  },
  "fa-chess-pawn": {
    viewBox: "0 0 320 512",
    path: "M215.5 224c29.2-18.4 48.5-50.9 48.5-88c0-57.4-46.6-104-104-104S56 78.6 56 136c0 37.1 19.4 69.6 48.5 88L96 224c-17.7 0-32 14.3-32 32c0 16.5 12.5 30 28.5 31.8L80 400l160 0L227.5 287.8c16-1.8 28.5-15.3 28.5-31.8c0-17.7-14.3-32-32-32l-8.5 0zM22.6 473.4c-4.2 4.2-6.6 10-6.6 16C16 501.9 26.1 512 38.6 512l242.7 0c12.5 0 22.6-10.1 22.6-22.6c0-6-2.4-11.8-6.6-16L256 432 64 432 22.6 473.4z"
  }
});
function safeIcon(icon) {
  return CHESS_SVG[icon] ? icon : "fa-chess-pawn";
}
function escapeAttribute(value) {
  return String(value ?? "").replace(/[&<>'"]/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "'": "&#39;",
    '"': "&quot;"
  })[char]);
}
function getChessPieceImages() {
  try {
    const value = game.settings.get(MODULE_ID, SETTINGS.PIECE_IMAGES);
    return value && typeof value === "object" ? value : {};
  } catch (error) {
    return {};
  }
}
function normalizePieceImages(value) {
  const source = value && typeof value === "object" ? value : {};
  const clean = {};
  for (const code of PIECE_IMAGE_CODES) {
    const path = String(source[code] ?? "").trim();
    if (path) clean[code] = path;
  }
  return clean;
}
function pieceImagePath(piece, images = null) {
  const map = images ?? getChessPieceImages();
  return String(map?.[piece] ?? "").trim();
}
function squareIconTransform(viewBox) {
  const parts = String(viewBox ?? "").split(/\s+/).map(Number);
  const minX = Number.isFinite(parts[0]) ? parts[0] : 0;
  const minY = Number.isFinite(parts[1]) ? parts[1] : 0;
  const width = Number.isFinite(parts[2]) && parts[2] > 0 ? parts[2] : 512;
  const height = Number.isFinite(parts[3]) && parts[3] > 0 ? parts[3] : 512;
  const size = Math.max(width, height, 512);
  const offsetX = (size - width) / 2 - minX;
  const offsetY = (size - height) / 2 - minY;
  return { size, offsetX, offsetY };
}
function chessPieceSvg(icon, className = "fcm-piece-svg") {
  const data = CHESS_SVG[safeIcon(icon)];
  const { size, offsetX, offsetY } = squareIconTransform(data.viewBox);
  const transform = offsetX || offsetY ? ` transform="translate(${offsetX} ${offsetY})"` : "";
  return `<svg class="${escapeAttribute(className)}" viewBox="0 0 ${size} ${size}" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false"><g${transform}><path d="${data.path}"></path></g></svg>`;
}
function createChessPieceSvgElement(icon, className = "fcm-piece-svg") {
  const data = CHESS_SVG[safeIcon(icon)];
  const { size, offsetX, offsetY } = squareIconTransform(data.viewBox);
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", className);
  svg.setAttribute("viewBox", `0 0 ${size} ${size}`);
  svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
  if (offsetX || offsetY) group.setAttribute("transform", `translate(${offsetX} ${offsetY})`);
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", data.path);
  group.appendChild(path);
  svg.appendChild(group);
  return svg;
}
function chessPieceArt(piece, icon, { className = "", size = "board", images = null } = {}) {
  const path = pieceImagePath(piece, images);
  const containerClass = ["fcm-piece-art", `fcm-piece-art-${size}`, className].filter(Boolean).join(" ");
  if (path) {
    return `<span class="${escapeAttribute(containerClass)} is-custom-image"><img class="fcm-piece-image" src="${escapeAttribute(path)}" draggable="false" alt=""></span>`;
  }
  return `<span class="${escapeAttribute(containerClass)} is-default-svg">${chessPieceSvg(icon, "fcm-piece-svg")}</span>`;
}
function createChessPieceArtElement(piece, icon, { className = "", size = "drag", images = null } = {}) {
  const path = pieceImagePath(piece, images);
  const box = document.createElement("span");
  box.className = ["fcm-piece-art", `fcm-piece-art-${size}`, className, path ? "is-custom-image" : "is-default-svg"].filter(Boolean).join(" ");
  if (path) {
    const img = document.createElement("img");
    img.className = "fcm-piece-image";
    img.src = path;
    img.draggable = false;
    img.alt = "";
    box.appendChild(img);
  } else {
    box.appendChild(createChessPieceSvgElement(icon, "fcm-piece-svg"));
  }
  return box;
}

// src/apps/ChessPromotionDialog.js
var ChessPromotionDialog = class extends BaseApplication {
  static DEFAULT_OPTIONS = {
    id: `${MODULE_ID}-promotion`,
    classes: [MODULE_ID, "chess-promotion"],
    window: {
      title: "\u041F\u0440\u0435\u0432\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043F\u0435\u0448\u043A\u0438",
      icon: "fa-solid fa-chess-pawn"
    },
    position: {
      width: 300,
      height: "auto"
    }
  };
  static PARTS = {
    body: {
      template: `modules/${MODULE_ID}/src/templates/promotion-dialog.hbs`
    }
  };
  static choose({ color }) {
    return new Promise((resolve) => {
      const app = new this({ color, resolve });
      app.render({ force: true });
    });
  }
  constructor({ color, resolve }) {
    super();
    this.color = color;
    this.resolve = resolve;
    this.resolved = false;
  }
  async _prepareContext(options) {
    const icon = (piece) => ({ Q: "fa-chess-queen", R: "fa-chess-rook", B: "fa-chess-bishop", N: "fa-chess-knight" })[piece] ?? "fa-chess-queen";
    const images = getChessPieceImages();
    return {
      pieces: PROMOTION_PIECES.map((piece) => {
        const code = this.color === "black" ? piece.toLowerCase() : piece;
        return {
          piece,
          svg: chessPieceArt(code, icon(piece), { size: "promotion", images })
        };
      })
    };
  }
  _onRender(context, options) {
    super._onRender(context, options);
    for (const button of this.element.querySelectorAll("[data-promotion]")) {
      button.addEventListener("click", () => this.#finish(button.dataset.promotion));
    }
  }
  async close(options) {
    if (!this.resolved) this.#finish(null, false);
    return super.close(options);
  }
  #finish(piece, close = true) {
    if (this.resolved) return;
    this.resolved = true;
    this.resolve(piece);
    if (close) this.close();
  }
};

// src/apps/ChessFenRestoreDialog.js
var ChessFenRestoreDialog = class extends BaseApplication {
  static DEFAULT_OPTIONS = {
    id: `${MODULE_ID}-fen-restore`,
    classes: [MODULE_ID, "chess-fen-restore"],
    window: {
      title: "\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 FEN",
      icon: "fa-solid fa-wrench"
    },
    position: {
      width: 520,
      height: "auto"
    }
  };
  static PARTS = {
    body: {
      template: `modules/${MODULE_ID}/src/templates/fen-restore-dialog.hbs`
    }
  };
  static prompt({ currentFen = "" } = {}) {
    return new Promise((resolve) => {
      const app = new this({ currentFen, resolve });
      app.render({ force: true });
    });
  }
  constructor({ currentFen, resolve }) {
    super();
    this.currentFen = currentFen ?? "";
    this.resolve = resolve;
    this.resolved = false;
  }
  async _prepareContext(options) {
    return { currentFen: this.currentFen };
  }
  _onRender(context, options) {
    super._onRender(context, options);
    const form = this.element.querySelector("form");
    form?.addEventListener("submit", (event) => {
      event.preventDefault();
      const fen = String(form.querySelector('[name="fen"]')?.value ?? "").trim();
      this.#finish(fen || null);
    });
    this.element.querySelector('[data-action="cancel"]')?.addEventListener("click", () => this.#finish(null));
  }
  async close(options) {
    if (!this.resolved) this.#finish(null, false);
    return super.close(options);
  }
  #finish(value, close = true) {
    if (this.resolved) return;
    this.resolved = true;
    this.resolve(value);
    if (close) this.close();
  }
};

// src/utils.js
function notifyError(error) {
  const message = error instanceof Error ? error.message : String(error ?? "Unknown error");
  console.error(`${MODULE_ID} |`, error);
  ui.notifications?.error(message);
}
function randomId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return foundry.utils.randomID(16);
}
function now() {
  return Date.now();
}
function userName(userId) {
  if (!userId) return "\u2014";
  if (userId === AI_USER_ID) return "\u041A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440";
  return game.users.get(userId)?.name ?? userId;
}
function playerName(chessGame, color) {
  const side = color === "black" ? "black" : "white";
  const stored = side === "white" ? chessGame?.whiteDisplayName : chessGame?.blackDisplayName;
  const clean = String(stored ?? "").trim();
  if (clean) return clean;
  return userName(side === "white" ? chessGame?.whiteUserId : chessGame?.blackUserId);
}
function moveActorName(chessGame, move) {
  if (move?.color === "white" || move?.color === "black") return playerName(chessGame, move.color);
  return userName(move?.userId);
}
function isPrimaryGm() {
  const activeGms = game.users.filter((u) => u.active && u.isGM).sort((a, b) => String(a.id).localeCompare(String(b.id)));
  return Boolean(game.user?.isGM && activeGms[0]?.id === game.user.id);
}
function duplicateData(data) {
  return foundry.utils.deepClone(data);
}
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>'"]/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "'": "&#39;",
    '"': "&quot;"
  })[char]);
}
function getSetting(key, fallback = null) {
  try {
    return game.settings.get(MODULE_ID, key);
  } catch (error) {
    console.warn(`${MODULE_ID} | Failed to read setting ${key}`, error);
    return fallback;
  }
}
async function confirmDialog({ title, content, defaultYes = false } = {}) {
  if (globalThis.Dialog?.confirm) {
    try {
      return Dialog.confirm({
        title: title ?? "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435",
        content: content ?? "<p>\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435?</p>",
        yes: () => true,
        no: () => false,
        defaultYes
      });
    } catch (error) {
      console.warn(`${MODULE_ID} | Dialog.confirm failed, falling back to browser confirm`, error);
    }
  }
  return globalThis.confirm?.(String(title ?? "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435?")) ?? false;
}
async function copyToClipboard(text) {
  const value = String(text ?? "");
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value);
    return true;
  }
  const textarea = document.createElement("textarea");
  textarea.value = value;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  try {
    return document.execCommand("copy");
  } finally {
    textarea.remove();
  }
}

// src/apps/ChessPieceImagesDialog.js
var ChessPieceImagesDialog = class extends BaseApplication {
  static DEFAULT_OPTIONS = {
    id: `${MODULE_ID}-piece-images`,
    classes: [MODULE_ID, "chess-piece-images-app"],
    window: {
      title: "\u0418\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u044F \u0448\u0430\u0445\u043C\u0430\u0442\u043D\u044B\u0445 \u0444\u0438\u0433\u0443\u0440",
      icon: "fa-solid fa-image",
      resizable: true
    },
    position: {
      width: 720,
      height: 640
    }
  };
  static PARTS = {
    body: {
      template: `modules/${MODULE_ID}/src/templates/piece-images-dialog.hbs`
    }
  };
  async _prepareContext(options) {
    const images = getChessPieceImages();
    const rows = PIECE_IMAGE_CODES.map((piece) => ({
      piece,
      label: PIECE_IMAGE_LABELS[piece] ?? piece,
      path: images[piece] ?? "",
      preview: chessPieceArt(piece, this.#defaultIcon(piece), { size: "settings-preview", images })
    }));
    return { isGm: Boolean(game.user?.isGM), rows };
  }
  _onRender(context, options) {
    super._onRender(context, options);
    this.element.querySelector("form")?.addEventListener("submit", (event) => this.#save(event));
    this.element.querySelector('[data-action="close"]')?.addEventListener("click", () => this.close());
    this.element.querySelector('[data-action="reset"]')?.addEventListener("click", () => this.#reset());
    for (const button of this.element.querySelectorAll("[data-browse-piece]")) {
      button.addEventListener("click", (event) => this.#browse(event));
    }
    for (const button of this.element.querySelectorAll("[data-clear-piece]")) {
      button.addEventListener("click", (event) => this.#clear(event));
    }
    for (const input of this.element.querySelectorAll("[data-piece-image-input]")) {
      input.addEventListener("input", () => this.#updatePreview(input));
    }
  }
  async #save(event) {
    event.preventDefault();
    if (!game.user?.isGM) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const raw = {};
    for (const piece of PIECE_IMAGE_CODES) raw[piece] = String(data.get(piece) ?? "").trim();
    try {
      await game.settings.set(MODULE_ID, SETTINGS.PIECE_IMAGES, normalizePieceImages(raw));
      ChessAppRegistry.requestRender();
      ui.notifications?.info("\u0418\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u044F \u0448\u0430\u0445\u043C\u0430\u0442\u043D\u044B\u0445 \u0444\u0438\u0433\u0443\u0440 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u044B.");
      this.render({ force: true });
    } catch (error) {
      notifyError(error);
    }
  }
  async #reset() {
    if (!game.user?.isGM) return;
    const ok = await confirmDialog({
      title: "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u044F \u0444\u0438\u0433\u0443\u0440?",
      content: "<p>\u0412\u0441\u0435 \u043A\u0430\u0441\u0442\u043E\u043C\u043D\u044B\u0435 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u044F \u0431\u0443\u0434\u0443\u0442 \u043E\u0447\u0438\u0449\u0435\u043D\u044B. \u041F\u0430\u0440\u0442\u0438\u0438 \u0432\u0435\u0440\u043D\u0443\u0442\u0441\u044F \u043A \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u043D\u044B\u043C \u0438\u043A\u043E\u043D\u043A\u0430\u043C.</p>"
    });
    if (!ok) return;
    try {
      await game.settings.set(MODULE_ID, SETTINGS.PIECE_IMAGES, {});
      ChessAppRegistry.requestRender();
      this.render({ force: true });
    } catch (error) {
      notifyError(error);
    }
  }
  #browse(event) {
    event.preventDefault();
    if (!game.user?.isGM) return;
    const piece = event.currentTarget?.dataset?.browsePiece;
    const input = this.element.querySelector(`input[name="${piece}"]`);
    if (!input) return;
    if (!globalThis.FilePicker) {
      notifyError(new Error("FilePicker \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u0412\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043F\u0443\u0442\u044C \u043A \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u044E \u0432\u0440\u0443\u0447\u043D\u0443\u044E."));
      return;
    }
    const picker = new FilePicker({
      type: "image",
      current: String(input.value ?? ""),
      callback: (path) => {
        input.value = path;
        this.#updatePreview(input);
      }
    });
    picker.browse();
  }
  #clear(event) {
    event.preventDefault();
    const piece = event.currentTarget?.dataset?.clearPiece;
    const input = this.element.querySelector(`input[name="${piece}"]`);
    if (!input) return;
    input.value = "";
    this.#updatePreview(input);
  }
  #updatePreview(input) {
    const piece = input?.dataset?.pieceImageInput;
    const preview = this.element.querySelector(`[data-piece-preview="${piece}"]`);
    if (!piece || !preview) return;
    const images = { ...getChessPieceImages(), [piece]: String(input.value ?? "").trim() };
    preview.innerHTML = chessPieceArt(piece, this.#defaultIcon(piece), { size: "settings-preview", images });
  }
  #defaultIcon(piece) {
    const name = { K: "king", Q: "queen", R: "rook", B: "bishop", N: "knight", P: "pawn" }[String(piece).toUpperCase()] ?? "pawn";
    return `fa-chess-${name}`;
  }
};

// src/services/ChessSoundService.js
var CHESS_SOUND_EVENTS = Object.freeze([
  { key: "gameStart", label: "\u041D\u0430\u0447\u0430\u043B\u043E \u043F\u0430\u0440\u0442\u0438\u0438", defaultPath: `modules/${MODULE_ID}/assets/sounds/game-start.wav` },
  { key: "move", label: "\u041E\u0431\u044B\u0447\u043D\u044B\u0439 \u0445\u043E\u0434", defaultPath: `modules/${MODULE_ID}/assets/sounds/move.wav` },
  { key: "capture", label: "\u0412\u0437\u044F\u0442\u0438\u0435 \u0444\u0438\u0433\u0443\u0440\u044B", defaultPath: `modules/${MODULE_ID}/assets/sounds/capture.wav` },
  { key: "castle", label: "\u0420\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0430", defaultPath: `modules/${MODULE_ID}/assets/sounds/castle.wav` },
  { key: "promotion", label: "\u041F\u0440\u0435\u0432\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043F\u0435\u0448\u043A\u0438", defaultPath: `modules/${MODULE_ID}/assets/sounds/promotion.wav` },
  { key: "check", label: "\u0428\u0430\u0445", defaultPath: `modules/${MODULE_ID}/assets/sounds/check.wav` },
  { key: "checkmate", label: "\u041C\u0430\u0442 / \u043A\u043E\u043D\u0435\u0446 \u043F\u0430\u0440\u0442\u0438\u0438", defaultPath: `modules/${MODULE_ID}/assets/sounds/checkmate.wav` },
  { key: "drawOffer", label: "\u041F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u043D\u0438\u0447\u044C\u0435\u0439", defaultPath: `modules/${MODULE_ID}/assets/sounds/draw-offer.wav` },
  { key: "drawAccept", label: "\u041D\u0438\u0447\u044C\u044F \u043F\u0440\u0438\u043D\u044F\u0442\u0430", defaultPath: `modules/${MODULE_ID}/assets/sounds/draw-accept.wav` },
  { key: "drawDecline", label: "\u041D\u0438\u0447\u044C\u044F \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0430", defaultPath: `modules/${MODULE_ID}/assets/sounds/draw-decline.wav` },
  { key: "resign", label: "\u0421\u0434\u0430\u0447\u0430", defaultPath: `modules/${MODULE_ID}/assets/sounds/resign.wav` },
  { key: "undo", label: "\u041E\u0442\u043C\u0435\u043D\u0430 \u0445\u043E\u0434\u0430", defaultPath: `modules/${MODULE_ID}/assets/sounds/undo.wav` },
  { key: "fenRestore", label: "\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 FEN", defaultPath: `modules/${MODULE_ID}/assets/sounds/fen-restore.wav` },
  { key: "clockPause", label: "\u041F\u0430\u0443\u0437\u0430 \u0447\u0430\u0441\u043E\u0432", defaultPath: `modules/${MODULE_ID}/assets/sounds/clock-pause.wav` },
  { key: "clockResume", label: "\u0417\u0430\u043F\u0443\u0441\u043A \u0447\u0430\u0441\u043E\u0432", defaultPath: `modules/${MODULE_ID}/assets/sounds/clock-resume.wav` },
  { key: "timeout", label: "\u0424\u043B\u0430\u0433 \u0432\u0440\u0435\u043C\u0435\u043D\u0438", defaultPath: `modules/${MODULE_ID}/assets/sounds/timeout.wav` }
]);
var EVENTS_BY_KEY = new Map(CHESS_SOUND_EVENTS.map((event) => [event.key, event]));
var ChessSoundService = class {
  static defaultSettings() {
    return {
      enabled: true,
      volume: 0.55,
      events: Object.fromEntries(CHESS_SOUND_EVENTS.map((event) => [event.key, {
        enabled: true,
        path: ""
      }]))
    };
  }
  static normalize(value) {
    const defaults = this.defaultSettings();
    const source = value && typeof value === "object" ? value : {};
    const volume = Number(source.volume);
    const clean = {
      enabled: source.enabled !== false,
      volume: Number.isFinite(volume) ? Math.min(1, Math.max(0, volume)) : defaults.volume,
      events: {}
    };
    const rawEvents = source.events && typeof source.events === "object" ? source.events : {};
    for (const event of CHESS_SOUND_EVENTS) {
      const raw = rawEvents[event.key] && typeof rawEvents[event.key] === "object" ? rawEvents[event.key] : {};
      clean.events[event.key] = {
        enabled: raw.enabled !== false,
        path: String(raw.path ?? "").trim()
      };
    }
    return clean;
  }
  static settings() {
    try {
      return this.normalize(game.settings.get(MODULE_ID, SETTINGS.SOUND_SETTINGS));
    } catch (_error) {
      return this.defaultSettings();
    }
  }
  static rows() {
    const settings = this.settings();
    return CHESS_SOUND_EVENTS.map((event) => {
      const entry = settings.events[event.key] ?? { enabled: true, path: "" };
      return {
        key: event.key,
        label: event.label,
        enabled: entry.enabled !== false,
        path: entry.path ?? "",
        defaultPath: event.defaultPath,
        effectivePath: String(entry.path || event.defaultPath)
      };
    });
  }
  static soundEventForAction(action, chessGame = null) {
    if (!action) return null;
    if (action === "create-game" || action === "rematch-game" || action === "import-game") return "gameStart";
    if (action === "set-fen") return "fenRestore";
    if (action === "offer-draw") return "drawOffer";
    if (action === "accept-draw") return "drawAccept";
    if (action === "decline-draw") return "drawDecline";
    if (action === "resign") return "resign";
    if (action === "undo-last-move") return "undo";
    if (action === "pause-clock") return "clockPause";
    if (action === "resume-clock") return "clockResume";
    if (action === "make-move" || action === "make-ai-move") {
      const lastMove = [...chessGame?.history ?? []].reverse().find((move) => move && !move.manual);
      if (chessGame?.resultReason === "timeout") return "timeout";
      if (chessGame?.checkMate) return "checkmate";
      if (chessGame?.check) return "check";
      if (lastMove?.promotion) return "promotion";
      if (lastMove?.castle) return "castle";
      if (lastMove?.capture || lastMove?.capturedPiece) return "capture";
      return "move";
    }
    if (action === "check-clock-flags") return "timeout";
    return null;
  }
  static async playForAction(action, chessGame = null) {
    const eventKey = this.soundEventForAction(action, chessGame);
    if (!eventKey) return false;
    return this.playEvent(eventKey);
  }
  static async playEvent(eventKey, options = {}) {
    const definition = EVENTS_BY_KEY.get(eventKey);
    if (!definition) return false;
    const settings = this.settings();
    const entry = settings.events[eventKey] ?? { enabled: true, path: "" };
    if (!options.force && (!settings.enabled || entry.enabled === false)) return false;
    const src = String(options.path || entry.path || definition.defaultPath || "").trim();
    if (!src) return false;
    const volume = Number.isFinite(Number(options.volume)) ? Math.min(1, Math.max(0, Number(options.volume))) : settings.volume;
    try {
      if (globalThis.AudioHelper?.play) {
        await globalThis.AudioHelper.play({ src, volume, autoplay: true, loop: false }, false);
        return true;
      }
      const audio = new Audio(src);
      audio.volume = volume;
      await audio.play();
      return true;
    } catch (error) {
      console.warn(`${MODULE_ID} | Failed to play chess sound ${eventKey}: ${src}`, error);
      return false;
    }
  }
  static async playPath(path, volume = null) {
    const src = String(path ?? "").trim();
    if (!src) return false;
    return this.playEvent("move", { force: true, path: src, volume });
  }
};

// src/apps/ChessSoundSettingsDialog.js
var ChessSoundSettingsDialog = class extends BaseApplication {
  static DEFAULT_OPTIONS = {
    id: `${MODULE_ID}-sound-settings`,
    classes: [MODULE_ID, "chess-sound-settings-app"],
    window: {
      title: "\u0417\u0432\u0443\u043A\u0438 \u0448\u0430\u0445\u043C\u0430\u0442",
      icon: "fa-solid fa-volume-high",
      resizable: true
    },
    position: {
      width: 780,
      height: 650
    }
  };
  static PARTS = {
    body: {
      template: `modules/${MODULE_ID}/src/templates/sound-settings-dialog.hbs`
    }
  };
  async _prepareContext(options) {
    const settings = ChessSoundService.settings();
    return {
      isGm: Boolean(game.user?.isGM),
      enabled: settings.enabled,
      volume: settings.volume,
      volumePercent: Math.round(settings.volume * 100),
      rows: ChessSoundService.rows()
    };
  }
  _onRender(context, options) {
    super._onRender(context, options);
    this.element.querySelector("form")?.addEventListener("submit", (event) => this.#save(event));
    this.element.querySelector('[data-action="close"]')?.addEventListener("click", () => this.close());
    this.element.querySelector('[data-action="reset"]')?.addEventListener("click", () => this.#reset());
    const volume = this.element.querySelector('[name="volume"]');
    volume?.addEventListener("input", () => this.#updateVolumeLabel());
    for (const button of this.element.querySelectorAll("[data-browse-sound]")) {
      button.addEventListener("click", (event) => this.#browse(event));
    }
    for (const button of this.element.querySelectorAll("[data-clear-sound]")) {
      button.addEventListener("click", (event) => this.#clear(event));
    }
    for (const button of this.element.querySelectorAll("[data-test-sound]")) {
      button.addEventListener("click", (event) => this.#test(event));
    }
  }
  async #save(event) {
    event.preventDefault();
    if (!game.user?.isGM) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const raw = {
      enabled: data.get("enabled") === "on",
      volume: Number(data.get("volume")) / 100,
      events: {}
    };
    for (const row of ChessSoundService.rows()) {
      raw.events[row.key] = {
        enabled: data.get(`${row.key}.enabled`) === "on",
        path: String(data.get(`${row.key}.path`) ?? "").trim()
      };
    }
    try {
      await game.settings.set(MODULE_ID, SETTINGS.SOUND_SETTINGS, ChessSoundService.normalize(raw));
      ui.notifications?.info("\u0417\u0432\u0443\u043A\u0438 \u0448\u0430\u0445\u043C\u0430\u0442 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u044B.");
      this.render({ force: true });
    } catch (error) {
      notifyError(error);
    }
  }
  async #reset() {
    if (!game.user?.isGM) return;
    const ok = await confirmDialog({
      title: "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0437\u0432\u0443\u043A\u0438 \u0448\u0430\u0445\u043C\u0430\u0442?",
      content: "<p>\u0412\u0441\u0435 \u043A\u0430\u0441\u0442\u043E\u043C\u043D\u044B\u0435 \u043F\u0443\u0442\u0438 \u0431\u0443\u0434\u0443\u0442 \u043E\u0447\u0438\u0449\u0435\u043D\u044B, \u0430 \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u043D\u044B\u0435 \u0437\u0432\u0443\u043A\u0438 \u043C\u043E\u0434\u0443\u043B\u044F \u0432\u0435\u0440\u043D\u0443\u0442\u0441\u044F.</p>"
    });
    if (!ok) return;
    try {
      await game.settings.set(MODULE_ID, SETTINGS.SOUND_SETTINGS, ChessSoundService.defaultSettings());
      this.render({ force: true });
    } catch (error) {
      notifyError(error);
    }
  }
  #browse(event) {
    event.preventDefault();
    if (!game.user?.isGM) return;
    const key = event.currentTarget?.dataset?.browseSound;
    const input = this.element.querySelector(`input[name="${key}.path"]`);
    if (!input) return;
    if (!globalThis.FilePicker) {
      notifyError(new Error("FilePicker \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u0412\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043F\u0443\u0442\u044C \u043A \u0437\u0432\u0443\u043A\u0443 \u0432\u0440\u0443\u0447\u043D\u0443\u044E."));
      return;
    }
    const picker = new FilePicker({
      type: "audio",
      current: String(input.value ?? ""),
      callback: (path) => {
        input.value = path;
      }
    });
    picker.browse();
  }
  #clear(event) {
    event.preventDefault();
    const key = event.currentTarget?.dataset?.clearSound;
    const input = this.element.querySelector(`input[name="${key}.path"]`);
    if (input) input.value = "";
  }
  async #test(event) {
    event.preventDefault();
    const key = event.currentTarget?.dataset?.testSound;
    const row = ChessSoundService.rows().find((entry) => entry.key === key);
    const input = this.element.querySelector(`input[name="${key}.path"]`);
    const path = String(input?.value || row?.defaultPath || "").trim();
    const volume = Number(this.element.querySelector('[name="volume"]')?.value ?? 55) / 100;
    await ChessSoundService.playPath(path, volume);
  }
  #updateVolumeLabel() {
    const input = this.element.querySelector('[name="volume"]');
    const label = this.element.querySelector("[data-volume-label]");
    if (label && input) label.textContent = `${Number(input.value) || 0}%`;
  }
};

// src/chess/ChessEngineAdapter.js
var import_js_chess_engine = __toESM(require_dist(), 1);
var PIECE_SYMBOLS = Object.freeze({
  K: "\u2654",
  Q: "\u2655",
  R: "\u2656",
  B: "\u2657",
  N: "\u2658",
  P: "\u2659",
  k: "\u265A",
  q: "\u265B",
  r: "\u265C",
  b: "\u265D",
  n: "\u265E",
  p: "\u265F"
});
var PIECE_ICONS = Object.freeze({
  K: "fa-chess-king",
  Q: "fa-chess-queen",
  R: "fa-chess-rook",
  B: "fa-chess-bishop",
  N: "fa-chess-knight",
  P: "fa-chess-pawn",
  k: "fa-chess-king",
  q: "fa-chess-queen",
  r: "fa-chess-rook",
  b: "fa-chess-bishop",
  n: "fa-chess-knight",
  p: "fa-chess-pawn"
});
var PIECE_NAMES = Object.freeze({
  K: "king",
  Q: "queen",
  R: "rook",
  B: "bishop",
  N: "knight",
  P: "pawn",
  k: "king",
  q: "queen",
  r: "rook",
  b: "bishop",
  n: "knight",
  p: "pawn"
});
var PIECE_SAN = Object.freeze({
  K: "K",
  Q: "Q",
  R: "R",
  B: "B",
  N: "N",
  P: "",
  k: "K",
  q: "Q",
  r: "R",
  b: "B",
  n: "N",
  p: ""
});
var ChessEngineAdapter = class {
  static createInitialState() {
    const engine = new import_js_chess_engine.Game();
    return this.#stateFromEngine(engine);
  }
  static status(fen) {
    return this.#stateFromEngine(this.#engine(fen));
  }
  static validateFen(fen) {
    const text = String(fen ?? "").trim();
    if (!text) throw new Error("FEN \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D.");
    try {
      return this.status(text);
    } catch (error) {
      throw new Error(`\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0439 FEN: ${error?.message ?? error}`);
    }
  }
  static getLegalMoves(fen, square) {
    const normalized = this.normalizeSquare(square);
    if (!normalized) return [];
    const engine = this.#engine(fen);
    const moves = engine.moves(normalized);
    return Array.from(new Set(moves?.[normalized] ?? []));
  }
  static move(fen, from, to, promotion = null) {
    const engine = this.#engine(fen);
    const source = this.normalizeSquare(from);
    const target = this.normalizeSquare(to);
    if (!source || !target) throw new Error("\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u0430\u044F \u043A\u043B\u0435\u0442\u043A\u0430 \u0448\u0430\u0445\u043C\u0430\u0442\u043D\u043E\u0439 \u0434\u043E\u0441\u043A\u0438.");
    const beforeFen = engine.exportFEN();
    const beforeJson = engine.exportJson();
    const beforeState = this.#stateFromJson(beforeJson, beforeFen);
    const piece = beforeJson.pieces?.[source];
    if (!piece) throw new Error("\u041D\u0430 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u0439 \u043A\u043B\u0435\u0442\u043A\u0435 \u043D\u0435\u0442 \u0444\u0438\u0433\u0443\u0440\u044B.");
    const legalMoves = Array.from(new Set(engine.moves(source)?.[source] ?? []));
    if (!legalMoves.includes(target)) throw new Error("\u0422\u0430\u043A\u043E\u0439 \u0445\u043E\u0434 \u043D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u0435\u043D.");
    const requiresPromotion = this.isPromotionMove(beforeState, source, target);
    const normalizedPromotion = this.normalizePromotion(promotion);
    if (requiresPromotion && !normalizedPromotion) throw new Error("\u0414\u043B\u044F \u043F\u0440\u0435\u0432\u0440\u0430\u0449\u0435\u043D\u0438\u044F \u043F\u0435\u0448\u043A\u0438 \u043D\u0443\u0436\u043D\u043E \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u0444\u0438\u0433\u0443\u0440\u0443.");
    const captureInfo = this.#captureInfo(beforeJson, piece, source, target);
    const castle = this.#castleSide(piece, source, target);
    const color = this.pieceColor(piece);
    const moveNumber = Number(beforeState.fullMove ?? 1);
    engine.move(source, target);
    if (requiresPromotion) {
      const promoted = piece === piece.toUpperCase() ? normalizedPromotion : normalizedPromotion.toLowerCase();
      engine.setPiece(target, promoted);
    }
    const after = this.#stateFromEngine(engine);
    const notation = this.#moveNotation({
      beforeState,
      afterState: after,
      piece,
      from: source,
      to: target,
      capture: captureInfo.capture,
      promotion: requiresPromotion ? normalizedPromotion : null,
      castle
    });
    return {
      before: beforeState,
      after,
      move: {
        from: source,
        to: target,
        piece,
        color,
        moveNumber,
        capture: captureInfo.capture,
        capturedPiece: captureInfo.capturedPiece,
        capturedSquare: captureInfo.capturedSquare,
        enPassant: captureInfo.enPassant,
        castle,
        promotion: requiresPromotion ? normalizedPromotion : null,
        notation
      }
    };
  }
  static calculateAiMove(fen, level = 1) {
    const safeLevel = Math.min(5, Math.max(1, Number(level) || 1));
    const engine = this.#engine(fen);
    const choice = engine.aiMove(safeLevel);
    const [from, to] = Object.entries(choice ?? {})[0] ?? [];
    if (!from || !to) throw new Error("AI \u043D\u0435 \u0441\u043C\u043E\u0433 \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u0445\u043E\u0434.");
    const state = this.status(fen);
    const promotion = this.isPromotionMove(state, from, to) ? "Q" : null;
    return this.move(fen, from, to, promotion);
  }
  static aiMove(fen, level = 1) {
    return this.calculateAiMove(fen, level);
  }
  static isPromotionMove(statusOrFen, from, to) {
    const state = typeof statusOrFen === "string" ? this.status(statusOrFen) : statusOrFen;
    const source = this.normalizeSquare(from);
    const target = this.normalizeSquare(to);
    const piece = state.pieces?.[source];
    if (!piece || !source || !target) return false;
    if (piece !== "P" && piece !== "p") return false;
    return piece === "P" && target.endsWith("8") || piece === "p" && target.endsWith("1");
  }
  static normalizeSquare(square) {
    const text = String(square ?? "").trim().toUpperCase();
    return /^[A-H][1-8]$/.test(text) ? text : null;
  }
  static normalizePromotion(piece) {
    if (!piece) return null;
    const text = String(piece).trim().toUpperCase();
    return PROMOTION_PIECES.includes(text) ? text : null;
  }
  static pieceColor(piece) {
    if (!piece) return null;
    return piece === piece.toUpperCase() ? COLORS.WHITE : COLORS.BLACK;
  }
  static opposite(color) {
    return color === COLORS.WHITE ? COLORS.BLACK : COLORS.WHITE;
  }
  static pieceSymbol(piece) {
    return PIECE_SYMBOLS[piece] ?? "";
  }
  static pieceName(piece) {
    return PIECE_NAMES[piece] ?? "";
  }
  static pieceIcon(piece) {
    return PIECE_ICONS[piece] ?? "";
  }
  static moveText(move) {
    if (!move) return "";
    if (move.manual) return move.text ?? "\u0421\u043B\u0443\u0436\u0435\u0431\u043D\u043E\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435";
    return move.notation ?? `${move.from}\u2013${move.to}${move.promotion ? "=" + move.promotion : ""}`;
  }
  static #engine(fen) {
    return fen ? new import_js_chess_engine.Game(fen) : new import_js_chess_engine.Game();
  }
  static #stateFromEngine(engine) {
    const json = engine.exportJson();
    return this.#stateFromJson(json, engine.exportFEN());
  }
  static #stateFromJson(json, fen) {
    return {
      fen,
      pieces: json.pieces ?? {},
      turn: json.turn,
      isFinished: Boolean(json.isFinished),
      check: Boolean(json.check),
      checkMate: Boolean(json.checkMate),
      staleMate: Boolean(json.staleMate),
      castling: json.castling ?? {},
      enPassant: json.enPassant ?? null,
      halfMove: Number(json.halfMove ?? 0),
      fullMove: Number(json.fullMove ?? 1)
    };
  }
  static #captureInfo(beforeJson, piece, from, to) {
    const direct = beforeJson.pieces?.[to] ?? null;
    if (direct) {
      return { capture: true, capturedPiece: direct, capturedSquare: to, enPassant: false };
    }
    const pawn = piece === "P" || piece === "p";
    const diagonal = from[0] !== to[0];
    if (pawn && diagonal) {
      const capturedSquare = `${to[0]}${from[1]}`;
      const capturedPiece = beforeJson.pieces?.[capturedSquare] ?? null;
      if (capturedPiece) return { capture: true, capturedPiece, capturedSquare, enPassant: true };
    }
    return { capture: false, capturedPiece: null, capturedSquare: null, enPassant: false };
  }
  static #castleSide(piece, from, to) {
    if (piece !== "K" && piece !== "k") return null;
    const delta = FILES.indexOf(to[0]) - FILES.indexOf(from[0]);
    if (delta === 2) return "king-side";
    if (delta === -2) return "queen-side";
    return null;
  }
  static #moveNotation({ beforeState, afterState, piece, from, to, capture, promotion, castle }) {
    if (castle === "king-side") return `O-O${this.#suffix(afterState)}`;
    if (castle === "queen-side") return `O-O-O${this.#suffix(afterState)}`;
    const pieceLetter = PIECE_SAN[piece] ?? "";
    const target = to.toLowerCase();
    let notation = "";
    if (pieceLetter) {
      notation = `${pieceLetter}${this.#disambiguation(beforeState, piece, from, to)}${capture ? "x" : ""}${target}`;
    } else {
      notation = `${capture ? from[0].toLowerCase() + "x" : ""}${target}`;
    }
    if (promotion) notation += `=${promotion}`;
    notation += this.#suffix(afterState);
    return notation;
  }
  static #suffix(afterState) {
    if (afterState.checkMate) return "#";
    if (afterState.check) return "+";
    return "";
  }
  static #disambiguation(beforeState, piece, from, to) {
    if (piece === "P" || piece === "p") return "";
    const candidates = Object.entries(beforeState.pieces ?? {}).filter(([square, otherPiece]) => square !== from && otherPiece === piece).filter(([square]) => this.#pieceCouldReach(beforeState.fen, square, to));
    if (!candidates.length) return "";
    const sameFile = candidates.some(([square]) => square[0] === from[0]);
    const sameRank = candidates.some(([square]) => square[1] === from[1]);
    if (!sameFile) return from[0].toLowerCase();
    if (!sameRank) return from[1];
    return from.toLowerCase();
  }
  static #pieceCouldReach(fen, from, to) {
    try {
      return this.getLegalMoves(fen, from).includes(to);
    } catch (error) {
      return false;
    }
  }
};

// src/services/ChessPermissionService.js
var ChessPermissionService = class {
  static userColor(chessGame, userId = game.user.id) {
    if (chessGame.whiteUserId === userId) return COLORS.WHITE;
    if (chessGame.blackUserId === userId) return COLORS.BLACK;
    return null;
  }
  static canOpenCreate(user = game.user) {
    const mode = getSetting(SETTINGS.CREATE_PERMISSION, CREATE_PERMISSION.GM_ONLY);
    if (user.isGM) return true;
    return mode !== CREATE_PERMISSION.GM_ONLY;
  }
  static canCreate(payload, user = game.user) {
    const mode = getSetting(SETTINGS.CREATE_PERMISSION, CREATE_PERMISSION.GM_ONLY);
    if (user.isGM) return true;
    if (mode === CREATE_PERMISSION.GM_ONLY) return false;
    if (mode === CREATE_PERMISSION.ANYONE) return true;
    return payload.whiteUserId === user.id || payload.blackUserId === user.id;
  }
  static controlColor(chessGame, user = game.user) {
    if (!chessGame || chessGame.status !== GAME_STATUS.ACTIVE) return null;
    if (user.isGM) return chessGame.turn;
    const color = this.userColor(chessGame, user.id);
    return color === chessGame.turn ? color : null;
  }
  static canMove(chessGame, user = game.user) {
    if (chessGame.status !== GAME_STATUS.ACTIVE) return false;
    if (chessGame.turn === chessGame.aiColor || (chessGame.turn === COLORS.WHITE ? chessGame.whiteUserId : chessGame.blackUserId) === AI_USER_ID) return Boolean(user.isGM);
    if (user.isGM) return true;
    const color = this.userColor(chessGame, user.id);
    return Boolean(color && color === chessGame.turn);
  }
  static canView(chessGame, user = game.user) {
    if (user.isGM) return true;
    if (chessGame.allowSpectators) return true;
    return Boolean(this.userColor(chessGame, user.id) || chessGame.spectatorUserIds?.includes(user.id));
  }
  static canFinish(chessGame, user = game.user) {
    if (user.isGM) return true;
    return Boolean(this.userColor(chessGame, user.id));
  }
  static canArchive(chessGame, user = game.user) {
    return user.isGM || chessGame.ownerGmId === user.id;
  }
  static canDelete(chessGame, user = game.user) {
    return Boolean(chessGame && user?.isGM);
  }
  static canRematch(chessGame, user = game.user) {
    if (!chessGame || !user) return false;
    if (user.isGM) return true;
    return Boolean(this.userColor(chessGame, user.id));
  }
  static canManageFen(chessGame, user = game.user) {
    return Boolean(chessGame && user.isGM);
  }
};

// src/services/ChessClockService.js
var SECOND_MS = 1e3;
var MINUTE_MS = 60 * SECOND_MS;
var HOUR_MS = 60 * MINUTE_MS;
var ChessClockService = class {
  static create({ enabled = false, initialMs = 0, incrementMs = 0 } = {}, timestamp = now()) {
    const safeInitial = Math.min(864e5, Math.max(0, Number(initialMs) || 0));
    const safeIncrement = Math.min(36e5, Math.max(0, Number(incrementMs) || 0));
    if (!enabled || safeInitial <= 0) return null;
    return {
      enabled: true,
      initialMs: safeInitial,
      incrementMs: safeIncrement,
      whiteMs: safeInitial,
      blackMs: safeInitial,
      startedAt: timestamp,
      paused: false,
      pausedAt: null
    };
  }
  static fromPayload(payload = {}, timestamp = now()) {
    const preset = String(payload.clockPreset ?? "none");
    if (preset === "none") return null;
    if (preset === "custom") {
      const minutes = Math.max(0, Number(payload.clockMinutes) || 0);
      const incrementSeconds = Math.max(0, Number(payload.clockIncrementSeconds) || 0);
      return this.create({
        enabled: minutes > 0,
        initialMs: Math.round(minutes * MINUTE_MS),
        incrementMs: Math.round(incrementSeconds * SECOND_MS)
      }, timestamp);
    }
    const [initial, increment] = preset.split(":").map((part) => Number(part) || 0);
    return this.create({
      enabled: initial > 0,
      initialMs: initial,
      incrementMs: increment
    }, timestamp);
  }
  static normalize(clock, { turn = COLORS.WHITE, status = GAME_STATUS.ACTIVE } = {}, timestamp = now()) {
    if (!clock?.enabled) return null;
    const initialMs = Math.min(24 * HOUR_MS, Math.max(0, Number(clock.initialMs) || 0));
    if (initialMs <= 0) return null;
    const maximumRemainingMs = 366 * 24 * HOUR_MS;
    const normalized = {
      enabled: true,
      initialMs,
      incrementMs: Math.min(HOUR_MS, Math.max(0, Number(clock.incrementMs) || 0)),
      whiteMs: Math.min(maximumRemainingMs, Math.max(0, Number(clock.whiteMs ?? initialMs) || 0)),
      blackMs: Math.min(maximumRemainingMs, Math.max(0, Number(clock.blackMs ?? initialMs) || 0)),
      startedAt: Number(clock.startedAt) || null,
      paused: Boolean(clock.paused),
      pausedAt: clock.pausedAt ? Number(clock.pausedAt) : null
    };
    if (status !== GAME_STATUS.ACTIVE || normalized.paused) return normalized;
    if (!normalized.startedAt && (turn === COLORS.WHITE || turn === COLORS.BLACK)) normalized.startedAt = timestamp;
    return normalized;
  }
  static snapshot(chessGame, timestamp = now()) {
    const clock = this.normalize(chessGame?.clock, { turn: chessGame?.turn, status: chessGame?.status }, timestamp);
    if (!clock) return { enabled: false };
    const remaining = this.remaining(chessGame, timestamp, clock);
    const activeColor = chessGame.status === GAME_STATUS.ACTIVE && !clock.paused ? chessGame.turn : null;
    const expiredColor = remaining.whiteMs <= 0 ? COLORS.WHITE : remaining.blackMs <= 0 ? COLORS.BLACK : null;
    return {
      enabled: true,
      whiteMs: remaining.whiteMs,
      blackMs: remaining.blackMs,
      whiteLabel: this.format(remaining.whiteMs),
      blackLabel: this.format(remaining.blackMs),
      initialLabel: this.format(clock.initialMs),
      incrementLabel: this.format(clock.incrementMs),
      incrementMs: clock.incrementMs,
      startedAt: clock.startedAt,
      paused: clock.paused,
      running: Boolean(activeColor),
      turn: chessGame.turn,
      activeColor,
      expiredColor,
      whiteCritical: remaining.whiteMs <= 3e4,
      blackCritical: remaining.blackMs <= 3e4,
      whiteFlagged: remaining.whiteMs <= 0,
      blackFlagged: remaining.blackMs <= 0
    };
  }
  static remaining(chessGame, timestamp = now(), normalizedClock = null) {
    const clock = normalizedClock ?? this.normalize(chessGame?.clock, { turn: chessGame?.turn, status: chessGame?.status }, timestamp);
    if (!clock) return { whiteMs: 0, blackMs: 0 };
    let whiteMs = Math.max(0, Number(clock.whiteMs) || 0);
    let blackMs = Math.max(0, Number(clock.blackMs) || 0);
    if (chessGame.status === GAME_STATUS.ACTIVE && !clock.paused && clock.startedAt) {
      const elapsed = Math.max(0, timestamp - Number(clock.startedAt));
      if (chessGame.turn === COLORS.WHITE) whiteMs = Math.max(0, whiteMs - elapsed);
      if (chessGame.turn === COLORS.BLACK) blackMs = Math.max(0, blackMs - elapsed);
    }
    return { whiteMs, blackMs };
  }
  static expiredColor(chessGame, timestamp = now()) {
    const clock = this.normalize(chessGame?.clock, { turn: chessGame?.turn, status: chessGame?.status }, timestamp);
    if (!clock || chessGame.status !== GAME_STATUS.ACTIVE || clock.paused) return null;
    const remaining = this.remaining(chessGame, timestamp, clock);
    if (remaining.whiteMs <= 0) return COLORS.WHITE;
    if (remaining.blackMs <= 0) return COLORS.BLACK;
    return null;
  }
  static applyMove(chessGame, moveColor, timestamp = now()) {
    const clock = this.normalize(chessGame?.clock, { turn: chessGame?.turn, status: chessGame?.status }, timestamp);
    if (!clock) return null;
    const remaining = this.remaining(chessGame, timestamp, clock);
    const key = moveColor === COLORS.WHITE ? "whiteMs" : "blackMs";
    remaining[key] = Math.max(0, remaining[key] + clock.incrementMs);
    return {
      ...clock,
      whiteMs: remaining.whiteMs,
      blackMs: remaining.blackMs,
      startedAt: timestamp,
      paused: false,
      pausedAt: null
    };
  }
  static applyPremove(chessGame, moveColor, timestamp = now()) {
    const clock = this.normalize(chessGame?.clock, { turn: chessGame?.turn, status: chessGame?.status }, timestamp);
    if (!clock) return null;
    const whiteMs = Math.max(0, Number(clock.whiteMs) || 0);
    const blackMs = Math.max(0, Number(clock.blackMs) || 0);
    const remaining = { whiteMs, blackMs };
    const key = moveColor === COLORS.WHITE ? "whiteMs" : "blackMs";
    remaining[key] = Math.max(0, remaining[key] + clock.incrementMs);
    return {
      ...clock,
      whiteMs: remaining.whiteMs,
      blackMs: remaining.blackMs,
      startedAt: timestamp,
      paused: false,
      pausedAt: null
    };
  }
  static resetStart(clock, timestamp = now()) {
    if (!clock?.enabled) return null;
    return {
      ...clock,
      startedAt: timestamp,
      paused: false,
      pausedAt: null
    };
  }
  static pause(chessGame, timestamp = now()) {
    const clock = this.normalize(chessGame?.clock, { turn: chessGame?.turn, status: chessGame?.status }, timestamp);
    if (!clock) return null;
    const remaining = this.remaining(chessGame, timestamp, clock);
    return {
      ...clock,
      whiteMs: remaining.whiteMs,
      blackMs: remaining.blackMs,
      startedAt: null,
      paused: true,
      pausedAt: timestamp
    };
  }
  static resume(clock, timestamp = now()) {
    if (!clock?.enabled) return clock ?? null;
    return {
      ...clock,
      startedAt: timestamp,
      paused: false,
      pausedAt: null
    };
  }
  static stop(clock) {
    if (!clock?.enabled) return clock ?? null;
    return {
      ...clock,
      startedAt: null,
      paused: true,
      pausedAt: now()
    };
  }
  static format(ms) {
    const safe = Math.max(0, Math.ceil((Number(ms) || 0) / SECOND_MS) * SECOND_MS);
    const totalSeconds = Math.floor(safe / SECOND_MS);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor(totalSeconds % 3600 / 60);
    const seconds = totalSeconds % 60;
    if (hours > 0) return `${hours}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    return `${minutes}:${String(seconds).padStart(2, "0")}`;
  }
};

// src/services/ChessExportService.js
var DEFAULT_START_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
var ChessExportService = class {
  static pgnText(chessGame) {
    const result = this.#pgnResult(chessGame);
    const date = chessGame.createdAt ? new Date(chessGame.createdAt) : /* @__PURE__ */ new Date();
    const dateText = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0")
    ].join(".");
    const segment = this.#exportSegment(chessGame);
    const tags = [
      ["Event", chessGame.title ?? "Foundry Chess"],
      ["Site", "Foundry VTT"],
      ["Date", dateText],
      ["Round", "-"],
      ["White", playerName(chessGame, "white")],
      ["Black", playerName(chessGame, "black")],
      ["Result", result]
    ];
    if (!this.#isDefaultStartFen(segment.initialFen)) {
      tags.push(["SetUp", "1"]);
      tags.push(["FEN", segment.initialFen]);
    }
    const tagText = tags.map(([key, value]) => `[${key} "${this.#pgnSafe(value)}"]`).join("\n");
    const moveText = this.#moveText(segment.moves, result);
    return `${tagText}

${moveText}`.trim();
  }
  static jsonPayload(chessGame) {
    return {
      moduleId: MODULE_ID,
      format: "fbl-chess-game",
      formatVersion: 1,
      exportedAt: Date.now(),
      game: chessGame
    };
  }
  static jsonText(chessGame) {
    return JSON.stringify(this.jsonPayload(chessGame), null, 2);
  }
  static async downloadPgn(chessGame) {
    await this.downloadText(this.pgnText(chessGame), `${this.filenameBase(chessGame)}.pgn`, "application/x-chess-pgn");
  }
  static async downloadJson(chessGame) {
    await this.downloadText(this.jsonText(chessGame), `${this.filenameBase(chessGame)}.json`, "application/json");
  }
  static async downloadText(text, filename, mimeType = "text/plain") {
    const value = String(text ?? "");
    if (typeof saveDataToFile === "function") {
      saveDataToFile(value, mimeType, filename);
      return;
    }
    const blob = new Blob([value], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.style.display = "none";
    document.body.appendChild(link);
    try {
      link.click();
    } finally {
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1e3);
    }
  }
  static async readJsonFromUserFile() {
    const file = await this.#pickFile(".json,application/json");
    if (!file) return null;
    if (Number(file.size) > 5 * 1024 * 1024) throw new Error("Файл партии слишком велик. Максимальный размер импорта: 5 МБ.");
    const text = typeof readTextFromFile === "function" ? await readTextFromFile(file) : await file.text();
    if (text.length > 5 * 1024 * 1024) throw new Error("Файл партии слишком велик. Максимальный размер импорта: 5 МБ.");
    const parsed = JSON.parse(text);
    return parsed?.game ?? parsed;
  }
  static filenameBase(chessGame) {
    const date = chessGame.updatedAt ? new Date(chessGame.updatedAt) : /* @__PURE__ */ new Date();
    const stamp = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0")
    ].join("-");
    return `${stamp}-${this.#slug(chessGame.title || "chess-game")}`;
  }
  static #pickFile(accept = "") {
    return new Promise((resolve) => {
      const input = document.createElement("input");
      input.type = "file";
      input.accept = accept;
      input.style.display = "none";
      input.addEventListener("change", () => resolve(input.files?.[0] ?? null), { once: true });
      document.body.appendChild(input);
      input.click();
      setTimeout(() => input.remove(), 3e4);
    });
  }
  static #exportSegment(chessGame) {
    const history = Array.isArray(chessGame?.history) ? chessGame.history : [];
    let segmentStart = 0;
    let initialFen = this.#cleanFen(chessGame?.initialFen);
    for (let index = 0; index < history.length; index += 1) {
      const move = history[index];
      if (!move?.manual || !move.fenAfter) continue;
      segmentStart = index + 1;
      initialFen = this.#cleanFen(move.fenAfter);
    }
    const moves = history.slice(segmentStart).filter((move) => move && !move.manual);
    if (!initialFen) initialFen = this.#cleanFen(moves[0]?.fenBefore);
    if (!initialFen) initialFen = this.#cleanFen(chessGame?.fen);
    if (!initialFen) initialFen = DEFAULT_START_FEN;
    return { initialFen, moves };
  }
  static #moveText(moves, result) {
    const rows = [];
    const byNumber = /* @__PURE__ */ new Map();
    for (const move of moves) {
      const notation = this.#moveNotation(move);
      if (!notation) continue;
      const moveNumber = Math.max(1, Number(move.moveNumber ?? Math.ceil(Number(move.ply ?? 1) / 2)) || 1);
      if (!byNumber.has(moveNumber)) byNumber.set(moveNumber, { moveNumber, white: null, black: null });
      const row = byNumber.get(moveNumber);
      if (move.color === "black") row.black = notation;
      else row.white = notation;
    }
    for (const row of [...byNumber.values()].sort((a, b) => a.moveNumber - b.moveNumber)) {
      if (row.white) rows.push(`${row.moveNumber}. ${row.white}${row.black ? ` ${row.black}` : ""}`);
      else if (row.black) rows.push(`${row.moveNumber}... ${row.black}`);
    }
    rows.push(result);
    return rows.join(" ");
  }
  static #moveNotation(move) {
    const stored = String(move?.notation ?? "").trim();
    if (stored) return stored.replace(/\s+/g, " ");
    if (move?.fenBefore && move?.from && move?.to) {
      try {
        return ChessEngineAdapter.move(move.fenBefore, move.from, move.to, move.promotion).move.notation;
      } catch (error) {
        console.warn(`${MODULE_ID} | Failed to reconstruct PGN notation for move`, move, error);
      }
    }
    return "";
  }
  static #pgnResult(chessGame) {
    if (chessGame.result === "white") return "1-0";
    if (chessGame.result === "black") return "0-1";
    if (chessGame.result === "draw") return "1/2-1/2";
    return "*";
  }
  static #pgnSafe(value) {
    return String(value ?? "").replace(/[\r\n\t]+/g, " ").replace(/\s{2,}/g, " ").trim().replaceAll("\\", "\\\\").replaceAll('"', '\\"');
  }
  static #cleanFen(value) {
    const clean = String(value ?? "").trim().replace(/\s+/g, " ");
    return clean || null;
  }
  static #isDefaultStartFen(fen) {
    return this.#cleanFen(fen) === DEFAULT_START_FEN;
  }
  static #slug(value) {
    return String(value ?? "chess-game").trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "chess-game";
  }
};

// src/ui/ChessBoardRenderer.js
var ChessBoardRenderer = class {
  static build({ chessGame, state = null, selectedSquare = null, legalMoves = [], flipped = false, pieceImages = null }) {
    state ??= ChessEngineAdapter.status(chessGame.fen);
    const files = flipped ? [...FILES].reverse() : [...FILES];
    const ranks = flipped ? ["1", "2", "3", "4", "5", "6", "7", "8"] : ["8", "7", "6", "5", "4", "3", "2", "1"];
    const legal = new Set(legalMoves);
    const lastMove = this.#lastMove(chessGame);
    const checkKingSquare = state.check ? this.#kingSquare(state.pieces, state.turn) : null;
    const cells = [];
    pieceImages ??= getChessPieceImages();
    for (const rank of ranks) {
      for (const file of files) {
        const square = `${file}${rank}`;
        const piece = state.pieces[square] ?? "";
        const color = ChessEngineAdapter.pieceColor(piece);
        const dark = (FILES.indexOf(file) + Number(rank)) % 2 === 0;
        const classes = [
          dark ? "is-dark" : "is-light",
          selectedSquare === square ? "is-selected" : "",
          legal.has(square) ? "is-legal" : "",
          lastMove?.from === square ? "is-last-from" : "",
          lastMove?.to === square ? "is-last-to" : "",
          checkKingSquare === square ? "is-check-king" : "",
          piece ? `has-${color}` : "",
          piece ? `piece-${ChessEngineAdapter.pieceName(piece)}` : ""
        ].filter(Boolean).join(" ");
        cells.push({
          square,
          file,
          rank,
          piece,
          pieceSymbol: ChessEngineAdapter.pieceSymbol(piece),
          pieceIcon: ChessEngineAdapter.pieceIcon(piece),
          pieceSvg: piece ? chessPieceArt(piece, ChessEngineAdapter.pieceIcon(piece), { size: "board", images: pieceImages }) : "",
          selected: selectedSquare === square,
          classes,
          title: piece ? `${square}: ${PIECE_IMAGE_LABELS[piece] ?? piece}` : `${square}: пустая клетка`,
          ariaLabel: piece ? `${square}, ${PIECE_IMAGE_LABELS[piece] ?? piece}` : `${square}, пустая клетка`,
          coordFile: rank === ranks[ranks.length - 1] ? file : "",
          coordRank: file === files[0] ? rank : ""
        });
      }
    }
    return { cells, flipped };
  }
  static #lastMove(chessGame) {
    return [...chessGame.history ?? []].reverse().find((move) => !move.manual && move.from && move.to) ?? null;
  }
  static #kingSquare(pieces, turn) {
    const king = turn === "white" ? "K" : "k";
    return Object.entries(pieces ?? {}).find(([, piece]) => piece === king)?.[0] ?? null;
  }
};

// src/data/ChessGameSerializer.js
var MAX_CHESS_HISTORY_RECORDS = 4e3;
var ChessGameSerializer = class {
  static create({ title, whiteUserId, blackUserId, whiteDisplayName = null, blackDisplayName = null, ownerGmId, createdByUserId, fen = null, allowSpectators = true, mode = GAME_MODE.PLAYER_VS_PLAYER, aiColor = null, aiLevel = 1, aiDelayMinMs = null, aiDelayMaxMs = null, clock = null, importedFromGameId = null, importedAt = null, rematchOfGameId = null }) {
    const initial = fen ? ChessEngineAdapter.validateFen(fen) : ChessEngineAdapter.createInitialState();
    const timestamp = now();
    const game2 = {
      schemaVersion: 1,
      id: randomId(),
      title: this.#title(title),
      status: GAME_STATUS.ACTIVE,
      mode,
      whiteUserId,
      blackUserId,
      whiteDisplayName: this.#displayName(whiteDisplayName, whiteUserId),
      blackDisplayName: this.#displayName(blackDisplayName, blackUserId),
      ownerGmId,
      createdByUserId,
      spectatorUserIds: [],
      allowSpectators: allowSpectators !== false,
      aiColor,
      aiLevel: Math.min(5, Math.max(1, Number(aiLevel) || 1)),
      ...this.#aiDelay(aiDelayMinMs, aiDelayMaxMs),
      initialFen: initial.fen,
      fen: initial.fen,
      turn: initial.turn,
      check: initial.check,
      checkMate: initial.checkMate,
      staleMate: initial.staleMate,
      result: null,
      resultReason: null,
      resultText: null,
      drawOffer: null,
      clock: ChessClockService.normalize(clock, { turn: initial.turn, status: GAME_STATUS.ACTIVE }, timestamp),
      history: [],
      importedFromGameId,
      importedAt,
      rematchOfGameId,
      revision: 0,
      createdAt: timestamp,
      updatedAt: timestamp,
      archivedAt: null
    };
    return this.normalize(game2);
  }
  static normalize(game2) {
    const state = ChessEngineAdapter.status(game2?.fen);
    const whiteUserId = this.#userId(game2?.whiteUserId);
    const blackUserId = this.#userId(game2?.blackUserId);
    const inferredAiColor = game2?.aiColor === COLORS.WHITE || game2?.aiColor === COLORS.BLACK ? game2.aiColor : whiteUserId === AI_USER_ID ? COLORS.WHITE : blackUserId === AI_USER_ID ? COLORS.BLACK : null;
    const inferredMode = inferredAiColor ? GAME_MODE.PLAYER_VS_AI : game2?.mode === GAME_MODE.PLAYER_VS_AI ? GAME_MODE.PLAYER_VS_AI : GAME_MODE.PLAYER_VS_PLAYER;
    const status = Object.values(GAME_STATUS).includes(game2?.status) ? game2.status : GAME_STATUS.ACTIVE;
    const result = Object.values(GAME_RESULT).includes(game2?.result) ? game2.result : null;
    const spectatorUserIds = Array.from(new Set((Array.isArray(game2?.spectatorUserIds) ? game2.spectatorUserIds : []).map((id) => this.#userId(id)).filter((id) => id && id !== AI_USER_ID))).slice(0, 100);
    const history = (Array.isArray(game2?.history) ? game2.history : []).filter((record) => record && typeof record === "object").slice(-MAX_CHESS_HISTORY_RECORDS);
    return {
      schemaVersion: 1,
      id: this.#id(game2?.id),
      title: this.#title(game2?.title),
      status,
      mode: inferredMode,
      whiteUserId,
      blackUserId,
      whiteDisplayName: this.#displayName(game2?.whiteDisplayName, whiteUserId),
      blackDisplayName: this.#displayName(game2?.blackDisplayName, blackUserId),
      ownerGmId: this.#userId(game2?.ownerGmId),
      createdByUserId: this.#userId(game2?.createdByUserId),
      spectatorUserIds,
      allowSpectators: game2?.allowSpectators !== false,
      aiColor: inferredAiColor,
      aiLevel: Math.min(5, Math.max(1, Number(game2?.aiLevel) || 1)),
      ...this.#aiDelay(game2?.aiDelayMinMs, game2?.aiDelayMaxMs),
      initialFen: this.#initialFen({ ...game2, history }, state.fen),
      fen: state.fen,
      turn: state.turn,
      check: state.check,
      checkMate: state.checkMate,
      staleMate: state.staleMate,
      result,
      resultReason: this.#shortText(game2?.resultReason, 80),
      resultText: this.#shortText(game2?.resultText, 500),
      drawOffer: this.#drawOffer(game2?.drawOffer),
      clock: ChessClockService.normalize(game2?.clock, { turn: state.turn, status }),
      history,
      importedFromGameId: this.#nullableId(game2?.importedFromGameId),
      importedAt: this.#timestamp(game2?.importedAt, null),
      rematchOfGameId: this.#nullableId(game2?.rematchOfGameId),
      revision: Math.max(0, Math.trunc(Number(game2?.revision) || 0)),
      createdAt: this.#timestamp(game2?.createdAt, now()),
      updatedAt: this.#timestamp(game2?.updatedAt, now()),
      archivedAt: this.#timestamp(game2?.archivedAt, null)
    };
  }
  static #title(value) {
    return String(value || "Шахматная партия").trim().slice(0, 120) || "Шахматная партия";
  }
  static #id(value) {
    return this.#nullableId(value) || randomId();
  }
  static #nullableId(value) {
    const clean = String(value ?? "").trim();
    return clean ? clean.slice(0, 128) : null;
  }
  static #userId(value) {
    return this.#nullableId(value);
  }
  static #shortText(value, maxLength) {
    if (value === null || value === void 0) return null;
    return String(value).trim().slice(0, maxLength) || null;
  }
  static #timestamp(value, fallback) {
    if (value === null || value === void 0 || value === "") return fallback;
    const number = Number(value);
    return Number.isFinite(number) && number >= 0 ? number : fallback;
  }
  static #drawOffer(value) {
    if (!value || typeof value !== "object") return null;
    const fromUserId = this.#userId(value.fromUserId);
    const color = value.color === COLORS.WHITE || value.color === COLORS.BLACK ? value.color : null;
    if (!fromUserId || !color) return null;
    return { fromUserId, color, createdAt: this.#timestamp(value.createdAt, now()) };
  }
  static #initialFen(game2, currentFen) {
    const explicit = String(game2?.initialFen ?? "").trim().replace(/\s+/g, " ");
    if (explicit) {
      try {
        return ChessEngineAdapter.validateFen(explicit).fen;
      } catch (error) {
        console.warn(`${MODULE_ID} | Invalid initial FEN replaced during normalization`, error);
      }
    }
    const firstMove = Array.isArray(game2?.history) ? game2.history.find((move) => move && !move.manual && move.fenBefore) : null;
    const inferred = String(firstMove?.fenBefore ?? "").trim().replace(/\s+/g, " ");
    if (inferred) {
      try {
        return ChessEngineAdapter.validateFen(inferred).fen;
      } catch (error) {
        console.warn(`${MODULE_ID} | Invalid inferred initial FEN ignored`, error);
      }
    }
    return currentFen;
  }
  static #displayName(value, userId) {
    const clean = String(value ?? "").trim();
    if (clean) return clean.slice(0, 80);
    return String(userName(userId) || "—").trim().slice(0, 80) || "—";
  }
  static #aiDelay(minMs, maxMs) {
    const min = this.#finiteDelay(minMs);
    const max = this.#finiteDelay(maxMs);
    if (min === null && max === null) return { aiDelayMinMs: null, aiDelayMaxMs: null };
    const cleanMin = min ?? max ?? 0;
    const cleanMax = max ?? cleanMin;
    const low = Math.min(cleanMin, cleanMax);
    const high = Math.max(cleanMin, cleanMax);
    return { aiDelayMinMs: low, aiDelayMaxMs: high };
  }
  static #finiteDelay(value) {
    if (value === null || value === void 0 || value === "") return null;
    const number = Number(value);
    if (!Number.isFinite(number)) return null;
    return Math.min(6e5, Math.max(0, Math.round(number)));
  }
};

// src/data/ChessGameRepository.js
var ChessGameRepository = class {
  static #entryIdByGameId = /* @__PURE__ */ new Map();
  static #gameQueues = /* @__PURE__ */ new Map();
  static #folderPromise = null;
  static async list() {
    if (!game?.journal) throw new Error("Коллекция JournalEntry недоступна. Мир Foundry ещё не готов или у пользователя нет доступа.");
    const found = game.journal.filter((entry) => this.#isChessEntry(entry)).map((entry) => this.#normalizeEntry(entry)).filter(Boolean).sort((a, b) => (b.game.updatedAt ?? 0) - (a.game.updatedAt ?? 0));
    this.#rebuildIndex(found);
    return found;
  }
  static async get(gameId) {
    if (!gameId) return null;
    if (!game?.journal) throw new Error("Коллекция JournalEntry недоступна. Мир Foundry ещё не готов или у пользователя нет доступа.");
    const entry = this.#findEntryByGameId(gameId);
    if (!entry) return null;
    const found = this.#normalizeEntry(entry);
    if (!found) {
      this.#entryIdByGameId.delete(gameId);
      return null;
    }
    this.#indexEntry(entry, found.game.id);
    return found;
  }
  static async create(gameData) {
    if (!globalThis.JournalEntry?.create) throw new Error("JournalEntry.create недоступен. Невозможно сохранить шахматную партию.");
    const folder = await this.#getOrCreateFolder();
    const normalized = ChessGameSerializer.normalize(gameData);
    const entry = await JournalEntry.create({
      name: normalized.title,
      folder: folder?.id ?? null,
      pages: [],
      ownership: this.#ownership(normalized),
      flags: {
        [MODULE_ID]: {
          [FLAGS.KIND]: DOCUMENT_KIND,
          [FLAGS.GAME]: normalized
        }
      }
    });
    this.#indexEntry(entry, normalized.id);
    return { entry, game: normalized };
  }
  static async update(gameId, mutator) {
    return this.#withGameLock(gameId, async () => {
      const found = await this.get(gameId);
      if (!found) throw new Error("Партия не найдена.");
      if (typeof found.entry?.update !== "function") throw new Error("JournalEntry партии нельзя обновить. Проверьте права и состояние мира.");
      const next = ChessGameSerializer.normalize(await mutator(duplicateData(found.game), found.entry));
      await found.entry.update({
        name: next.title,
        ownership: this.#ownership(next),
        [`flags.${MODULE_ID}.${FLAGS.GAME}`]: next
      });
      if (next.id !== gameId) this.#entryIdByGameId.delete(gameId);
      this.#indexEntry(found.entry, next.id);
      return { entry: found.entry, game: next };
    });
  }
  static async delete(gameId) {
    return this.#withGameLock(gameId, async () => {
      const found = await this.get(gameId);
      if (!found) throw new Error("Партия не найдена.");
      if (typeof found.entry?.delete !== "function") throw new Error("JournalEntry партии нельзя удалить. Проверьте права и состояние мира.");
      await found.entry.delete();
      this.#entryIdByGameId.delete(gameId);
    });
  }
  static async #withGameLock(gameId, operation) {
    const previous = this.#gameQueues.get(gameId) ?? Promise.resolve();
    const task = previous.catch(() => void 0).then(operation);
    this.#gameQueues.set(gameId, task);
    try {
      return await task;
    } finally {
      if (this.#gameQueues.get(gameId) === task) this.#gameQueues.delete(gameId);
    }
  }
  static indexEntry(entry) {
    if (!this.#isChessEntry(entry)) return null;
    const raw = this.#rawGame(entry);
    if (!raw?.id) return null;
    this.#indexEntry(entry, raw.id);
    return raw.id;
  }
  static forgetEntry(entryOrGameId) {
    if (!entryOrGameId) return;
    if (typeof entryOrGameId === "string") {
      this.#entryIdByGameId.delete(entryOrGameId);
      return;
    }
    const rawId = this.#rawGame(entryOrGameId)?.id ?? null;
    if (rawId) this.#entryIdByGameId.delete(rawId);
    const entryId = entryOrGameId?.id ?? null;
    if (!entryId) return;
    for (const [gameId, storedEntryId] of this.#entryIdByGameId.entries()) {
      if (storedEntryId === entryId) this.#entryIdByGameId.delete(gameId);
    }
  }
  static #findEntryByGameId(gameId) {
    const cachedEntryId = this.#entryIdByGameId.get(gameId);
    if (cachedEntryId) {
      const cached = game.journal.get?.(cachedEntryId) ?? game.journal.find?.((entry) => entry.id === cachedEntryId) ?? null;
      if (cached && this.#isChessEntry(cached) && this.#rawGame(cached)?.id === gameId) return cached;
      this.#entryIdByGameId.delete(gameId);
    }
    for (const entry of game.journal) {
      if (!this.#isChessEntry(entry)) continue;
      if (this.#rawGame(entry)?.id !== gameId) continue;
      this.#indexEntry(entry, gameId);
      return entry;
    }
    return null;
  }
  static #normalizeEntry(entry) {
    try {
      return { entry, game: ChessGameSerializer.normalize(entry.getFlag(MODULE_ID, FLAGS.GAME)) };
    } catch (error) {
      console.warn(`${MODULE_ID} | Damaged chess JournalEntry skipped: ${entry?.name ?? entry?.id}`, error);
      return null;
    }
  }
  static #rebuildIndex(items) {
    this.#entryIdByGameId.clear();
    for (const item of items) this.#indexEntry(item.entry, item.game.id);
  }
  static #indexEntry(entry, gameId) {
    if (entry?.id && gameId) this.#entryIdByGameId.set(gameId, entry.id);
  }
  static #rawGame(entry) {
    try {
      return entry?.getFlag?.(MODULE_ID, FLAGS.GAME) ?? null;
    } catch (error) {
      return null;
    }
  }
  static #isChessEntry(entry) {
    try {
      return entry?.getFlag?.(MODULE_ID, FLAGS.KIND) === DOCUMENT_KIND;
    } catch (error) {
      return false;
    }
  }
  static async #getOrCreateFolder() {
    const existing = game.folders?.find?.((folder) => folder.type === "JournalEntry" && folder.getFlag?.(MODULE_ID, FLAGS.FOLDER));
    if (existing) return existing;
    if (!globalThis.Folder?.create) return null;
    if (this.#folderPromise) return this.#folderPromise;
    this.#folderPromise = (async () => {
      const repeated = game.folders?.find?.((folder) => folder.type === "JournalEntry" && folder.getFlag?.(MODULE_ID, FLAGS.FOLDER));
      if (repeated) return repeated;
      try {
        return await Folder.create({
          name: FOLDER_NAME,
          type: "JournalEntry",
          sorting: "a",
          flags: {
            [MODULE_ID]: {
              [FLAGS.FOLDER]: true
            }
          }
        });
      } catch (error) {
        console.warn(`${MODULE_ID} | Failed to create chess folder. Games will be saved without a folder.`, error);
        return null;
      }
    })();
    try {
      return await this.#folderPromise;
    } finally {
      this.#folderPromise = null;
    }
  }
  static #ownership(chessGame) {
    const ownership = { default: chessGame.allowSpectators ? OWNERSHIP.OBSERVER : OWNERSHIP.NONE };
    for (const user of game.users.filter((candidate) => candidate.isGM)) ownership[user.id] = OWNERSHIP.OWNER;
    for (const id of [chessGame.whiteUserId, chessGame.blackUserId, chessGame.createdByUserId, chessGame.ownerGmId]) {
      if (id && id !== AI_USER_ID && game.users.get(id)) ownership[id] = OWNERSHIP.OWNER;
    }
    for (const id of chessGame.spectatorUserIds ?? []) {
      if (id && id !== AI_USER_ID && game.users.get(id) && ownership[id] !== OWNERSHIP.OWNER) ownership[id] = OWNERSHIP.OBSERVER;
    }
    return ownership;
  }
};

// src/services/ChessNotificationService.js
var ChessNotificationService = class {
  static async announceMove(chessGame, move) {
    if (!game.settings.get(MODULE_ID, SETTINGS.CHAT_NOTIFICATIONS)) return;
    const actor = moveActorName(chessGame, move);
    const suffix = chessGame.checkMate ? " Мат." : chessGame.check ? " Шах." : "";
    await ChatMessage.create({
      speaker: ChatMessage.getSpeaker({ alias: "Шахматы" }),
      content: `<p><strong>${foundry.utils.escapeHTML(chessGame.title)}</strong>: ${foundry.utils.escapeHTML(actor)} сделал ход ${foundry.utils.escapeHTML(move.notation ?? `${move.from}–${move.to}`)}.${suffix}</p>`,
      ...this.#chatVisibility(chessGame)
    });
  }
  static async announceResult(chessGame) {
    if (!game.settings.get(MODULE_ID, SETTINGS.CHAT_NOTIFICATIONS)) return;
    let result = "Партия завершена.";
    if (chessGame.result === GAME_RESULT.WHITE) result = `Победа белых: ${playerName(chessGame, "white")}.`;
    if (chessGame.result === GAME_RESULT.BLACK) result = `Победа чёрных: ${playerName(chessGame, "black")}.`;
    if (chessGame.result === GAME_RESULT.DRAW) result = "Ничья.";
    await ChatMessage.create({
      speaker: ChatMessage.getSpeaker({ alias: "Шахматы" }),
      content: `<p><strong>${foundry.utils.escapeHTML(chessGame.title)}</strong>: ${foundry.utils.escapeHTML(result)}</p>`,
      ...this.#chatVisibility(chessGame)
    });
  }
  static async postGameCard(chessGame) {
    const resultText = this.#resultText(chessGame);
    const pgn = ChessExportService.pgnText(chessGame);
    const safeTitle = foundry.utils.escapeHTML(chessGame.title ?? "Шахматная партия");
    const safeFen = foundry.utils.escapeHTML(chessGame.fen ?? "");
    const safeResult = foundry.utils.escapeHTML(resultText);
    const safeWhite = foundry.utils.escapeHTML(playerName(chessGame, "white"));
    const safeBlack = foundry.utils.escapeHTML(playerName(chessGame, "black"));
    const safePgn = foundry.utils.escapeHTML(pgn);
    await ChatMessage.create({
      speaker: ChatMessage.getSpeaker({ alias: "Шахматы" }),
      content: `
        <div class="fcm-chat-card">
          <h3>${safeTitle}</h3>
          <p><strong>Белые:</strong> ${safeWhite}<br><strong>Чёрные:</strong> ${safeBlack}</p>
          <p><strong>Статус:</strong> ${safeResult}</p>
          <p><strong>FEN:</strong> <code>${safeFen}</code></p>
          <details><summary>PGN</summary><pre>${safePgn}</pre></details>
        </div>
      `,
      ...this.#chatVisibility(chessGame)
    });
  }
  static #chatVisibility(chessGame) {
    if (chessGame?.allowSpectators) return {};
    const ids = new Set([
      chessGame?.whiteUserId,
      chessGame?.blackUserId,
      chessGame?.createdByUserId,
      chessGame?.ownerGmId,
      ...(chessGame?.spectatorUserIds ?? []),
      ...game.users.filter((user) => user.isGM).map((user) => user.id)
    ]);
    const whisper = Array.from(ids).filter((id) => id && id !== AI_USER_ID && game.users.get(id));
    return whisper.length ? { whisper } : {};
  }
  static #resultText(chessGame) {
    if (chessGame.result === GAME_RESULT.WHITE) return `Победа белых: ${playerName(chessGame, "white")}.`;
    if (chessGame.result === GAME_RESULT.BLACK) return `Победа чёрных: ${playerName(chessGame, "black")}.`;
    if (chessGame.result === GAME_RESULT.DRAW) return "Ничья.";
    if (chessGame.checkMate) return "Мат.";
    if (chessGame.staleMate) return "Пат.";
    if (chessGame.check) return `Шах. Ходят ${chessGame.turn === "white" ? "белые" : "чёрные"}.`;
    return `Идёт партия. Ходят ${chessGame.turn === "white" ? "белые" : "чёрные"}.`;
  }
};

// src/services/ChessGameService.js
var ChessGameService = class {
  static async listGames(actorUser = game.user) {
    return (await ChessGameRepository.list()).map((item) => item.game).filter((chessGame) => ChessPermissionService.canView(chessGame, actorUser));
  }
  static async getGame(gameId, actorUser = game.user) {
    const found = await ChessGameRepository.get(gameId);
    if (!found?.game || !ChessPermissionService.canView(found.game, actorUser)) return null;
    return found.game;
  }
  static async createGame(payload, actorUser = game.user) {
    if (!ChessPermissionService.canCreate(payload, actorUser)) {
      throw new Error("\u0423 \u0432\u0430\u0441 \u043D\u0435\u0442 \u043F\u0440\u0430\u0432 \u0441\u043E\u0437\u0434\u0430\u0432\u0430\u0442\u044C \u0448\u0430\u0445\u043C\u0430\u0442\u043D\u044B\u0435 \u043F\u0430\u0440\u0442\u0438\u0438. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0443 \u043C\u043E\u0434\u0443\u043B\u044F.");
    }
    if (!actorUser?.active) throw new Error("Создавать партию может только активный пользователь мира.");
    if (!payload.whiteUserId || !payload.blackUserId) throw new Error("Нужно выбрать игроков за белых и чёрных.");
    if (String(payload.startFen ?? "").length > 200) throw new Error("Стартовый FEN слишком длинный.");
    const whiteIsAi = payload.whiteUserId === AI_USER_ID;
    const blackIsAi = payload.blackUserId === AI_USER_ID;
    if (whiteIsAi && blackIsAi) throw new Error("Компьютер не может играть сам с собой в этой версии.");
    if (!whiteIsAi && !game.users.get(payload.whiteUserId)) throw new Error("Пользователь за белых не найден в мире.");
    if (!blackIsAi && !game.users.get(payload.blackUserId)) throw new Error("Пользователь за чёрных не найден в мире.");
    if (!whiteIsAi && !blackIsAi && payload.whiteUserId === payload.blackUserId) throw new Error("\u0411\u0435\u043B\u044B\u043C\u0438 \u0438 \u0447\u0451\u0440\u043D\u044B\u043C\u0438 \u0434\u043E\u043B\u0436\u043D\u044B \u0438\u0433\u0440\u0430\u0442\u044C \u0440\u0430\u0437\u043D\u044B\u0435 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438.");
    const mode = whiteIsAi || blackIsAi ? GAME_MODE.PLAYER_VS_AI : GAME_MODE.PLAYER_VS_PLAYER;
    const aiColor = whiteIsAi ? COLORS.WHITE : blackIsAi ? COLORS.BLACK : null;
    const gm = game.users.find((u) => u.isGM && u.active) ?? game.users.find((u) => u.isGM);
    const allowSpectators = payload.allowSpectators ?? getSetting(SETTINGS.ALLOW_SPECTATORS_DEFAULT, true);
    const clock = ChessClockService.fromPayload(payload);
    const created = ChessGameSerializer.create({
      title: payload.title,
      whiteUserId: payload.whiteUserId,
      blackUserId: payload.blackUserId,
      whiteDisplayName: payload.whiteDisplayName,
      blackDisplayName: payload.blackDisplayName,
      ownerGmId: gm?.id ?? actorUser.id,
      createdByUserId: actorUser.id,
      fen: payload.startFen,
      allowSpectators,
      mode,
      aiColor,
      aiLevel: payload.aiLevel,
      aiDelayMinMs: payload.aiDelayMinMs,
      aiDelayMaxMs: payload.aiDelayMaxMs,
      clock
    });
    const result = await ChessGameRepository.create(created);
    return result.game;
  }
  static async makeMove(payload, actorUser = game.user) {
    const { gameId, from, to, promotion, expectedRevision } = payload;
    let finalGame = null;
    let finalMove = null;
    await ChessGameRepository.update(gameId, async (chessGame) => {
      if (!ChessPermissionService.canMove(chessGame, actorUser)) throw new Error("\u0421\u0435\u0439\u0447\u0430\u0441 \u043D\u0435 \u0432\u0430\u0448 \u0445\u043E\u0434.");
      this.#assertRevision(chessGame, expectedRevision);
      const timestamp = now();
      const expiredColor = ChessClockService.expiredColor(chessGame, timestamp);
      if (expiredColor) {
        finalGame = this.#finishByTimeout(chessGame, expiredColor, timestamp);
        return finalGame;
      }
      const result = ChessEngineAdapter.move(chessGame.fen, from, to, promotion);
      const after = result.after;
      const clockBefore = chessGame.clock ? foundry.utils.deepClone(chessGame.clock) : null;
      const clockAfter = ChessClockService.applyMove(chessGame, result.move.color, timestamp);
      const next = {
        ...chessGame,
        fen: after.fen,
        turn: after.turn,
        check: after.check,
        checkMate: after.checkMate,
        staleMate: after.staleMate,
        drawOffer: null,
        clock: clockAfter,
        revision: chessGame.revision + 1,
        updatedAt: timestamp
      };
      const moveRecord = {
        ply: chessGame.history.length + 1,
        moveNumber: result.move.moveNumber,
        color: result.move.color,
        from: result.move.from,
        to: result.move.to,
        piece: result.move.piece,
        capture: result.move.capture,
        capturedPiece: result.move.capturedPiece,
        capturedSquare: result.move.capturedSquare,
        enPassant: result.move.enPassant,
        castle: result.move.castle,
        promotion: result.move.promotion,
        notation: result.move.notation,
        fenBefore: chessGame.fen,
        fenAfter: after.fen,
        clockBefore,
        clockAfter,
        userId: actorUser.id,
        createdAt: timestamp,
        check: after.check,
        checkMate: after.checkMate,
        premove: Boolean(payload.premove)
      };
      next.history = [...chessGame.history, moveRecord];
      this.#applyAutomaticResult(next, after);
      finalGame = next;
      finalMove = moveRecord;
      return next;
    });
    if (finalMove) await ChessNotificationService.announceMove(finalGame, finalMove);
    if (finalGame?.status === GAME_STATUS.FINISHED) await ChessNotificationService.announceResult(finalGame);
    return finalGame;
  }
  static async makeAiMove(payload, actorUser = game.user) {
    if (!actorUser?.isGM) throw new Error("\u0425\u043E\u0434 \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u0430 \u043C\u043E\u0436\u0435\u0442 \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u0442\u044C \u0442\u043E\u043B\u044C\u043A\u043E \u0430\u043A\u0442\u0438\u0432\u043D\u044B\u0439 \u0413\u041C-\u043A\u043B\u0438\u0435\u043D\u0442.");
    const { gameId, expectedRevision } = payload;
    let finalGame = null;
    let finalMove = null;
    await ChessGameRepository.update(gameId, async (chessGame) => {
      if (chessGame.status !== GAME_STATUS.ACTIVE) throw new Error("\u041F\u0430\u0440\u0442\u0438\u044F \u043D\u0435 \u0430\u043A\u0442\u0438\u0432\u043D\u0430.");
      if (chessGame.mode !== GAME_MODE.PLAYER_VS_AI || !chessGame.aiColor) throw new Error("\u0412 \u044D\u0442\u043E\u0439 \u043F\u0430\u0440\u0442\u0438\u0438 \u043D\u0435\u0442 \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u043D\u043E\u0433\u043E \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430.");
      if (chessGame.turn !== chessGame.aiColor) throw new Error("\u0421\u0435\u0439\u0447\u0430\u0441 \u043D\u0435 \u0445\u043E\u0434 \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u0430.");
      this.#assertRevision(chessGame, expectedRevision);
      const timestamp = now();
      const expiredColor = ChessClockService.expiredColor(chessGame, timestamp);
      if (expiredColor) {
        finalGame = this.#finishByTimeout(chessGame, expiredColor, timestamp);
        return finalGame;
      }
      const result = ChessEngineAdapter.calculateAiMove(chessGame.fen, chessGame.aiLevel);
      const after = result.after;
      const clockBefore = chessGame.clock ? foundry.utils.deepClone(chessGame.clock) : null;
      const clockAfter = ChessClockService.applyMove(chessGame, result.move.color, timestamp);
      const next = {
        ...chessGame,
        fen: after.fen,
        turn: after.turn,
        check: after.check,
        checkMate: after.checkMate,
        staleMate: after.staleMate,
        drawOffer: null,
        clock: clockAfter,
        revision: chessGame.revision + 1,
        updatedAt: timestamp
      };
      const moveRecord = {
        ply: chessGame.history.length + 1,
        moveNumber: result.move.moveNumber,
        color: result.move.color,
        from: result.move.from,
        to: result.move.to,
        piece: result.move.piece,
        capture: result.move.capture,
        capturedPiece: result.move.capturedPiece,
        capturedSquare: result.move.capturedSquare,
        enPassant: result.move.enPassant,
        castle: result.move.castle,
        promotion: result.move.promotion,
        notation: result.move.notation,
        fenBefore: chessGame.fen,
        fenAfter: after.fen,
        clockBefore,
        clockAfter,
        userId: AI_USER_ID,
        ai: true,
        aiLevel: chessGame.aiLevel,
        createdAt: timestamp,
        check: after.check,
        checkMate: after.checkMate
      };
      next.history = [...chessGame.history, moveRecord];
      this.#applyAutomaticResult(next, after);
      finalGame = next;
      finalMove = moveRecord;
      return next;
    });
    if (finalMove) await ChessNotificationService.announceMove(finalGame, finalMove);
    if (finalGame?.status === GAME_STATUS.FINISHED) await ChessNotificationService.announceResult(finalGame);
    return finalGame;
  }
  static async setFen(payload, actorUser = game.user) {
    if (String(payload?.fen ?? "").length > 200) throw new Error("FEN слишком длинный.");
    let finalGame = null;
    await ChessGameRepository.update(payload.gameId, async (chessGame) => {
      if (!ChessPermissionService.canManageFen(chessGame, actorUser)) throw new Error("FEN \u043C\u043E\u0436\u0435\u0442 \u043C\u0435\u043D\u044F\u0442\u044C \u0442\u043E\u043B\u044C\u043A\u043E \u0413\u041C.");
      this.#assertRevision(chessGame, payload.expectedRevision);
      const state = ChessEngineAdapter.validateFen(payload.fen);
      finalGame = {
        ...chessGame,
        status: GAME_STATUS.ACTIVE,
        fen: state.fen,
        turn: state.turn,
        check: state.check,
        checkMate: state.checkMate,
        staleMate: state.staleMate,
        result: null,
        resultReason: null,
        resultText: null,
        drawOffer: null,
        clock: ChessClockService.resetStart(chessGame.clock, now()),
        revision: chessGame.revision + 1,
        updatedAt: now(),
        history: [
          ...chessGame.history,
          {
            ply: chessGame.history.length + 1,
            manual: true,
            text: "FEN \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D \u0413\u041C\u043E\u043C",
            fenBefore: chessGame.fen,
            fenAfter: state.fen,
            userId: actorUser.id,
            createdAt: now()
          }
        ]
      };
      this.#applyAutomaticResult(finalGame, state);
      return finalGame;
    });
    return finalGame;
  }
  static async resign(payload, actorUser = game.user) {
    let finalGame = null;
    await ChessGameRepository.update(payload.gameId, async (chessGame) => {
      if (chessGame.status !== GAME_STATUS.ACTIVE) throw new Error("Сдаться можно только в активной партии.");
      if (!ChessPermissionService.userColor(chessGame, actorUser.id)) throw new Error("Сдаться может только участник партии.");
      this.#assertRevision(chessGame, payload.expectedRevision);
      const color = ChessPermissionService.userColor(chessGame, actorUser.id);
      const winner = color === COLORS.WHITE ? GAME_RESULT.BLACK : GAME_RESULT.WHITE;
      finalGame = this.#finish(chessGame, winner, RESULT_REASON.RESIGNATION, `${playerName(chessGame, color)} \u0441\u0434\u0430\u043B\u0441\u044F.`);
      return finalGame;
    });
    await ChessNotificationService.announceResult(finalGame);
    return finalGame;
  }
  static async offerDraw(payload, actorUser = game.user) {
    return ChessGameRepository.update(payload.gameId, async (chessGame) => {
      if (chessGame.status !== GAME_STATUS.ACTIVE) throw new Error("Предложить ничью можно только в активной партии.");
      if (chessGame.drawOffer) throw new Error("Предложение ничьей уже ожидает ответа.");
      if (chessGame.mode === GAME_MODE.PLAYER_VS_AI) throw new Error("Компьютеру нельзя предложить ничью.");
      const color = ChessPermissionService.userColor(chessGame, actorUser.id);
      if (!color) throw new Error("\u041D\u0438\u0447\u044C\u044E \u043C\u043E\u0436\u0435\u0442 \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0438\u0442\u044C \u0442\u043E\u043B\u044C\u043A\u043E \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A \u043F\u0430\u0440\u0442\u0438\u0438.");
      this.#assertRevision(chessGame, payload.expectedRevision);
      return {
        ...chessGame,
        drawOffer: {
          fromUserId: actorUser.id,
          color,
          createdAt: now()
        },
        revision: chessGame.revision + 1,
        updatedAt: now()
      };
    }).then((r) => r.game);
  }
  static async acceptDraw(payload, actorUser = game.user) {
    let finalGame = null;
    await ChessGameRepository.update(payload.gameId, async (chessGame) => {
      if (chessGame.status !== GAME_STATUS.ACTIVE) throw new Error("Принять ничью можно только в активной партии.");
      if (!chessGame.drawOffer) throw new Error("Сейчас нет предложения ничьей.");
      if (chessGame.drawOffer.fromUserId === actorUser.id) throw new Error("\u041D\u0435\u043B\u044C\u0437\u044F \u043F\u0440\u0438\u043D\u044F\u0442\u044C \u0441\u043E\u0431\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u0435 \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u043D\u0438\u0447\u044C\u0435\u0439.");
      if (!ChessPermissionService.userColor(chessGame, actorUser.id)) throw new Error("\u041F\u0440\u0438\u043D\u044F\u0442\u044C \u043D\u0438\u0447\u044C\u044E \u043C\u043E\u0436\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A \u043F\u0430\u0440\u0442\u0438\u0438.");
      this.#assertRevision(chessGame, payload.expectedRevision);
      finalGame = this.#finish(chessGame, GAME_RESULT.DRAW, RESULT_REASON.AGREEMENT, "\u041D\u0438\u0447\u044C\u044F \u043F\u043E \u0441\u043E\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u044E \u0441\u0442\u043E\u0440\u043E\u043D.");
      return finalGame;
    });
    await ChessNotificationService.announceResult(finalGame);
    return finalGame;
  }
  static async declineDraw(payload, actorUser = game.user) {
    return ChessGameRepository.update(payload.gameId, async (chessGame) => {
      if (chessGame.status !== GAME_STATUS.ACTIVE) throw new Error("Отклонить ничью можно только в активной партии.");
      if (!chessGame.drawOffer) throw new Error("Сейчас нет предложения ничьей.");
      if (!ChessPermissionService.userColor(chessGame, actorUser.id) && !actorUser.isGM) throw new Error("\u041E\u0442\u043A\u043B\u043E\u043D\u0438\u0442\u044C \u043D\u0438\u0447\u044C\u044E \u043C\u043E\u0436\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A \u043F\u0430\u0440\u0442\u0438\u0438.");
      this.#assertRevision(chessGame, payload.expectedRevision);
      return {
        ...chessGame,
        drawOffer: null,
        revision: chessGame.revision + 1,
        updatedAt: now()
      };
    }).then((r) => r.game);
  }
  static async pauseClock(payload, actorUser = game.user) {
    return ChessGameRepository.update(payload.gameId, async (chessGame) => {
      if (!ChessPermissionService.canManageFen(chessGame, actorUser)) throw new Error("\u041F\u0440\u0438\u043E\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0442\u044C \u0447\u0430\u0441\u044B \u043C\u043E\u0436\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0413\u041C.");
      this.#assertRevision(chessGame, payload.expectedRevision);
      if (chessGame.status !== GAME_STATUS.ACTIVE) throw new Error("\u0427\u0430\u0441\u044B \u043C\u043E\u0436\u043D\u043E \u043F\u0440\u0438\u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0442\u043E\u043B\u044C\u043A\u043E \u0432 \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0439 \u043F\u0430\u0440\u0442\u0438\u0438.");
      if (!chessGame.clock?.enabled) throw new Error("\u0412 \u044D\u0442\u043E\u0439 \u043F\u0430\u0440\u0442\u0438\u0438 \u043D\u0435\u0442 \u0447\u0430\u0441\u043E\u0432.");
      if (chessGame.clock.paused) return chessGame;
      return {
        ...chessGame,
        clock: ChessClockService.pause(chessGame, now()),
        revision: chessGame.revision + 1,
        updatedAt: now()
      };
    }).then((r) => r.game);
  }
  static async resumeClock(payload, actorUser = game.user) {
    return ChessGameRepository.update(payload.gameId, async (chessGame) => {
      if (!ChessPermissionService.canManageFen(chessGame, actorUser)) throw new Error("\u0417\u0430\u043F\u0443\u0441\u043A\u0430\u0442\u044C \u0447\u0430\u0441\u044B \u043C\u043E\u0436\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0413\u041C.");
      this.#assertRevision(chessGame, payload.expectedRevision);
      if (chessGame.status !== GAME_STATUS.ACTIVE) throw new Error("\u0427\u0430\u0441\u044B \u043C\u043E\u0436\u043D\u043E \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0442\u043E\u043B\u044C\u043A\u043E \u0432 \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0439 \u043F\u0430\u0440\u0442\u0438\u0438.");
      if (!chessGame.clock?.enabled) throw new Error("\u0412 \u044D\u0442\u043E\u0439 \u043F\u0430\u0440\u0442\u0438\u0438 \u043D\u0435\u0442 \u0447\u0430\u0441\u043E\u0432.");
      if (!chessGame.clock.paused) return chessGame;
      return {
        ...chessGame,
        clock: ChessClockService.resume(chessGame.clock, now()),
        revision: chessGame.revision + 1,
        updatedAt: now()
      };
    }).then((r) => r.game);
  }
  static async undoLastMove(payload, actorUser = game.user) {
    let finalGame = null;
    await ChessGameRepository.update(payload.gameId, async (chessGame) => {
      if (chessGame.status === GAME_STATUS.ARCHIVED) throw new Error("Сначала верните партию из архива.");
      if (!actorUser?.isGM && !ChessPermissionService.userColor(chessGame, actorUser?.id)) {
        throw new Error("\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u0445\u043E\u0434 \u043C\u043E\u0436\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A \u043F\u0430\u0440\u0442\u0438\u0438 \u0438\u043B\u0438 \u0413\u041C.");
      }
      this.#assertRevision(chessGame, payload.expectedRevision);
      const history = Array.isArray(chessGame.history) ? [...chessGame.history] : [];
      const undoIndex = this.#undoStartIndexForUser(chessGame, history, actorUser);
      if (undoIndex < 0) throw new Error("\u041D\u0435\u0442 \u0432\u0430\u0448\u0435\u0433\u043E \u0445\u043E\u0434\u0430, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u043C\u043E\u0436\u043D\u043E \u043E\u0442\u043C\u0435\u043D\u0438\u0442\u044C.");
      const anchor = history[undoIndex];
      if (!anchor?.fenBefore) throw new Error("\u0412\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0439 \u0445\u043E\u0434 \u043D\u0435\u043B\u044C\u0437\u044F \u043E\u0442\u043C\u0435\u043D\u0438\u0442\u044C: \u043D\u0435\u0442 \u0438\u0441\u0445\u043E\u0434\u043D\u043E\u0439 \u043F\u043E\u0437\u0438\u0446\u0438\u0438.");
      const revertedHistory = history.slice(0, undoIndex);
      const state = ChessEngineAdapter.status(anchor.fenBefore);
      const timestamp = now();
      finalGame = {
        ...chessGame,
        status: GAME_STATUS.ACTIVE,
        fen: state.fen,
        turn: state.turn,
        check: state.check,
        checkMate: state.checkMate,
        staleMate: state.staleMate,
        result: null,
        resultReason: null,
        resultText: null,
        drawOffer: null,
        clock: anchor.clockBefore ?? ChessClockService.resetStart(chessGame.clock, timestamp),
        history: revertedHistory,
        revision: chessGame.revision + 1,
        updatedAt: timestamp
      };
      return finalGame;
    });
    return finalGame;
  }
  static async archiveGame(payload, actorUser = game.user) {
    return ChessGameRepository.update(payload.gameId, async (chessGame) => {
      if (!ChessPermissionService.canArchive(chessGame, actorUser)) throw new Error("Архивировать партию может только ГМ.");
      if (chessGame.status === GAME_STATUS.ARCHIVED) return chessGame;
      return {
        ...chessGame,
        status: GAME_STATUS.ARCHIVED,
        clock: ChessClockService.stop(chessGame.clock),
        archivedAt: now(),
        revision: chessGame.revision + 1,
        updatedAt: now()
      };
    }).then((r) => r.game);
  }
  static async deleteGame(payload, actorUser = game.user) {
    const chessGame = await this.getGame(payload.gameId, actorUser);
    if (!chessGame) throw new Error("Партия не найдена или недоступна.");
    if (!ChessPermissionService.canDelete(chessGame, actorUser)) throw new Error("Удалить партию может только ГМ.");
    const audience = {
      allowSpectators: chessGame.allowSpectators,
      whiteUserId: chessGame.whiteUserId,
      blackUserId: chessGame.blackUserId,
      spectatorUserIds: [...chessGame.spectatorUserIds ?? []]
    };
    await ChessGameRepository.delete(payload.gameId);
    return { deleted: true, gameId: payload.gameId, audience };
  }
  static async renameGame(payload, actorUser = game.user) {
    const title = String(payload.title ?? "").trim().slice(0, 120);
    if (!title) throw new Error("\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043F\u0430\u0440\u0442\u0438\u0438 \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C \u043F\u0443\u0441\u0442\u044B\u043C.");
    return ChessGameRepository.update(payload.gameId, async (chessGame) => {
      if (!ChessPermissionService.canArchive(chessGame, actorUser)) throw new Error("\u041F\u0435\u0440\u0435\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u0442\u044C \u043F\u0430\u0440\u0442\u0438\u044E \u043C\u043E\u0436\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0413\u041C.");
      this.#assertRevision(chessGame, payload.expectedRevision);
      return {
        ...chessGame,
        title,
        revision: chessGame.revision + 1,
        updatedAt: now()
      };
    }).then((r) => r.game);
  }
  static async unarchiveGame(payload, actorUser = game.user) {
    return ChessGameRepository.update(payload.gameId, async (chessGame) => {
      if (!ChessPermissionService.canArchive(chessGame, actorUser)) throw new Error("Вернуть партию из архива может только ГМ.");
      if (chessGame.status !== GAME_STATUS.ARCHIVED) throw new Error("Партия не находится в архиве.");
      const state = ChessEngineAdapter.status(chessGame.fen);
      return {
        ...chessGame,
        status: chessGame.result ? GAME_STATUS.FINISHED : GAME_STATUS.ACTIVE,
        turn: state.turn,
        check: state.check,
        checkMate: state.checkMate,
        staleMate: state.staleMate,
        clock: chessGame.result ? ChessClockService.stop(chessGame.clock) : ChessClockService.resetStart(chessGame.clock, now()),
        archivedAt: null,
        revision: chessGame.revision + 1,
        updatedAt: now()
      };
    }).then((r) => r.game);
  }
  static async rematchGame(payload, actorUser = game.user) {
    const base = await this.getGame(payload.gameId, actorUser);
    if (!base) throw new Error("\u041F\u0430\u0440\u0442\u0438\u044F \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430.");
    if (!ChessPermissionService.canRematch(base, actorUser)) throw new Error("\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u0440\u0435\u0432\u0430\u043D\u0448 \u043C\u043E\u0436\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0413\u041C \u0438\u043B\u0438 \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A \u043F\u0430\u0440\u0442\u0438\u0438.");
    const timestamp = now();
    const clock = base.clock?.enabled ? ChessClockService.create({ enabled: true, initialMs: base.clock.initialMs, incrementMs: base.clock.incrementMs }, timestamp) : null;
    const whiteUserId = payload.swapColors === false ? base.whiteUserId : base.blackUserId;
    const blackUserId = payload.swapColors === false ? base.blackUserId : base.whiteUserId;
    const whiteIsAi = whiteUserId === AI_USER_ID;
    const blackIsAi = blackUserId === AI_USER_ID;
    const created = ChessGameSerializer.create({
      title: String(payload.title || `Реванш: ${base.title}`).trim().slice(0, 120),
      whiteUserId,
      blackUserId,
      ownerGmId: base.ownerGmId ?? game.users.find((u) => u.isGM && u.active)?.id ?? actorUser.id,
      createdByUserId: actorUser.id,
      allowSpectators: base.allowSpectators,
      mode: whiteIsAi || blackIsAi ? GAME_MODE.PLAYER_VS_AI : GAME_MODE.PLAYER_VS_PLAYER,
      aiColor: whiteIsAi ? COLORS.WHITE : blackIsAi ? COLORS.BLACK : null,
      aiLevel: base.aiLevel,
      aiDelayMinMs: base.aiDelayMinMs,
      aiDelayMaxMs: base.aiDelayMaxMs,
      whiteDisplayName: payload.swapColors === false ? base.whiteDisplayName : base.blackDisplayName,
      blackDisplayName: payload.swapColors === false ? base.blackDisplayName : base.whiteDisplayName,
      clock,
      rematchOfGameId: base.id
    });
    const result = await ChessGameRepository.create(created);
    return result.game;
  }
  static async importGame(payload, actorUser = game.user) {
    if (!actorUser?.isGM) throw new Error("\u0418\u043C\u043F\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043F\u0430\u0440\u0442\u0438\u0438 \u043C\u043E\u0436\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0413\u041C.");
    const source = payload?.game ?? payload;
    if (!source || typeof source !== "object") throw new Error("Файл не содержит данные шахматной партии.");
    const serializedSource = JSON.stringify(source);
    if (serializedSource.length > 5 * 1024 * 1024) throw new Error("Данные партии слишком велики. Максимальный размер импорта: 5 МБ.");
    if (!String(source.fen ?? "").trim()) throw new Error("В импортируемой партии отсутствует FEN-позиция.");
    if (String(source.fen).length > 200) throw new Error("FEN в импортируемой партии слишком длинный.");
    if (Array.isArray(source.history) && source.history.length > MAX_CHESS_HISTORY_RECORDS) throw new Error(`История партии слишком длинная. Максимум: ${MAX_CHESS_HISTORY_RECORDS} записей.`);
    const normalized = ChessGameSerializer.normalize(source);
    const imported = {
      ...normalized,
      id: randomId(),
      title: String(payload?.title || `Импорт: ${normalized.title}`).trim().slice(0, 120),
      ownerGmId: actorUser.id,
      createdByUserId: actorUser.id,
      importedFromGameId: normalized.id,
      importedAt: now(),
      createdAt: now(),
      revision: 0,
      updatedAt: now()
    };
    const result = await ChessGameRepository.create(imported);
    return result.game;
  }
  static async postGameCard(payload, actorUser = game.user) {
    const chessGame = await this.getGame(payload.gameId, actorUser);
    if (!chessGame) throw new Error("\u041F\u0430\u0440\u0442\u0438\u044F \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430.");
    if (!ChessPermissionService.canView(chessGame, actorUser)) throw new Error("\u0423 \u0432\u0430\u0441 \u043D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0430 \u043A \u044D\u0442\u043E\u0439 \u043F\u0430\u0440\u0442\u0438\u0438.");
    await ChessNotificationService.postGameCard(chessGame);
    return { posted: true, gameId: chessGame.id };
  }
  static async checkClockFlags(actorUser = game.user) {
    if (!actorUser?.isGM) return [];
    const changed = [];
    const games = await ChessGameRepository.list();
    for (const item of games) {
      const chessGame = item.game;
      if (chessGame.status !== GAME_STATUS.ACTIVE || !chessGame.clock?.enabled) continue;
      const timestamp = now();
      const expiredColor = ChessClockService.expiredColor(chessGame, timestamp);
      if (!expiredColor) continue;
      let finalGame = null;
      await ChessGameRepository.update(chessGame.id, async (latest) => {
        const latestExpired = ChessClockService.expiredColor(latest, now());
        if (!latestExpired) return latest;
        finalGame = this.#finishByTimeout(latest, latestExpired, now());
        return finalGame;
      });
      if (finalGame) {
        changed.push(finalGame);
        await ChessNotificationService.announceResult(finalGame);
      }
    }
    return changed;
  }
  static #undoStartIndexForUser(chessGame, history, actorUser) {
    if (!Array.isArray(history) || !history.length) return -1;
    let segmentStart = 0;
    for (let index = history.length - 1; index >= 0; index -= 1) {
      if (history[index]?.manual) {
        segmentStart = index + 1;
        break;
      }
    }
    const userColor = ChessPermissionService.userColor(chessGame, actorUser?.id);
    if (userColor) {
      for (let index = history.length - 1; index >= segmentStart; index -= 1) {
        const record = history[index];
        if (!record || record.manual || !record.fenBefore) continue;
        if (record.userId === actorUser.id || record.color === userColor) return index;
      }
      return -1;
    }
    if (actorUser?.isGM) {
      for (let index = history.length - 1; index >= segmentStart; index -= 1) {
        const record = history[index];
        if (!record || record.manual || !record.fenBefore || record.ai) continue;
        if (record.userId && record.userId !== AI_USER_ID) return index;
      }
      for (let index = history.length - 1; index >= segmentStart; index -= 1) {
        const record = history[index];
        if (!record || record.manual || !record.fenBefore) continue;
        return index;
      }
    }
    return -1;
  }
  static #applyAutomaticResult(chessGame, engineState) {
    if (engineState.checkMate) {
      const winner = engineState.turn === COLORS.WHITE ? GAME_RESULT.BLACK : GAME_RESULT.WHITE;
      Object.assign(chessGame, this.#finish(chessGame, winner, RESULT_REASON.CHECKMATE, "Мат.", now(), false));
      return;
    }
    if (engineState.staleMate) {
      Object.assign(chessGame, this.#finish(chessGame, GAME_RESULT.DRAW, RESULT_REASON.STALEMATE, "Пат.", now(), false));
      return;
    }
    if (engineState.halfMove >= 100) {
      Object.assign(chessGame, this.#finish(chessGame, GAME_RESULT.DRAW, RESULT_REASON.FIFTY_MOVE, "Ничья по правилу 50 ходов.", now(), false));
      return;
    }
    if (this.#isThreefoldRepetition(chessGame)) {
      Object.assign(chessGame, this.#finish(chessGame, GAME_RESULT.DRAW, RESULT_REASON.THREEFOLD_REPETITION, "Ничья по троекратному повторению позиции.", now(), false));
    }
  }
  static #isThreefoldRepetition(chessGame) {
    const currentKey = this.#positionRepetitionKey(chessGame?.fen);
    if (!currentKey) return false;
    const positions = [];
    let segmentStarted = false;
    for (const record of Array.isArray(chessGame?.history) ? chessGame.history : []) {
      if (record?.manual) {
        positions.length = 0;
        const manualFen = record.fenAfter || record.fenBefore;
        if (manualFen) {
          positions.push(manualFen);
          segmentStarted = true;
        } else {
          segmentStarted = false;
        }
        continue;
      }
      if (!segmentStarted && record?.fenBefore) {
        positions.push(record.fenBefore);
        segmentStarted = true;
      }
      if (record?.fenAfter) positions.push(record.fenAfter);
    }
    if (!positions.length && chessGame?.fen) positions.push(chessGame.fen);
    let count = 0;
    for (const fen of positions) {
      if (this.#positionRepetitionKey(fen) === currentKey) count += 1;
      if (count >= 3) return true;
    }
    return false;
  }
  static #positionRepetitionKey(fen) {
    const parts = String(fen ?? "").trim().split(/\s+/);
    if (parts.length < 4) return null;
    return parts.slice(0, 4).join(" ");
  }
  static #finish(chessGame, result, reason, text, timestamp = now(), incrementRevision = true) {
    return {
      ...chessGame,
      status: GAME_STATUS.FINISHED,
      result,
      resultReason: reason,
      resultText: text,
      drawOffer: null,
      clock: ChessClockService.stop(chessGame.clock),
      revision: chessGame.revision + (incrementRevision ? 1 : 0),
      updatedAt: timestamp
    };
  }
  static #finishByTimeout(chessGame, expiredColor, timestamp = now()) {
    const remaining = ChessClockService.remaining(chessGame, timestamp);
    const frozenClock = chessGame.clock?.enabled ? {
      ...chessGame.clock,
      whiteMs: remaining.whiteMs,
      blackMs: remaining.blackMs,
      startedAt: null,
      paused: true,
      pausedAt: timestamp
    } : null;
    const winner = expiredColor === COLORS.WHITE ? GAME_RESULT.BLACK : GAME_RESULT.WHITE;
    const loserText = playerName(chessGame, expiredColor);
    return {
      ...chessGame,
      status: GAME_STATUS.FINISHED,
      result: winner,
      resultReason: RESULT_REASON.TIMEOUT,
      resultText: `${loserText} \u043F\u0440\u043E\u0438\u0433\u0440\u0430\u043B \u043F\u043E \u0432\u0440\u0435\u043C\u0435\u043D\u0438.`,
      drawOffer: null,
      clock: frozenClock,
      revision: chessGame.revision + 1,
      updatedAt: timestamp
    };
  }
  static #assertRevision(chessGame, expectedRevision) {
    if (expectedRevision === void 0 || expectedRevision === null) return;
    if (Number(expectedRevision) !== Number(chessGame.revision)) {
      throw new Error("\u041F\u0430\u0440\u0442\u0438\u044F \u0443\u0436\u0435 \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0430\u0441\u044C. \u041E\u043A\u043D\u043E \u0431\u0443\u0434\u0435\u0442 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u043E, \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435.");
    }
  }
};

// src/network/ChessActionRouter.js
var ChessActionRouter = class {
  static async handle(action, payload, actorUser) {
    switch (action) {
      case "list-games":
        return ChessGameService.listGames(actorUser);
      case "get-game":
        return ChessGameService.getGame(payload.gameId, actorUser);
      case "create-game":
        return ChessGameService.createGame(payload, actorUser);
      case "make-move":
        return ChessGameService.makeMove(payload, actorUser);
      case "make-ai-move":
        return ChessGameService.makeAiMove(payload, actorUser);
      case "set-fen":
        return ChessGameService.setFen(payload, actorUser);
      case "resign":
        return ChessGameService.resign(payload, actorUser);
      case "offer-draw":
        return ChessGameService.offerDraw(payload, actorUser);
      case "accept-draw":
        return ChessGameService.acceptDraw(payload, actorUser);
      case "decline-draw":
        return ChessGameService.declineDraw(payload, actorUser);
      case "pause-clock":
        return ChessGameService.pauseClock(payload, actorUser);
      case "resume-clock":
        return ChessGameService.resumeClock(payload, actorUser);
      case "undo-last-move":
        return ChessGameService.undoLastMove(payload, actorUser);
      case "rename-game":
        return ChessGameService.renameGame(payload, actorUser);
      case "archive-game":
        return ChessGameService.archiveGame(payload, actorUser);
      case "unarchive-game":
        return ChessGameService.unarchiveGame(payload, actorUser);
      case "rematch-game":
        return ChessGameService.rematchGame(payload, actorUser);
      case "import-game":
        return ChessGameService.importGame(payload, actorUser);
      case "post-game-card":
        return ChessGameService.postGameCard(payload, actorUser);
      case "delete-game":
        return ChessGameService.deleteGame(payload, actorUser);
      case "check-clock-flags":
        return ChessGameService.checkClockFlags(actorUser);
      default:
        throw new Error(`\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u043E\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435 \u0448\u0430\u0445\u043C\u0430\u0442\u043D\u043E\u0433\u043E \u043C\u043E\u0434\u0443\u043B\u044F: ${action}`);
    }
  }
};

// src/network/ChessSocketService.js
var SOCKET_FUNCTIONS = Object.freeze({
  HANDLE_ACTION: "handleAction",
  CLIENT_CHANGED: "clientGameChanged",
  CLIENT_INVITE: "clientInvite",
  CLIENT_TURN: "clientTurnNotification",
  CLIENT_SOUND: "clientSound"
});
var SOCKET_READY_TIMEOUT_MS = 5e3;
var ChessSocketService = class {
  static #socket = null;
  static #initialized = false;
  static #readyPromise = null;
  static #resolveReady = null;
  static #rejectReady = null;
  static #lastRegisterError = null;
  static #aiTimers = /* @__PURE__ */ new Map();
  static #clockInterval = null;
  static initialize() {
    if (this.#initialized) return;
    this.#initialized = true;
    this.#readyPromise = new Promise((resolve, reject) => {
      this.#resolveReady = resolve;
      this.#rejectReady = reject;
    });
    this.#readyPromise.catch(() => void 0);
    if (!game.modules.get("socketlib")?.active) {
      const error = new Error("\u0414\u043B\u044F \u0448\u0430\u0445\u043C\u0430\u0442\u043D\u043E\u0433\u043E \u043C\u043E\u0434\u0443\u043B\u044F \u043D\u0443\u0436\u0435\u043D \u0430\u043A\u0442\u0438\u0432\u043D\u044B\u0439 \u043C\u043E\u0434\u0443\u043B\u044C socketlib.");
      this.#lastRegisterError = error;
      this.#rejectReady?.(error);
      globalThis.ui?.notifications?.error(error.message);
      return;
    }
    Hooks.once("socketlib.ready", () => this.#tryRegister("socketlib.ready"));
    Hooks.once("ready", () => this.#tryRegister("foundry.ready"));
    for (const delay of [0, 100, 500, 1500, 3e3]) {
      setTimeout(() => this.#tryRegister(`delayed-${delay}`), delay);
    }
  }
  static isReady() {
    return Boolean(this.#socket);
  }
  static async request(action, payload = {}) {
    const actorUserId = game.user.id;
    let data = null;
    if (game.user.isGM) {
      data = await ChessActionRouter.handle(action, payload, game.user);
      await this.#afterAction(action, payload, data);
    } else {
      await this.#ensureReady();
      if (!this.hasActiveGm()) throw new Error("\u041D\u0435\u0442 \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0433\u043E \u0413\u041C-\u043A\u043B\u0438\u0435\u043D\u0442\u0430 \u0434\u043B\u044F \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0438 \u0448\u0430\u0445\u043C\u0430\u0442\u043D\u043E\u0439 \u043F\u0430\u0440\u0442\u0438\u0438. \u041F\u043E\u043F\u0440\u043E\u0441\u0438\u0442\u0435 \u0413\u041C\u0430 \u0437\u0430\u0439\u0442\u0438 \u0432 \u043C\u0438\u0440.");
      data = await this.#socket.executeAsGM(SOCKET_FUNCTIONS.HANDLE_ACTION, action, payload, actorUserId);
    }
    return data;
  }
  static async broadcastChanged(gameId = null, audienceGame = null) {
    Hooks.callAll(`${MODULE_ID}.changed`, gameId ?? null);
    if (!this.#socket) return;
    const recipients = game.users.filter((user) => user.active && user.id !== game.user.id).filter((user) => !audienceGame || ChessPermissionService.canView(audienceGame, user)).map((user) => user.id);
    if (!recipients.length) return;
    try {
      if (typeof this.#socket.executeForUsers === "function") {
        await this.#socket.executeForUsers(SOCKET_FUNCTIONS.CLIENT_CHANGED, recipients, gameId ?? null);
        return;
      }
      await this.#executeForActiveUsers(SOCKET_FUNCTIONS.CLIENT_CHANGED, gameId ?? null, recipients);
    } catch (error) {
      console.warn(`${MODULE_ID} | Failed to broadcast chess change`, error);
    }
  }
  static hasActiveGm() {
    return Boolean(game.users.find((user) => user.isGM && user.active));
  }
  static async inviteUsers(userIds = [], gameId = null) {
    const recipients = Array.from(new Set(
      userIds.filter(Boolean).filter((id) => id !== game.user.id).filter((id) => game.users.get(id)?.active)
    ));
    if (!recipients.length || !gameId) return;
    try {
      await this.#ensureReady();
      if (typeof this.#socket.executeForUsers === "function") {
        await this.#socket.executeForUsers(SOCKET_FUNCTIONS.CLIENT_INVITE, recipients, gameId);
        return;
      }
      await this.#executeForActiveUsers(SOCKET_FUNCTIONS.CLIENT_INVITE, gameId, recipients);
    } catch (error) {
      console.warn(`${MODULE_ID} | Failed to send chess invite to ${recipients.map(userName).join(", ")}`, error);
      ui.notifications?.warn(`\u0428\u0430\u0445\u043C\u0430\u0442\u043D\u0430\u044F \u043F\u0430\u0440\u0442\u0438\u044F \u0441\u043E\u0437\u0434\u0430\u043D\u0430, \u043D\u043E \u043F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435 \u043D\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E: ${error.message}`);
    }
  }
  static startClockMaintenance() {
    if (this.#clockInterval) return;
    this.#clockInterval = setInterval(async () => {
      if (!isPrimaryGm()) return;
      try {
        const changed = await ChessActionRouter.handle("check-clock-flags", {}, game.user);
        if ((changed ?? []).length) await this.#playActionSound("check-clock-flags", changed);
        for (const chessGame of changed ?? []) await this.broadcastChanged(chessGame.id, chessGame);
      } catch (error) {
        console.warn(`${MODULE_ID} | Clock maintenance failed`, error);
      }
    }, 1e3);
  }
  static async wakeAiTurns() {
    if (!isPrimaryGm()) return 0;
    const games = await ChessActionRouter.handle("list-games", {}, game.user);
    let scheduled = 0;
    for (const chessGame of games) {
      if (this.#scheduleAiTurn(chessGame)) scheduled += 1;
    }
    return scheduled;
  }
  static async forceAiMove(gameId) {
    if (!game.user.isGM) throw new Error("\u041F\u0440\u0438\u043D\u0443\u0434\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0445\u043E\u0434 \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u0430 \u043C\u043E\u0436\u0435\u0442 \u0432\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u044C \u0442\u043E\u043B\u044C\u043A\u043E \u0413\u041C.");
    const latest = await ChessActionRouter.handle("get-game", { gameId }, game.user);
    if (!latest) throw new Error("\u041F\u0430\u0440\u0442\u0438\u044F \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430.");
    const result = await ChessActionRouter.handle("make-ai-move", { gameId: latest.id, expectedRevision: latest.revision }, game.user);
    await this.#afterAction("make-ai-move", { gameId: latest.id }, result);
    return result;
  }
  static debugStatus() {
    const socketlibModule = game.modules.get("socketlib");
    const chessModule = game.modules.get(MODULE_ID);
    const api = this.#getSocketlibApi();
    return {
      initialized: this.#initialized,
      ready: Boolean(this.#socket),
      socketlibActive: Boolean(socketlibModule?.active),
      chessModuleActive: Boolean(chessModule?.active),
      chessModuleSocketEnabled: Boolean(chessModule?.socket),
      hasSocketlibGlobal: Boolean(globalThis.socketlib),
      hasSocketlibWindow: Boolean(globalThis.window?.socketlib),
      hasSocketlibApi: Boolean(api),
      hasRegisterModule: Boolean(api?.registerModule),
      activeGm: game.users.find((user) => user.isGM && user.active)?.name ?? null,
      lastRegisterError: this.#lastRegisterError?.message ?? null
    };
  }
  static #tryRegister(source = "manual") {
    if (this.#socket) return true;
    const api = this.#getSocketlibApi();
    if (!api?.registerModule) return false;
    try {
      const socket = api.registerModule(MODULE_ID);
      if (!socket?.register) {
        throw new Error('socketlib \u043D\u0435 \u0432\u044B\u0434\u0430\u043B socket \u0434\u043B\u044F \u043C\u043E\u0434\u0443\u043B\u044F. \u041E\u0431\u044B\u0447\u043D\u043E \u043F\u0440\u0438\u0447\u0438\u043D\u0430 \u0432 \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0438 "socket": true \u0432 module.json \u0438\u043B\u0438 \u0432 \u0442\u043E\u043C, \u0447\u0442\u043E \u043C\u0438\u0440 \u043D\u0435 \u0431\u044B\u043B \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0449\u0435\u043D \u043F\u043E\u0441\u043B\u0435 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F manifest.');
      }
      socket.register(SOCKET_FUNCTIONS.HANDLE_ACTION, this.#handleAction.bind(this));
      socket.register(SOCKET_FUNCTIONS.CLIENT_CHANGED, this.#clientChanged.bind(this));
      socket.register(SOCKET_FUNCTIONS.CLIENT_INVITE, this.#clientInvite.bind(this));
      socket.register(SOCKET_FUNCTIONS.CLIENT_TURN, this.#clientTurnNotification.bind(this));
      socket.register(SOCKET_FUNCTIONS.CLIENT_SOUND, this.#clientSound.bind(this));
      this.#socket = socket;
      this.#resolveReady?.(this.#socket);
      Hooks.callAll(`${MODULE_ID}.socketReady`);
      console.log(`${MODULE_ID} | socketlib ready (${source}).`);
      return true;
    } catch (error) {
      this.#lastRegisterError = error;
      console.warn(`${MODULE_ID} | socketlib registration attempt failed (${source})`, error);
      return false;
    }
  }
  static #getSocketlibApi() {
    return globalThis.socketlib ?? globalThis.window?.socketlib ?? game.modules.get("socketlib")?.api ?? null;
  }
  static async #ensureReady() {
    if (this.#socket) return this.#socket;
    if (!this.#readyPromise) this.initialize();
    const timeout = new Promise((_, reject) => {
      setTimeout(() => {
        const last = this.#lastRegisterError?.message;
        const suffix = last ? ` \u041F\u043E\u0441\u043B\u0435\u0434\u043D\u044F\u044F \u043E\u0448\u0438\u0431\u043A\u0430 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0438: ${last}` : "";
        reject(new Error(`socketlib \u043D\u0435 \u0437\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043B\u0441\u044F \u0434\u043B\u044F \u0448\u0430\u0445\u043C\u0430\u0442\u043D\u043E\u0433\u043E \u043C\u043E\u0434\u0443\u043B\u044F. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435, \u0447\u0442\u043E \u0432 module.json \u0435\u0441\u0442\u044C "socket": true, \u0437\u0430\u0442\u0435\u043C \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0435 \u043C\u0438\u0440.${suffix}`));
      }, SOCKET_READY_TIMEOUT_MS);
    });
    return Promise.race([this.#readyPromise, timeout]);
  }
  static async #handleAction(action, payload, actorUserId) {
    if (!game.user.isGM) throw new Error("\u0428\u0430\u0445\u043C\u0430\u0442\u043D\u044B\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u043C\u043E\u0436\u0435\u0442 \u043E\u0431\u0440\u0430\u0431\u0430\u0442\u044B\u0432\u0430\u0442\u044C \u0442\u043E\u043B\u044C\u043A\u043E \u0430\u043A\u0442\u0438\u0432\u043D\u044B\u0439 \u0413\u041C-\u043A\u043B\u0438\u0435\u043D\u0442.");
    const actorUser = game.users.get(actorUserId);
    if (!actorUser || !actorUser.active) throw new Error("Пользователь, отправивший шахматный запрос, не найден или не активен.");
    const data = await ChessActionRouter.handle(action, payload, actorUser);
    await this.#afterAction(action, payload, data);
    return data;
  }
  static #clientChanged(gameId = null) {
    Hooks.callAll(`${MODULE_ID}.changed`, gameId ?? null);
  }
  static #clientInvite(gameId = null) {
    if (!gameId) return;
    Hooks.callAll(`${MODULE_ID}.invite`, gameId);
  }
  static #clientTurnNotification(payload = {}) {
    return Boolean(payload?.gameId);
  }
  static #clientSound(payload = {}) {
    const eventKey = payload?.eventKey;
    if (!eventKey) return;
    ChessSoundService.playEvent(eventKey).catch((error) => console.warn(`${MODULE_ID} | Client chess sound failed`, error));
  }
  static async #afterAction(action, payload, data) {
    if (["list-games", "get-game"].includes(action)) return;
    const gameId = payload?.gameId ?? data?.id ?? data?.gameId ?? null;
    const audienceGame = data?.audience ?? (data?.id ? data : null);
    await this.broadcastChanged(gameId, audienceGame);
    await this.#inviteRelevantUsers(action, data);
    await this.#notifyRelevantUsers(action, data);
    await this.#playActionSound(action, data);
    this.#scheduleAiTurn(data);
  }
  static async #playActionSound(action, data) {
    const eventKey = ChessSoundService.soundEventForAction(action, Array.isArray(data) ? data[0] : data);
    if (!eventKey) return;
    await ChessSoundService.playEvent(eventKey);
    if (!this.#socket) return;
    const affectedGames = (Array.isArray(data) ? data : [data]).filter((item) => item?.id);
    const recipients = game.users.filter((user) => user.active && user.id !== game.user.id && (!affectedGames.length || affectedGames.some((chessGame) => ChessPermissionService.canView(chessGame, user)))).map((user) => user.id);
    if (!recipients.length) return;
    try {
      if (typeof this.#socket.executeForUsers === "function") {
        await this.#socket.executeForUsers(SOCKET_FUNCTIONS.CLIENT_SOUND, recipients, { eventKey });
        return;
      }
      await this.#executeForActiveUsers(SOCKET_FUNCTIONS.CLIENT_SOUND, { eventKey }, recipients);
    } catch (error) {
      console.warn(`${MODULE_ID} | Failed to broadcast chess sound`, error);
    }
  }
  static #scheduleAiTurn(chessGame) {
    if (!isPrimaryGm()) return false;
    if (!chessGame?.id || chessGame.status !== GAME_STATUS.ACTIVE) return false;
    if (chessGame.mode !== GAME_MODE.PLAYER_VS_AI || !chessGame.aiColor) return false;
    if (chessGame.turn !== chessGame.aiColor) return false;
    if (this.#aiTimers.has(chessGame.id)) return false;
    const delay = this.#aiDelayForGame(chessGame);
    const expectedRevision = Number(chessGame.revision);
    const timer = setTimeout(async () => {
      this.#aiTimers.delete(chessGame.id);
      try {
        const latest = await ChessActionRouter.handle("get-game", { gameId: chessGame.id }, game.user);
        if (!latest || latest.status !== GAME_STATUS.ACTIVE || latest.turn !== latest.aiColor || Number(latest.revision) !== expectedRevision) return;
        const result = await ChessActionRouter.handle("make-ai-move", { gameId: latest.id, expectedRevision: latest.revision }, game.user);
        await this.#afterAction("make-ai-move", { gameId: latest.id }, result);
      } catch (error) {
        console.warn(`${MODULE_ID} | AI move failed`, error);
        ui.notifications?.warn(`Шахматный компьютер не смог сделать ход: ${error.message}`);
        setTimeout(() => this.wakeAiTurns().catch((wakeError) => console.debug(`${MODULE_ID} | AI retry skipped`, wakeError)), 1e3);
      }
    }, delay);
    this.#aiTimers.set(chessGame.id, timer);
    return true;
  }
  static #aiDelayForGame(chessGame) {
    const fallback = Math.min(6e5, Math.max(0, Number(getSetting(SETTINGS.AI_DELAY_MS, 450)) || 0));
    const rawMin = chessGame?.aiDelayMinMs;
    const rawMax = chessGame?.aiDelayMaxMs;
    const hasMin = rawMin !== null && rawMin !== void 0 && Number.isFinite(Number(rawMin));
    const hasMax = rawMax !== null && rawMax !== void 0 && Number.isFinite(Number(rawMax));
    if (!hasMin && !hasMax) return fallback;
    const first = Math.min(6e5, Math.max(0, Math.round(Number(hasMin ? rawMin : rawMax))));
    const second = Math.min(6e5, Math.max(0, Math.round(Number(hasMax ? rawMax : first))));
    const min = Math.min(first, second);
    const max = Math.max(first, second);
    if (max <= min) return min;
    return Math.round(min + Math.random() * (max - min));
  }
  static async #inviteRelevantUsers(action, data) {
    if (!["create-game", "rematch-game", "import-game"].includes(action) || !data?.id) return;
    await this.inviteUsers([data.whiteUserId, data.blackUserId], data.id);
  }
  static async #notifyRelevantUsers(action, data) {
    if (!["make-move", "make-ai-move", "set-fen", "decline-draw", "undo-last-move"].includes(action)) return;
    if (!data?.id || data.status !== "active") return;
    const turnUserId = data.turn === "white" ? data.whiteUserId : data.blackUserId;
    if (!turnUserId || turnUserId === game.user.id || !game.users.get(turnUserId)?.active) return;
    try {
      await this.#ensureReady();
      if (typeof this.#socket.executeForUsers === "function") {
        await this.#socket.executeForUsers(SOCKET_FUNCTIONS.CLIENT_TURN, [turnUserId], { gameId: data.id, title: data.title, turn: data.turn });
        return;
      }
      await this.#executeForActiveUsers(SOCKET_FUNCTIONS.CLIENT_TURN, { gameId: data.id, title: data.title, turn: data.turn }, [turnUserId]);
    } catch (error) {
      console.warn(`${MODULE_ID} | Failed to send turn notification`, error);
    }
  }
  static async #executeForActiveUsers(functionName, argument, onlyUserIds = null) {
    if (typeof this.#socket.executeAsUser !== "function") return;
    const allowed = onlyUserIds ? new Set(onlyUserIds) : null;
    const targets = game.users.filter((user) => user.active && (!allowed || allowed.has(user.id)));
    await Promise.allSettled(targets.map((user) => this.#socket.executeAsUser(functionName, user.id, argument)));
  }
};

// src/apps/ChessBoardApp.js
var ChessBoardApp = class _ChessBoardApp extends BaseApplication {
  static DEFAULT_OPTIONS = {
    id: `${MODULE_ID}-board`,
    classes: [MODULE_ID, "chess-board-app"],
    window: {
      title: "\u0428\u0430\u0445\u043C\u0430\u0442\u044B",
      icon: "fa-solid fa-chess-board",
      resizable: true
    },
    position: {
      width: 880,
      height: 720
    }
  };
  static PARTS = {
    body: {
      template: `modules/${MODULE_ID}/src/templates/board.hbs`
    }
  };
  constructor(gameId, options = {}) {
    super(foundry.utils.mergeObject({ id: `${MODULE_ID}-board-${gameId}` }, options, { inplace: false }));
    this.gameId = gameId;
    this.chessGame = null;
    this.cachedState = null;
    this.selectedSquare = null;
    this.legalMoves = [];
    this.flipped = false;
    this.orientationInitialized = false;
    this.pendingDrag = null;
    this.dragState = null;
    this.suppressNextClick = false;
    this.clockInterval = null;
    this.collapsedPanels = /* @__PURE__ */ new Set();
    this.premoves = [];
    this.premoveInFlight = false;
    this.lastPremoveAttemptRevision = null;
    this.analysisArrows = [];
    this.rightDrag = null;
    this.lastObservedMoveKey = null;
    this.reviewPly = null;
    this.reviewNeedsReturnAttention = false;
    this.reviewObservedMoveKey = null;
    this.boardAnimationReady = false;
    this.lastAnimatedMoveKey = null;
    this.lastAnimatedMovePly = 0;
    this.moveAnimationNodes = /* @__PURE__ */ new Set();
    ChessAppRegistry.setBoard(gameId, this);
  }
  async _prepareContext(options) {
    const chessGame = await this.#refreshGame();
    if (!chessGame) return { missing: true };
    const userColor = ChessPermissionService.userColor(chessGame, game.user.id);
    if (!this.orientationInitialized) {
      this.flipped = userColor === "black";
      this.orientationInitialized = true;
    }
    this.#clearAnalysisArrowsAfterOpponentMove(chessGame, userColor);
    this.#trackReviewAttention(chessGame, userColor);
    const historyPositions = this.#historyPositions(chessGame);
    this.#normalizeReviewCursor(historyPositions);
    const review = this.#reviewContext(historyPositions);
    const boardGame = this.#boardGameForReview(chessGame, historyPositions);
    const state = this.#stateFor(boardGame);
    const pieceImages = getChessPieceImages();
    const board = ChessBoardRenderer.build({
      chessGame: boardGame,
      state,
      selectedSquare: review.active ? null : this.selectedSquare,
      legalMoves: review.active ? [] : this.legalMoves,
      flipped: this.flipped,
      pieceImages
    });
    if (review.active) board.arrows = [];
    else this.#applyLocalBoardMarks(board, chessGame, state, pieceImages);
    const controlColor = ChessPermissionService.controlColor(chessGame, game.user);
    const canMove = ChessPermissionService.canMove(chessGame, game.user);
    const historyRows = this.#historyRows(chessGame);
    const captured = this.#capturedPieces(boardGame, pieceImages);
    const boardCaptures = this.#boardCaptures(captured);
    const collapsed = this.#collapsedContext();
    const boardTheme = String(getSetting(SETTINGS.BOARD_THEME, "classic") ?? "classic");
    const clock = this.#clockContext(chessGame);
    return {
      missing: false,
      chessGame,
      board,
      state,
      userColor,
      controlColor,
      canMove: review.active ? false : canMove,
      canResign: Boolean(userColor && chessGame.status === GAME_STATUS.ACTIVE),
      canOfferDraw: Boolean(userColor && chessGame.status === GAME_STATUS.ACTIVE && !chessGame.drawOffer && !chessGame.aiColor),
      canAcceptDraw: Boolean(userColor && chessGame.drawOffer && chessGame.drawOffer.fromUserId !== game.user.id),
      canDeclineDraw: Boolean(userColor && chessGame.drawOffer && chessGame.drawOffer.fromUserId !== game.user.id),
      canManageFen: ChessPermissionService.canManageFen(chessGame, game.user),
      canUndoMove: this.#canUndoMove(chessGame),
      canForceAiMove: Boolean(game.user.isGM && chessGame.status === GAME_STATUS.ACTIVE && chessGame.mode === GAME_MODE.PLAYER_VS_AI && chessGame.aiColor && chessGame.turn === chessGame.aiColor),
      canInviteParticipants: Boolean(game.user.isGM),
      canManagePieceImages: Boolean(game.user.isGM),
      canManageSounds: Boolean(game.user.isGM),
      canRenameGame: ChessPermissionService.canArchive(chessGame, game.user),
      canExportGame: ChessPermissionService.canView(chessGame, game.user),
      canRematch: ChessPermissionService.canRematch(chessGame, game.user),
      hasLocalPlans: Boolean(this.premoves.length || this.analysisArrows.length || this.selectedSquare || this.legalMoves.length),
      canPostChatCard: ChessPermissionService.canView(chessGame, game.user),
      canPauseClock: Boolean(game.user.isGM && chessGame.status === GAME_STATUS.ACTIVE && chessGame.clock?.enabled && !chessGame.clock?.paused),
      canResumeClock: Boolean(game.user.isGM && chessGame.status === GAME_STATUS.ACTIVE && chessGame.clock?.enabled && chessGame.clock?.paused),
      authorityWarning: !game.user.isGM && !ChessSocketService.hasActiveGm() ? "\u041D\u0435\u0442 \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0433\u043E \u0413\u041C-\u043A\u043B\u0438\u0435\u043D\u0442\u0430. \u0425\u043E\u0434 \u0431\u0443\u0434\u0435\u0442 \u043D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u0435\u043D, \u043F\u043E\u043A\u0430 \u0413\u041C \u043D\u0435 \u0437\u0430\u0439\u0434\u0451\u0442 \u0432 \u043C\u0438\u0440." : null,
      whiteName: playerName(chessGame, "white"),
      blackName: playerName(chessGame, "black"),
      turnName: chessGame.turn === "white" ? "\u0411\u0435\u043B\u044B\u0435" : "\u0427\u0451\u0440\u043D\u044B\u0435",
      statusText: this.#statusText(chessGame),
      modeText: this.#modeText(chessGame),
      aiText: chessGame.aiColor ? `${playerName(chessGame, chessGame.aiColor)}, \u0443\u0440\u043E\u0432\u0435\u043D\u044C ${chessGame.aiLevel ?? 1}` : null,
      historyRows,
      captured,
      boardCaptures,
      collapsed,
      clock,
      review,
      boardThemeClass: `theme-${boardTheme.replace(/[^a-z0-9_-]/gi, "-")}`
    };
  }
  _onRender(context, options) {
    super._onRender(context, options);
    if (context.missing) return;
    const boardElement = this.element.querySelector("[data-board]");
    boardElement?.addEventListener("contextmenu", (event) => event.preventDefault());
    for (const square of this.element.querySelectorAll("[data-square]")) {
      square.addEventListener("click", (event) => this.#onSquareClick(event));
      square.addEventListener("pointerdown", (event) => this.#onSquarePointerDown(event));
    }
    this.#wireTitlebarControls(context);
    this.element.querySelector('[data-action="resign"]')?.addEventListener("click", () => this.#request("resign"));
    this.element.querySelector('[data-action="offer-draw"]')?.addEventListener("click", () => this.#request("offer-draw"));
    this.element.querySelector('[data-action="accept-draw"]')?.addEventListener("click", () => this.#request("accept-draw"));
    this.element.querySelector('[data-action="decline-draw"]')?.addEventListener("click", () => this.#request("decline-draw"));
    this.element.querySelector('[data-action="copy-fen"]')?.addEventListener("click", () => this.#copyFen());
    this.element.querySelector('[data-action="copy-pgn"]')?.addEventListener("click", () => this.#copyPgn());
    this.element.querySelector('[data-action="download-pgn"]')?.addEventListener("click", () => this.#downloadPgn());
    this.element.querySelector('[data-action="download-json"]')?.addEventListener("click", () => this.#downloadJson());
    this.element.querySelector('[data-action="rename-game"]')?.addEventListener("click", () => this.#renameGame());
    this.element.querySelector('[data-action="rematch-game"]')?.addEventListener("click", () => this.#rematchGame());
    this.element.querySelector('[data-action="post-game-card"]')?.addEventListener("click", () => this.#postGameCard());
    this.element.querySelector('[data-action="apply-fen"]')?.addEventListener("click", () => this.#applyFen());
    this.element.querySelector('[data-action="pause-clock"]')?.addEventListener("click", () => this.#request("pause-clock"));
    this.element.querySelector('[data-action="resume-clock"]')?.addEventListener("click", () => this.#request("resume-clock"));
    this.element.querySelector('[data-action="undo-last-move"]')?.addEventListener("click", () => this.#request("undo-last-move"));
    this.element.querySelector('[data-action="clear-local-plans"]')?.addEventListener("click", () => this.#clearLocalPlans());
    this.element.querySelector('[data-action="force-ai-move"]')?.addEventListener("click", () => this.#forceAiMove());
    this.element.querySelector('[data-action="history-back"]')?.addEventListener("click", () => this.#historyBack());
    this.element.querySelector('[data-action="history-forward"]')?.addEventListener("click", () => this.#historyForward());
    this.element.querySelector('[data-action="history-return"]')?.addEventListener("click", () => this.#historyReturn());
    for (const toggle of this.element.querySelectorAll("[data-panel-toggle]")) {
      toggle.addEventListener("click", (event) => this.#togglePanel(event));
    }
    this.#syncClockTimer();
    this.#syncBoardMoveAnimation(context);
    if (this.reviewPly === null) this.#maybeExecutePremove(context.chessGame).catch((error) => console.warn(`${MODULE_ID} | Premove execution failed`, error));
  }
  async close(options) {
    this.#clearClockTimer();
    this.#clearDrag();
    this.#clearRightDrag();
    this.#clearMoveAnimations();
    ChessAppRegistry.deleteBoard(this.gameId, this);
    return super.close(options);
  }
  async #refreshGame() {
    const chessGame = await ChessSocketService.request("get-game", { gameId: this.gameId });
    this.#cacheGame(chessGame);
    return chessGame;
  }
  async #currentGame({ refresh = false } = {}) {
    if (!refresh && this.chessGame?.id === this.gameId) return this.chessGame;
    return this.#refreshGame();
  }
  #cacheGame(chessGame) {
    this.chessGame = chessGame ?? null;
    this.cachedState = chessGame?.fen ? ChessEngineAdapter.status(chessGame.fen) : null;
  }
  #stateFor(chessGame) {
    if (this.chessGame?.id === chessGame?.id && this.chessGame?.fen === chessGame?.fen && this.cachedState) return this.cachedState;
    return ChessEngineAdapter.status(chessGame.fen);
  }
  #wireTitlebarControls(context) {
    const header = this.element.querySelector(".window-header");
    if (!header) return;
    const closeButtons = Array.from(header.querySelectorAll('[data-action="close"], .close, [aria-label="Close"], [title="Close"]'));
    const closeButton = closeButtons[0] ?? null;
    for (const button of closeButtons) {
      button.classList.add("fcm-window-close");
      button.replaceChildren();
      const glyph = document.createElement("span");
      glyph.className = "fcm-window-close-glyph";
      glyph.setAttribute("aria-hidden", "true");
      glyph.textContent = "\xD7";
      button.appendChild(glyph);
      button.title = "\u0417\u0430\u043A\u0440\u044B\u0442\u044C";
      button.setAttribute("aria-label", "\u0417\u0430\u043A\u0440\u044B\u0442\u044C");
    }
    header.querySelector(".fcm-titlebar-controls")?.remove();
    const controls = document.createElement("div");
    controls.className = "fcm-titlebar-controls";
    if (context.canInviteParticipants) {
      const invite = this.#titlebarButton("invite-participants", "fa-solid fa-bell", "\u041F\u043E\u0437\u0432\u0430\u0442\u044C \u0438\u0433\u0440\u043E\u043A\u043E\u0432");
      invite.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        this.#inviteParticipants();
      });
      controls.appendChild(invite);
    }
    const flip = this.#titlebarButton("flip", "fa-solid fa-repeat", "\u041F\u0435\u0440\u0435\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0434\u043E\u0441\u043A\u0443");
    flip.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      this.orientationInitialized = true;
      this.flipped = !this.flipped;
      this.render({ force: true });
    });
    controls.appendChild(flip);
    if (context.canManagePieceImages) {
      const images = this.#titlebarButton("piece-images", "fa-solid fa-image", "\u0418\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u044F \u0444\u0438\u0433\u0443\u0440");
      images.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        new ChessPieceImagesDialog().render({ force: true });
      });
      controls.appendChild(images);
    }
    if (context.canManageSounds) {
      const sounds = this.#titlebarButton("sound-settings", "fa-solid fa-volume-high", "\u0417\u0432\u0443\u043A\u0438 \u0448\u0430\u0445\u043C\u0430\u0442");
      sounds.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        new ChessSoundSettingsDialog().render({ force: true });
      });
      controls.appendChild(sounds);
    }
    if (context.canManageFen) {
      const restore = this.#titlebarButton("restore-fen", "fa-solid fa-wrench", "\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043F\u043E\u0437\u0438\u0446\u0438\u044E \u043F\u043E FEN");
      restore.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        this.#openFenRestore();
      });
      controls.appendChild(restore);
    }
    if (context.canExportGame) {
      const fen = this.#titlebarButton("copy-fen", "fa-regular fa-copy", "\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C FEN");
      fen.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        this.#copyFen();
      });
      controls.appendChild(fen);
      const json = this.#titlebarButton("download-json", "fa-solid fa-file-arrow-down", "\u0421\u043A\u0430\u0447\u0430\u0442\u044C JSON");
      json.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        this.#downloadJson();
      });
      controls.appendChild(json);
    }
    if (context.canRenameGame) {
      const rename = this.#titlebarButton("rename-game", "fa-solid fa-pen", "\u041F\u0435\u0440\u0435\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u0442\u044C \u043F\u0430\u0440\u0442\u0438\u044E");
      rename.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        this.#renameGame();
      });
      controls.appendChild(rename);
    }
    if (closeButton) header.insertBefore(controls, closeButton);
    else header.appendChild(controls);
  }
  #titlebarButton(action, icon, title) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "fcm-titlebar-button";
    button.dataset.fcmAction = action;
    button.title = title;
    button.setAttribute("aria-label", title);
    button.innerHTML = `<i class="${icon}" aria-hidden="true"></i>`;
    return button;
  }
  #togglePanel(event) {
    event.preventDefault();
    event.stopPropagation();
    const panelId = event.currentTarget?.dataset?.panelToggle;
    if (!panelId) return;
    if (this.collapsedPanels.has(panelId)) this.collapsedPanels.delete(panelId);
    else this.collapsedPanels.add(panelId);
    this.render({ force: true });
  }
  #isReviewingHistory() {
    return this.reviewPly !== null;
  }
  #collapsedContext() {
    return {
      game: this.collapsedPanels.has("game"),
      draw: this.collapsedPanels.has("draw"),
      actions: this.collapsedPanels.has("actions"),
      history: this.collapsedPanels.has("history")
    };
  }
  #historyPositions(chessGame) {
    const history = Array.isArray(chessGame?.history) ? chessGame.history : [];
    const positions = [];
    for (let index = 0; index < history.length; index += 1) {
      const record = history[index];
      if (!positions.length && record?.fenBefore) {
        positions.push({
          index: 0,
          fen: record.fenBefore,
          historyIndex: index - 1,
          label: "\u041D\u0430\u0447\u0430\u043B\u044C\u043D\u0430\u044F \u043F\u043E\u0437\u0438\u0446\u0438\u044F",
          moveText: "\u041D\u0430\u0447\u0430\u043B\u044C\u043D\u0430\u044F \u043F\u043E\u0437\u0438\u0446\u0438\u044F"
        });
      }
      if (!record?.fenAfter) continue;
      positions.push({
        index: positions.length,
        fen: record.fenAfter,
        historyIndex: index,
        label: record.manual ? record.text ?? "\u0421\u043B\u0443\u0436\u0435\u0431\u043D\u043E\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435" : ChessEngineAdapter.moveText(record),
        moveText: record.manual ? record.text ?? "\u0421\u043B\u0443\u0436\u0435\u0431\u043D\u043E\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435" : ChessEngineAdapter.moveText(record),
        move: record,
        manual: Boolean(record.manual)
      });
    }
    const liveFen = chessGame?.fen;
    if (liveFen && (!positions.length || positions[positions.length - 1].fen !== liveFen)) {
      positions.push({
        index: positions.length,
        fen: liveFen,
        historyIndex: history.length - 1,
        label: positions.length ? "\u0422\u0435\u043A\u0443\u0449\u0430\u044F \u043F\u043E\u0437\u0438\u0446\u0438\u044F" : "\u041D\u0430\u0447\u0430\u043B\u044C\u043D\u0430\u044F \u043F\u043E\u0437\u0438\u0446\u0438\u044F",
        moveText: positions.length ? "\u0422\u0435\u043A\u0443\u0449\u0430\u044F \u043F\u043E\u0437\u0438\u0446\u0438\u044F" : "\u041D\u0430\u0447\u0430\u043B\u044C\u043D\u0430\u044F \u043F\u043E\u0437\u0438\u0446\u0438\u044F"
      });
    }
    return positions.map((position, index) => ({ ...position, index })).filter((position) => position.fen);
  }
  #normalizeReviewCursor(positions) {
    if (this.reviewPly === null) return;
    const max = Math.max(0, positions.length - 1);
    const next = Math.min(max, Math.max(0, Number(this.reviewPly) || 0));
    this.reviewPly = next;
  }
  #reviewContext(positions) {
    const max = Math.max(0, positions.length - 1);
    const active = this.reviewPly !== null;
    const index = active ? Math.min(max, Math.max(0, Number(this.reviewPly) || 0)) : max;
    const position = positions[index] ?? null;
    const moveText = position?.moveText ? `: ${position.moveText}` : "";
    return {
      active,
      index,
      max,
      canBack: active ? index > 0 : max > 0,
      canForward: active && index < max,
      canReturn: active,
      returnAttention: Boolean(active && this.reviewNeedsReturnAttention),
      label: active ? `\u041F\u043E\u0437\u0438\u0446\u0438\u044F ${index}/${max}${moveText}` : `\u0422\u0435\u043A\u0443\u0449\u0430\u044F \u043F\u043E\u0437\u0438\u0446\u0438\u044F ${max}/${max}`,
      statusText: null
    };
  }
  #boardGameForReview(chessGame, positions) {
    if (this.reviewPly === null) return chessGame;
    const position = positions[this.reviewPly] ?? positions[positions.length - 1] ?? null;
    if (!position?.fen) return chessGame;
    const state = ChessEngineAdapter.status(position.fen);
    return {
      ...chessGame,
      fen: position.fen,
      history: this.#historyForReviewPosition(chessGame, position),
      turn: state.turn,
      check: state.check,
      checkMate: state.checkMate,
      staleMate: state.staleMate
    };
  }
  #historyForReviewPosition(chessGame, position) {
    const history = Array.isArray(chessGame?.history) ? chessGame.history : [];
    const historyIndex = Number(position?.historyIndex ?? -1);
    if (historyIndex < 0) return [];
    return history.slice(0, historyIndex + 1);
  }
  #trackReviewAttention(chessGame, userColor) {
    const currentKey = this.#latestOrdinaryMoveKey(chessGame);
    if (this.reviewPly === null) {
      this.reviewNeedsReturnAttention = false;
      this.reviewObservedMoveKey = currentKey;
      return;
    }
    if (this.reviewObservedMoveKey && currentKey && this.reviewObservedMoveKey !== currentKey) {
      const latest = this.#latestOrdinaryMove(chessGame);
      if (!userColor || !latest || latest.color !== userColor) this.reviewNeedsReturnAttention = true;
    }
    this.reviewObservedMoveKey = currentKey;
  }
  #enterHistoryReview(index, positions) {
    const max = Math.max(0, positions.length - 1);
    this.reviewPly = Math.min(max, Math.max(0, Number(index) || 0));
    this.reviewObservedMoveKey = this.#latestOrdinaryMoveKey(this.chessGame);
    this.selectedSquare = null;
    this.legalMoves = [];
    this.#clearDrag();
    this.#clearRightDrag();
  }
  #historyBack() {
    const chessGame = this.chessGame;
    if (!chessGame) return;
    const positions = this.#historyPositions(chessGame);
    const max = Math.max(0, positions.length - 1);
    if (max <= 0) return;
    const current = this.reviewPly === null ? max : Math.min(max, Math.max(0, Number(this.reviewPly) || 0));
    this.#enterHistoryReview(current - 1, positions);
    this.render({ force: true });
  }
  #historyForward() {
    const chessGame = this.chessGame;
    if (!chessGame || this.reviewPly === null) return;
    const positions = this.#historyPositions(chessGame);
    const max = Math.max(0, positions.length - 1);
    const current = Math.min(max, Math.max(0, Number(this.reviewPly) || 0));
    if (current >= max) return;
    if (current + 1 >= max) {
      this.#historyReturn();
      return;
    }
    this.#enterHistoryReview(current + 1, positions);
    this.render({ force: true });
  }
  #historyReturn() {
    if (this.reviewPly === null && !this.reviewNeedsReturnAttention) return;
    this.reviewPly = null;
    this.reviewNeedsReturnAttention = false;
    this.reviewObservedMoveKey = this.#latestOrdinaryMoveKey(this.chessGame);
    this.selectedSquare = null;
    this.legalMoves = [];
    this.render({ force: true });
  }
  #canUndoMove(chessGame) {
    const history = Array.isArray(chessGame?.history) ? chessGame.history : [];
    if (!history.length || chessGame.status === GAME_STATUS.ARCHIVED) return false;
    let segmentStart = 0;
    for (let index = history.length - 1; index >= 0; index -= 1) {
      if (history[index]?.manual) {
        segmentStart = index + 1;
        break;
      }
    }
    const userColor = ChessPermissionService.userColor(chessGame, game.user.id);
    if (userColor) {
      for (let index = history.length - 1; index >= segmentStart; index -= 1) {
        const record = history[index];
        if (!record || record.manual || !record.fenBefore) continue;
        if (record.userId === game.user.id || record.color === userColor) return true;
      }
      return false;
    }
    if (game.user.isGM) {
      return history.slice(segmentStart).some((record) => record && !record.manual && record.fenBefore);
    }
    return false;
  }
  #boardCaptures(captured) {
    const white = {
      color: "white",
      colorClass: "is-white-side",
      label: "\u0411\u0435\u043B\u044B\u0435 \u0432\u0437\u044F\u043B\u0438:",
      pieces: captured.white.pieces,
      hasAny: captured.white.hasAny
    };
    const black = {
      color: "black",
      colorClass: "is-black-side",
      label: "\u0427\u0451\u0440\u043D\u044B\u0435 \u0432\u0437\u044F\u043B\u0438:",
      pieces: captured.black.pieces,
      hasAny: captured.black.hasAny
    };
    return this.flipped ? { top: white, bottom: black } : { top: black, bottom: white };
  }
  async #onSquareClick(event) {
    if (this.suppressNextClick) {
      this.suppressNextClick = false;
      return;
    }
    if (event.button && event.button !== 0) return;
    if (this.#isReviewingHistory()) return;
    const square = event.currentTarget.dataset.square;
    const chessGame = await this.#currentGame();
    if (!chessGame || chessGame.status !== GAME_STATUS.ACTIVE) return;
    const state = this.#stateFor(chessGame);
    const userColor = this.#localUserColor(chessGame);
    const canActForTurn = this.#canActForTurn(chessGame, userColor);
    const planningState = canActForTurn ? state : this.#planningState(chessGame, userColor, state);
    const piece = planningState.pieces?.[square];
    if (this.selectedSquare && this.legalMoves.includes(square)) {
      if (canActForTurn) await this.#move(chessGame, this.selectedSquare, square);
      else await this.#queuePremove(chessGame, this.selectedSquare, square);
      return;
    }
    if (!piece || !userColor || ChessEngineAdapter.pieceColor(piece) !== userColor) {
      this.selectedSquare = null;
      this.legalMoves = [];
      this.#applySelectionClasses();
      return;
    }
    this.selectedSquare = square;
    this.legalMoves = this.#interactionLegalMoves(chessGame, square, userColor);
    this.#applySelectionClasses();
  }
  async #onSquarePointerDown(event) {
    if (event.button === 2) {
      this.#onRightPointerDown(event);
      return;
    }
    if (event.button !== 0) return;
    if (this.#isReviewingHistory()) return;
    const square = event.currentTarget.dataset.square;
    const chessGame = await this.#currentGame();
    if (!chessGame || chessGame.status !== GAME_STATUS.ACTIVE) return;
    const state = this.#stateFor(chessGame);
    const userColor = this.#localUserColor(chessGame);
    const canActForTurn = this.#canActForTurn(chessGame, userColor);
    const planningState = canActForTurn ? state : this.#planningState(chessGame, userColor, state);
    const piece = planningState.pieces?.[square];
    if (!piece || !userColor || ChessEngineAdapter.pieceColor(piece) !== userColor) return;
    const legalMoves = this.#interactionLegalMoves(chessGame, square, userColor);
    if (!legalMoves.length) return;
    const pending = {
      from: square,
      chessGame,
      legalMoves,
      piece,
      pieceSymbol: ChessEngineAdapter.pieceSymbol(piece),
      pieceIcon: ChessEngineAdapter.pieceIcon(piece),
      pieceColor: ChessEngineAdapter.pieceColor(piece),
      userColor,
      startX: event.clientX,
      startY: event.clientY,
      onMove: null,
      onUp: null,
      started: false
    };
    pending.onMove = (moveEvent) => this.#onPointerMove(moveEvent, pending);
    pending.onUp = (upEvent) => this.#onPointerUp(upEvent, pending);
    this.pendingDrag = pending;
    document.addEventListener("pointermove", pending.onMove);
    document.addEventListener("pointerup", pending.onUp, { once: true });
  }
  #onPointerMove(event, pending) {
    if (this.pendingDrag !== pending) return;
    const distance = Math.hypot(event.clientX - pending.startX, event.clientY - pending.startY);
    if (!pending.started && distance < 5) return;
    if (!pending.started) {
      pending.started = true;
      this.selectedSquare = pending.from;
      this.legalMoves = pending.legalMoves;
      this.#applySelectionClasses();
      this.dragState = {
        from: pending.from,
        chessGame: pending.chessGame,
        legalMoves: new Set(pending.legalMoves),
        userColor: pending.userColor,
        ghost: this.#createDragGhost(pending.piece, pending.pieceIcon, pending.pieceColor)
      };
      this.suppressNextClick = true;
    }
    this.#positionDragGhost(event);
    event.preventDefault();
  }
  async #onPointerUp(event, pending) {
    document.removeEventListener("pointermove", pending.onMove);
    if (this.pendingDrag === pending) this.pendingDrag = null;
    const drag = this.dragState;
    if (!pending.started || !drag) return;
    const target = this.#squareFromPoint(event.clientX, event.clientY);
    this.#clearDrag({ keepClickSuppression: true });
    if (target && drag.legalMoves.has(target)) {
      if (this.#canActForTurn(drag.chessGame, drag.userColor)) await this.#move(drag.chessGame, drag.from, target);
      else await this.#queuePremove(drag.chessGame, drag.from, target);
    } else {
      this.selectedSquare = null;
      this.legalMoves = [];
      this.#applySelectionClasses();
    }
  }
  async #move(chessGame, from, to, { promotionOverride = null, premove = false } = {}) {
    try {
      const state = this.#stateFor(chessGame);
      const piece = state.pieces[from];
      let promotion = promotionOverride ?? null;
      if (ChessEngineAdapter.isPromotionMove(state, from, to) && !promotion) {
        promotion = premove ? "Q" : await ChessPromotionDialog.choose({ color: ChessEngineAdapter.pieceColor(piece) });
      }
      if (ChessEngineAdapter.isPromotionMove(state, from, to) && !promotion) return;
      await ChessSocketService.request("make-move", {
        gameId: chessGame.id,
        from,
        to,
        promotion,
        premove,
        expectedRevision: chessGame.revision
      });
      this.selectedSquare = null;
      this.legalMoves = [];
      if (premove) this.premoves.shift();
      this.#applySelectionClasses();
    } catch (error) {
      this.selectedSquare = null;
      this.legalMoves = [];
      if (premove) this.premoves.shift();
      notifyError(error);
      this.render({ force: true });
    }
  }
  async #queuePremove(chessGame, from, to) {
    try {
      const userColor = this.#localUserColor(chessGame);
      if (!userColor || userColor === chessGame.turn) return;
      const planningState = this.#planningState(chessGame, userColor);
      const piece = planningState.pieces?.[from];
      if (!piece || ChessEngineAdapter.pieceColor(piece) !== userColor) return;
      const legalMoves = this.#interactionLegalMoves(chessGame, from, userColor);
      if (!legalMoves.includes(to)) return;
      let promotion = null;
      const promotionMove = this.#isPromotionPieceMove(piece, from, to);
      if (promotionMove) {
        promotion = await ChessPromotionDialog.choose({ color: userColor });
      }
      if (promotion === null && promotionMove) return;
      const duplicateIndex = this.premoves.findIndex((move) => move.from === from && move.to === to);
      if (duplicateIndex >= 0) this.premoves.splice(duplicateIndex, 1);
      this.premoves.push({ from, to, promotion, color: userColor, createdAt: Date.now() });
      this.selectedSquare = null;
      this.legalMoves = [];
      this.render({ force: true });
    } catch (error) {
      notifyError(error);
    }
  }
  async #maybeExecutePremove(chessGame) {
    if (!chessGame || chessGame.status !== GAME_STATUS.ACTIVE) return;
    if (!this.premoves.length || this.premoveInFlight) return;
    const userColor = this.#localUserColor(chessGame);
    if (!userColor || chessGame.turn !== userColor) return;
    if (Number(this.lastPremoveAttemptRevision) === Number(chessGame.revision)) return;
    const premove = this.premoves[0];
    if (premove.color && premove.color !== userColor) {
      this.premoves.shift();
      this.render({ force: true });
      return;
    }
    this.premoveInFlight = true;
    this.lastPremoveAttemptRevision = Number(chessGame.revision);
    try {
      const state = this.#stateFor(chessGame);
      const piece = state.pieces[premove.from];
      const legalMoves = ChessEngineAdapter.getLegalMoves(chessGame.fen, premove.from);
      if (!piece || ChessEngineAdapter.pieceColor(piece) !== userColor || !legalMoves.includes(premove.to)) {
        this.premoves.shift();
        ui.notifications?.warn("\u041F\u0440\u0435\u043C\u0443\u0432 \u043E\u0442\u043C\u0435\u043D\u0451\u043D: \u0445\u043E\u0434 \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u0435\u043D.");
        this.render({ force: true });
        return;
      }
      await this.#move(chessGame, premove.from, premove.to, { promotionOverride: premove.promotion, premove: true });
    } catch (error) {
      this.premoves.shift();
      notifyError(error);
      this.render({ force: true });
    } finally {
      this.premoveInFlight = false;
    }
  }
  #localUserColor(chessGame) {
    const participantColor = ChessPermissionService.userColor(chessGame, game.user.id);
    if (participantColor) return participantColor;
    if (game.user.isGM && chessGame?.status === GAME_STATUS.ACTIVE) return chessGame.turn;
    return null;
  }
  #interactionLegalMoves(chessGame, square, userColor = this.#localUserColor(chessGame)) {
    if (!chessGame?.fen || !square || !userColor) return [];
    if (chessGame.turn === userColor) return ChessEngineAdapter.getLegalMoves(chessGame.fen, square);
    return this.#premoveLegalMoves(chessGame, square, userColor);
  }
  #premoveLegalMoves(chessGame, square, userColor) {
    const source = ChessEngineAdapter.normalizeSquare(square);
    if (!source || !userColor) return [];
    const planningState = this.#planningState(chessGame, userColor);
    const piece = planningState.pieces?.[source];
    if (!piece || ChessEngineAdapter.pieceColor(piece) !== userColor) return [];
    const moves = /* @__PURE__ */ new Set();
    try {
      const fen = this.#fenFromPieces(chessGame.fen, planningState.pieces, userColor);
      for (const target of ChessEngineAdapter.getLegalMoves(fen, source)) moves.add(target);
    } catch (error) {
    }
    for (const target of this.#pawnPremoveCaptureSquares(piece, source, planningState.pieces)) moves.add(target);
    return Array.from(moves);
  }
  #fenWithTurn(fen, color) {
    const parts = String(fen ?? "").trim().split(/\s+/);
    if (parts.length < 2) return fen;
    parts[1] = color === "white" ? "w" : "b";
    return parts.join(" ");
  }
  #fenFromPieces(baseFen, pieces, color) {
    const parts = String(baseFen ?? "").trim().split(/\s+/);
    while (parts.length < 6) parts.push(parts.length === 1 ? "w" : parts.length === 2 ? "-" : parts.length === 3 ? "-" : parts.length === 4 ? "0" : "1");
    const ranks = [];
    for (let rank = 8; rank >= 1; rank -= 1) {
      let empty = 0;
      let row = "";
      for (const file of FILES) {
        const piece = pieces?.[`${file}${rank}`] ?? "";
        if (piece) {
          if (empty) {
            row += String(empty);
            empty = 0;
          }
          row += piece;
        } else {
          empty += 1;
        }
      }
      if (empty) row += String(empty);
      ranks.push(row);
    }
    parts[0] = ranks.join("/");
    parts[1] = color === "white" ? "w" : "b";
    return parts.slice(0, 6).join(" ");
  }
  #planningState(chessGame, userColor = this.#localUserColor(chessGame), state = null) {
    state ??= this.#stateFor(chessGame);
    const pieces = { ...state.pieces ?? {} };
    if (!userColor) return { ...state, pieces };
    for (const premove of this.premoves ?? []) {
      if (!premove || premove.color !== userColor) continue;
      const from = ChessEngineAdapter.normalizeSquare(premove.from);
      const to = ChessEngineAdapter.normalizeSquare(premove.to);
      if (!from || !to) continue;
      const piece = pieces[from];
      if (!piece || ChessEngineAdapter.pieceColor(piece) !== userColor) continue;
      delete pieces[from];
      let placed = piece;
      if (this.#isPromotionPieceMove(piece, from, to) && premove.promotion) {
        placed = userColor === "white" ? premove.promotion : premove.promotion.toLowerCase();
      }
      pieces[to] = placed;
    }
    return { ...state, pieces };
  }
  #pawnPremoveCaptureSquares(piece, from, pieces) {
    if (piece !== "P" && piece !== "p") return [];
    const color = ChessEngineAdapter.pieceColor(piece);
    const fileIndex = FILES.indexOf(from[0]);
    const rank = Number(from[1]);
    const nextRank = color === "white" ? rank + 1 : rank - 1;
    if (fileIndex < 0 || nextRank < 1 || nextRank > 8) return [];
    const targets = [];
    for (const delta of [-1, 1]) {
      const file = FILES[fileIndex + delta];
      if (!file) continue;
      const target = `${file}${nextRank}`;
      const targetPiece = pieces?.[target];
      if (!targetPiece || ChessEngineAdapter.pieceColor(targetPiece) !== color) targets.push(target);
    }
    return targets;
  }
  #isPromotionPieceMove(piece, from, to) {
    const source = ChessEngineAdapter.normalizeSquare(from);
    const target = ChessEngineAdapter.normalizeSquare(to);
    if (!piece || !source || !target) return false;
    if (piece !== "P" && piece !== "p") return false;
    return piece === "P" && target.endsWith("8") || piece === "p" && target.endsWith("1");
  }
  #canActForTurn(chessGame, userColor = this.#localUserColor(chessGame)) {
    return Boolean(chessGame?.status === GAME_STATUS.ACTIVE && userColor && chessGame.turn === userColor && ChessPermissionService.canMove(chessGame, game.user));
  }
  #applyLocalBoardMarks(board, chessGame, state = null, pieceImages = null) {
    this.#applyPremovePreviewPieces(board, chessGame, state, pieceImages);
    const premoveCells = /* @__PURE__ */ new Map();
    this.premoves.forEach((move, index) => {
      const number = index + 1;
      const from = ChessEngineAdapter.normalizeSquare(move?.from);
      const to = ChessEngineAdapter.normalizeSquare(move?.to);
      for (const square of [from, to]) {
        if (!square) continue;
        if (!premoveCells.has(square)) premoveCells.set(square, []);
        premoveCells.get(square).push(number);
      }
    });
    for (const numbers of premoveCells.values()) numbers.sort((left, right) => right - left);
    for (const cell of board.cells ?? []) {
      const numbers = premoveCells.get(cell.square);
      if (!numbers?.length) continue;
      cell.classes = `${cell.classes} is-premove`.trim();
      cell.premoveNumbers = numbers;
    }
    board.arrows = this.#arrowContext(chessGame);
  }
  #applyPremovePreviewPieces(board, chessGame, state = null, pieceImages = null) {
    if (!this.premoves.length) return;
    const userColor = this.#localUserColor(chessGame);
    if (!userColor) return;
    const preview = this.#planningState(chessGame, userColor, state);
    pieceImages ??= getChessPieceImages();
    for (const cell of board.cells ?? []) {
      const piece = preview.pieces?.[cell.square] ?? "";
      const baseClasses = String(cell.classes ?? "").replace(/\bhas-(?:white|black)\b/g, "").replace(/\bpiece-(?:king|queen|rook|bishop|knight|pawn)\b/g, "").replace(/\s+/g, " ").trim();
      cell.piece = piece;
      cell.pieceSymbol = ChessEngineAdapter.pieceSymbol(piece);
      cell.pieceIcon = ChessEngineAdapter.pieceIcon(piece);
      cell.pieceSvg = piece ? chessPieceArt(piece, ChessEngineAdapter.pieceIcon(piece), { size: "board", images: pieceImages }) : "";
      cell.classes = [
        baseClasses,
        piece ? `has-${ChessEngineAdapter.pieceColor(piece)}` : "",
        piece ? `piece-${ChessEngineAdapter.pieceName(piece)}` : ""
      ].filter(Boolean).join(" ");
      cell.title = piece ? `${cell.square}: ${piece}` : cell.square;
    }
  }
  #arrowContext(chessGame) {
    const arrows = [...this.analysisArrows];
    if (this.rightDrag?.started && this.rightDrag.from && this.rightDrag.currentTo && this.rightDrag.currentTo !== this.rightDrag.from) {
      arrows.push({ from: this.rightDrag.from, to: this.rightDrag.currentTo, preview: true });
    }
    return arrows.map((arrow, index) => this.#arrowCoordinates(arrow, index)).filter(Boolean);
  }
  #arrowCoordinates(arrow, index = 0) {
    const from = ChessEngineAdapter.normalizeSquare(arrow?.from);
    const to = ChessEngineAdapter.normalizeSquare(arrow?.to);
    if (!from || !to || from === to) return null;
    const files = this.flipped ? ["H", "G", "F", "E", "D", "C", "B", "A"] : ["A", "B", "C", "D", "E", "F", "G", "H"];
    const ranks = this.flipped ? ["1", "2", "3", "4", "5", "6", "7", "8"] : ["8", "7", "6", "5", "4", "3", "2", "1"];
    const fx = files.indexOf(from[0]);
    const fy = ranks.indexOf(from[1]);
    const tx = files.indexOf(to[0]);
    const ty = ranks.indexOf(to[1]);
    if (fx < 0 || fy < 0 || tx < 0 || ty < 0) return null;
    const x1 = fx * 100 + 50;
    const y1 = fy * 100 + 50;
    const x2 = tx * 100 + 50;
    const y2 = ty * 100 + 50;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const length = Math.hypot(dx, dy) || 1;
    const startTrim = 28;
    const endTrim = 42;
    return {
      key: `${from}-${to}-${index}`,
      from,
      to,
      x1: Math.round(x1 + dx / length * startTrim),
      y1: Math.round(y1 + dy / length * startTrim),
      x2: Math.round(x2 - dx / length * endTrim),
      y2: Math.round(y2 - dy / length * endTrim),
      preview: Boolean(arrow.preview)
    };
  }
  #onRightPointerDown(event) {
    const from = event.currentTarget?.dataset?.square;
    if (!from) return;
    event.preventDefault();
    event.stopPropagation();
    this.#clearRightDrag();
    const pending = {
      from,
      currentTo: from,
      startX: event.clientX,
      startY: event.clientY,
      started: false,
      onMove: null,
      onUp: null
    };
    pending.onMove = (moveEvent) => this.#onRightPointerMove(moveEvent, pending);
    pending.onUp = (upEvent) => this.#onRightPointerUp(upEvent, pending);
    this.rightDrag = pending;
    document.addEventListener("pointermove", pending.onMove);
    document.addEventListener("pointerup", pending.onUp, { once: true });
  }
  #onRightPointerMove(event, pending) {
    if (this.rightDrag !== pending) return;
    const distance = Math.hypot(event.clientX - pending.startX, event.clientY - pending.startY);
    if (!pending.started && distance < 6) return;
    pending.started = true;
    const target = this.#squareFromPoint(event.clientX, event.clientY);
    if (target && pending.currentTo !== target) {
      pending.currentTo = target;
      this.#renderLocalOverlaysOnly();
    }
    event.preventDefault();
  }
  #onRightPointerUp(event, pending) {
    document.removeEventListener("pointermove", pending.onMove);
    if (this.rightDrag !== pending) return;
    const target = this.#squareFromPoint(event.clientX, event.clientY) ?? pending.currentTo;
    const started = pending.started;
    const from = pending.from;
    this.rightDrag = null;
    if (started && target && target !== from) {
      this.analysisArrows.push({ from, to: target });
      this.#renderLocalOverlaysOnly();
      return;
    }
    this.#clearLocalPlans();
  }
  #clearRightDrag() {
    if (!this.rightDrag) return;
    document.removeEventListener("pointermove", this.rightDrag.onMove);
    document.removeEventListener("pointerup", this.rightDrag.onUp);
    this.rightDrag = null;
  }
  #squareFromPoint(x, y) {
    const square = document.elementFromPoint(x, y)?.closest?.("[data-square]") ?? null;
    const ownBoard = this.element?.querySelector?.("[data-board]") ?? null;
    if (!square || !ownBoard || square.closest?.("[data-board]") !== ownBoard) return null;
    return square.dataset?.square ?? null;
  }
  #toggleArrow(from, to) {
    const index = this.analysisArrows.findIndex((arrow) => arrow.from === from && arrow.to === to);
    if (index >= 0) this.analysisArrows.splice(index, 1);
    else this.analysisArrows.push({ from, to });
  }
  #renderLocalOverlaysOnly() {
    const board = this.element.querySelector("[data-board]");
    if (!board) return;
    const svg = board.querySelector("[data-analysis-arrows]");
    if (!svg) return;
    const arrows = this.#arrowContext(null);
    const lines = arrows.map((arrow) => `<line class="${arrow.preview ? "is-preview" : ""}" x1="${arrow.x1}" y1="${arrow.y1}" x2="${arrow.x2}" y2="${arrow.y2}" marker-end="url(#fcm-arrow-head)"/>`).join("");
    svg.querySelector("[data-arrow-lines]").innerHTML = lines;
  }
  #clearLocalPlans() {
    if (!this.premoves.length && !this.analysisArrows.length && !this.selectedSquare && !this.legalMoves.length) return;
    this.premoves = [];
    this.analysisArrows = [];
    this.selectedSquare = null;
    this.legalMoves = [];
    this.render({ force: true });
  }
  #clearAnalysisArrowsAfterOpponentMove(chessGame, userColor) {
    const currentKey = this.#latestOrdinaryMoveKey(chessGame);
    if (!currentKey) {
      this.lastObservedMoveKey = null;
      return;
    }
    if (this.lastObservedMoveKey && this.lastObservedMoveKey !== currentKey) {
      const latest = this.#latestOrdinaryMove(chessGame);
      if (latest && userColor && latest.color !== userColor) this.analysisArrows = [];
    }
    this.lastObservedMoveKey = currentKey;
  }
  #latestOrdinaryMove(chessGame) {
    return [...chessGame?.history ?? []].reverse().find((move) => move && !move.manual && move.from && move.to) ?? null;
  }
  #latestOrdinaryMoveKey(chessGame) {
    const history = Array.isArray(chessGame?.history) ? chessGame.history : [];
    for (let index = history.length - 1; index >= 0; index -= 1) {
      const move = history[index];
      if (!move || move.manual || !move.from || !move.to) continue;
      return `${index}:${move.from}:${move.to}:${move.color ?? ""}:${move.userId ?? ""}:${move.notation ?? ""}`;
    }
    return null;
  }
  #syncBoardMoveAnimation(context) {
    const latest = this.#latestOrdinaryMove(context?.chessGame);
    const key = this.#latestOrdinaryMoveKey(context?.chessGame);
    const ply = Number(latest?.ply ?? 0) || 0;
    if (!this.boardAnimationReady) {
      this.boardAnimationReady = true;
      this.lastAnimatedMoveKey = key;
      this.lastAnimatedMovePly = ply;
      return;
    }
    if (context?.review?.active) return;
    const shouldAnimate = Boolean(key && key !== this.lastAnimatedMoveKey && ply > this.lastAnimatedMovePly);
    this.lastAnimatedMoveKey = key;
    this.lastAnimatedMovePly = ply;
    if (!shouldAnimate || !latest || !latest.from || !latest.to) return;
    if (globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;
    requestAnimationFrame(() => {
      this.#animatePieceTransition(latest.from, latest.to);
      const rookMove = this.#castleRookMove(latest);
      if (rookMove) this.#animatePieceTransition(rookMove.from, rookMove.to, { delay: 35 });
    });
  }
  #castleRookMove(move) {
    if (!move?.castle || !move?.color) return null;
    const rank = move.color === "white" ? "1" : "8";
    if (move.castle === "king-side") return { from: `H${rank}`, to: `F${rank}` };
    if (move.castle === "queen-side") return { from: `A${rank}`, to: `D${rank}` };
    return null;
  }
  #animatePieceTransition(from, to, { delay = 0 } = {}) {
    const board = this.element?.querySelector?.("[data-board]");
    if (!board) return;
    const sourceSquare = board.querySelector(`[data-square="${from}"]`);
    const targetSquare = board.querySelector(`[data-square="${to}"]`);
    if (!sourceSquare || !targetSquare) return;
    const movingPiece = targetSquare.querySelector(".fcm-piece-art-board, .fcm-piece-art, .fcm-piece");
    if (!movingPiece) return;
    const sourceRect = sourceSquare.getBoundingClientRect();
    const targetPieceRect = movingPiece.getBoundingClientRect();
    if (!sourceRect.width || !sourceRect.height || !targetPieceRect.width || !targetPieceRect.height) return;
    const targetLeft = targetPieceRect.left;
    const targetTop = targetPieceRect.top;
    const sourceLeft = sourceRect.left + (sourceRect.width - targetPieceRect.width) / 2;
    const sourceTop = sourceRect.top + (sourceRect.height - targetPieceRect.height) / 2;
    const dx = targetLeft - sourceLeft;
    const dy = targetTop - sourceTop;
    if (![sourceLeft, sourceTop, targetLeft, targetTop, dx, dy].every(Number.isFinite)) return;
    const wrapper = document.createElement("div");
    wrapper.className = [
      "fcm-piece-move-animation",
      targetSquare.classList.contains("has-white") ? "has-white" : "",
      targetSquare.classList.contains("has-black") ? "has-black" : ""
    ].filter(Boolean).join(" ");
    wrapper.style.left = `${sourceLeft}px`;
    wrapper.style.top = `${sourceTop}px`;
    wrapper.style.width = `${targetPieceRect.width}px`;
    wrapper.style.height = `${targetPieceRect.height}px`;
    const clone = movingPiece.cloneNode(true);
    clone.removeAttribute("id");
    wrapper.appendChild(clone);
    movingPiece.style.visibility = "hidden";
    document.body.appendChild(wrapper);
    this.moveAnimationNodes.add(wrapper);
    let finished = false;
    const cleanup = () => {
      if (finished) return;
      finished = true;
      this.moveAnimationNodes.delete(wrapper);
      wrapper.remove();
      if (movingPiece.isConnected) movingPiece.style.visibility = "";
    };
    const start = () => {
      if (!wrapper.isConnected) return cleanup();
      const animation = wrapper.animate(
        [
          { transform: "translate3d(0, 0, 0)" },
          { transform: `translate3d(${dx}px, ${dy}px, 0)` }
        ],
        {
          delay: Math.max(0, Number(delay) || 0),
          duration: 190,
          easing: "cubic-bezier(0.22, 0.78, 0.28, 1)",
          fill: "both"
        }
      );
      animation.finished.then(cleanup, cleanup);
      setTimeout(cleanup, 520 + Math.max(0, Number(delay) || 0));
    };
    requestAnimationFrame(() => requestAnimationFrame(start));
  }
  #clearMoveAnimations() {
    for (const node of this.moveAnimationNodes) node.remove();
    this.moveAnimationNodes.clear();
  }
  #localUiHelp(chessGame) {
    return null;
  }
  async #copyFen() {
    const chessGame = await this.#currentGame();
    if (!chessGame?.fen) return;
    try {
      await copyToClipboard(chessGame.fen);
      ui.notifications?.info("FEN \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D.");
    } catch (error) {
      notifyError(error);
    }
  }
  async #copyPgn() {
    const chessGame = await this.#currentGame();
    if (!chessGame) return;
    try {
      await copyToClipboard(ChessExportService.pgnText(chessGame));
      ui.notifications?.info("PGN \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D.");
    } catch (error) {
      notifyError(error);
    }
  }
  async #downloadPgn() {
    try {
      const chessGame = await this.#currentGame();
      if (!chessGame) throw new Error("\u041F\u0430\u0440\u0442\u0438\u044F \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430.");
      await ChessExportService.downloadPgn(chessGame);
    } catch (error) {
      notifyError(error);
    }
  }
  async #downloadJson() {
    try {
      const chessGame = await this.#currentGame();
      if (!chessGame) throw new Error("\u041F\u0430\u0440\u0442\u0438\u044F \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430.");
      await ChessExportService.downloadJson(chessGame);
    } catch (error) {
      notifyError(error);
    }
  }
  async #renameGame() {
    const chessGame = await this.#currentGame();
    if (!chessGame) return;
    const title = globalThis.prompt?.("\u041D\u043E\u0432\u043E\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043F\u0430\u0440\u0442\u0438\u0438:", chessGame.title) ?? null;
    if (title === null) return;
    try {
      await ChessSocketService.request("rename-game", {
        gameId: this.gameId,
        title,
        expectedRevision: chessGame.revision
      });
    } catch (error) {
      notifyError(error);
    }
  }
  async #rematchGame() {
    try {
      const created = await ChessSocketService.request("rematch-game", { gameId: this.gameId, swapColors: true });
      openChessBoard(created.id);
    } catch (error) {
      notifyError(error);
    }
  }
  async #postGameCard() {
    try {
      await ChessSocketService.request("post-game-card", { gameId: this.gameId });
      ui.notifications?.info("\u041A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u043F\u0430\u0440\u0442\u0438\u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0430 \u0432 \u0447\u0430\u0442.");
    } catch (error) {
      notifyError(error);
    }
  }
  async #openFenRestore() {
    const chessGame = await this.#currentGame();
    if (!chessGame) return;
    const fen = await ChessFenRestoreDialog.prompt({ currentFen: chessGame.fen });
    if (!fen) return;
    try {
      await ChessSocketService.request("set-fen", {
        gameId: this.gameId,
        fen,
        expectedRevision: chessGame.revision
      });
      this.selectedSquare = null;
      this.legalMoves = [];
      this.#applySelectionClasses();
    } catch (error) {
      notifyError(error);
      this.render({ force: true });
    }
  }
  async #applyFen() {
    const input = this.element.querySelector("[data-fen-input]");
    const fen = String(input?.value ?? "").trim();
    if (!fen) return;
    const chessGame = await this.#currentGame();
    if (!chessGame) return;
    try {
      await ChessSocketService.request("set-fen", {
        gameId: this.gameId,
        fen,
        expectedRevision: chessGame.revision
      });
      this.selectedSquare = null;
      this.legalMoves = [];
      this.#applySelectionClasses();
    } catch (error) {
      notifyError(error);
      this.render({ force: true });
    }
  }
  async #inviteParticipants() {
    const chessGame = await this.#currentGame();
    if (!chessGame) return;
    try {
      await ChessSocketService.inviteUsers([chessGame.whiteUserId, chessGame.blackUserId], chessGame.id);
      ui.notifications?.info("\u041F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E \u0430\u043A\u0442\u0438\u0432\u043D\u044B\u043C \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0430\u043C \u043F\u0430\u0440\u0442\u0438\u0438.");
    } catch (error) {
      notifyError(error);
    }
  }
  async #forceAiMove() {
    try {
      await ChessSocketService.forceAiMove(this.gameId);
      this.selectedSquare = null;
      this.legalMoves = [];
      this.#applySelectionClasses();
    } catch (error) {
      notifyError(error);
      this.render({ force: true });
    }
  }
  async #request(action) {
    const chessGame = await this.#currentGame();
    if (!chessGame) return;
    if (action === "resign") {
      const confirmed = await confirmDialog({ title: "Сдаться?", content: "<p>Партия будет немедленно завершена поражением.</p>", defaultYes: false });
      if (!confirmed) return;
    }
    if (action === "undo-last-move") {
      const confirmed = await confirmDialog({ title: "Отменить последний ход?", content: "<p>Позиция и часы будут возвращены к состоянию до отменяемого хода.</p>", defaultYes: false });
      if (!confirmed) return;
    }
    try {
      await ChessSocketService.request(action, { gameId: this.gameId, expectedRevision: chessGame.revision });
    } catch (error) {
      notifyError(error);
      this.render({ force: true });
    }
  }
  #applySelectionClasses() {
    const legal = new Set(this.legalMoves);
    for (const square of this.element.querySelectorAll("[data-square]")) {
      const id = square.dataset.square;
      const selected = id === this.selectedSquare;
      square.classList.toggle("is-selected", selected);
      square.classList.toggle("is-legal", legal.has(id));
      square.setAttribute("aria-pressed", selected ? "true" : "false");
    }
  }
  #createDragGhost(piece, icon, color) {
    const ghost = document.createElement("div");
    ghost.className = `fcm-drag-piece has-${color === "black" ? "black" : "white"}`;
    ghost.appendChild(createChessPieceArtElement(piece, icon || "fa-chess-pawn", { size: "drag", images: getChessPieceImages() }));
    document.body.appendChild(ghost);
    return ghost;
  }
  #positionDragGhost(event) {
    const ghost = this.dragState?.ghost;
    if (!ghost) return;
    ghost.style.left = `${event.clientX}px`;
    ghost.style.top = `${event.clientY}px`;
  }
  #clearDrag({ keepClickSuppression = false } = {}) {
    if (this.pendingDrag) {
      document.removeEventListener("pointermove", this.pendingDrag.onMove);
      document.removeEventListener("pointerup", this.pendingDrag.onUp);
      this.pendingDrag = null;
    }
    this.dragState?.ghost?.remove?.();
    this.dragState = null;
    if (!keepClickSuppression) this.suppressNextClick = false;
  }
  #syncClockTimer() {
    const panel = this.element.querySelector("[data-clock-panel]");
    if (!panel) {
      this.#clearClockTimer();
      return;
    }
    this.#updateClockDom();
    if (!this.clockInterval) this.clockInterval = setInterval(() => this.#updateClockDom(), 250);
  }
  #clearClockTimer() {
    if (!this.clockInterval) return;
    clearInterval(this.clockInterval);
    this.clockInterval = null;
  }
  #updateClockDom() {
    const panel = this.element.querySelector("[data-clock-panel]");
    if (!panel) return;
    const rawWhite = Number(panel.dataset.whiteMs) || 0;
    const rawBlack = Number(panel.dataset.blackMs) || 0;
    const startedAt = Number(panel.dataset.startedAt) || 0;
    const turn = panel.dataset.turn;
    const running = panel.dataset.running === "true";
    let whiteMs = rawWhite;
    let blackMs = rawBlack;
    if (running && startedAt) {
      const elapsed = Math.max(0, Date.now() - startedAt);
      if (turn === "white") whiteMs = Math.max(0, rawWhite - elapsed);
      if (turn === "black") blackMs = Math.max(0, rawBlack - elapsed);
    }
    const white = panel.querySelector("[data-clock-white]");
    const black = panel.querySelector("[data-clock-black]");
    if (white) white.textContent = ChessClockService.format(whiteMs);
    if (black) black.textContent = ChessClockService.format(blackMs);
    panel.classList.toggle("is-white-critical", whiteMs <= 3e4);
    panel.classList.toggle("is-black-critical", blackMs <= 3e4);
    panel.classList.toggle("is-white-flagged", whiteMs <= 0);
    panel.classList.toggle("is-black-flagged", blackMs <= 0);
  }
  #clockContext(chessGame) {
    const snapshot = ChessClockService.snapshot(chessGame);
    if (!snapshot.enabled) return { enabled: false };
    return {
      ...snapshot,
      whiteRawMs: Math.max(0, Number(chessGame.clock?.whiteMs) || 0),
      blackRawMs: Math.max(0, Number(chessGame.clock?.blackMs) || 0),
      startedAt: Number(chessGame.clock?.startedAt) || 0,
      whiteActive: snapshot.activeColor === "white",
      blackActive: snapshot.activeColor === "black"
    };
  }
  #modeText(chessGame) {
    if (chessGame.mode === "player-vs-ai") return "\u0418\u0433\u0440\u043E\u043A \u043F\u0440\u043E\u0442\u0438\u0432 \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u0430";
    return "\u0418\u0433\u0440\u043E\u043A \u043F\u0440\u043E\u0442\u0438\u0432 \u0438\u0433\u0440\u043E\u043A\u0430";
  }
  #statusText(chessGame) {
    if (chessGame.status === GAME_STATUS.ARCHIVED) return "\u0410\u0440\u0445\u0438\u0432";
    if (chessGame.status === GAME_STATUS.FINISHED) return chessGame.resultText || "\u041F\u0430\u0440\u0442\u0438\u044F \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0430.";
    if (chessGame.checkMate) return "\u041C\u0430\u0442.";
    if (chessGame.staleMate) return "\u041F\u0430\u0442.";
    if (chessGame.check) return `\u0428\u0430\u0445. \u0425\u043E\u0434\u044F\u0442 ${chessGame.turn === "white" ? "\u0431\u0435\u043B\u044B\u0435" : "\u0447\u0451\u0440\u043D\u044B\u0435"}.`;
    return `\u0425\u043E\u0434\u044F\u0442 ${chessGame.turn === "white" ? "\u0431\u0435\u043B\u044B\u0435" : "\u0447\u0451\u0440\u043D\u044B\u0435"}.`;
  }
  #historyRows(chessGame) {
    const rows = [];
    const latestMove = [...chessGame.history ?? []].reverse().find((move) => !move.manual);
    const latestPly = latestMove?.ply ?? null;
    const byNumber = /* @__PURE__ */ new Map();
    for (const move of chessGame.history ?? []) {
      if (move.manual) {
        rows.push({ manual: true, text: move.text ?? "\u0421\u043B\u0443\u0436\u0435\u0431\u043D\u043E\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435", userName: userName(move.userId) });
        continue;
      }
      const moveNumber = Number(move.moveNumber ?? Math.ceil(Number(move.ply ?? 1) / 2));
      if (!byNumber.has(moveNumber)) {
        const row2 = { moveNumber, white: null, black: null, latest: false };
        byNumber.set(moveNumber, row2);
        rows.push(row2);
      }
      const row = byNumber.get(moveNumber);
      const item = {
        ...move,
        userName: moveActorName(chessGame, move),
        text: ChessEngineAdapter.moveText(move),
        latest: latestPly !== null && move.ply === latestPly
      };
      if (item.latest) row.latest = true;
      if (move.color === "black") row.black = item;
      else row.white = item;
    }
    return rows.reverse().slice(0, 80);
  }
  #pgnText(chessGame) {
    return ChessExportService.pgnText(chessGame);
  }
  #pgnResult(chessGame) {
    if (chessGame.result === "white") return "1-0";
    if (chessGame.result === "black") return "0-1";
    if (chessGame.result === "draw") return "1/2-1/2";
    return "*";
  }
  #capturedPieces(chessGame, pieceImages = null) {
    const white = [];
    const black = [];
    for (const move of chessGame.history ?? []) {
      if (!move.capturedPiece) continue;
      const capturedColor = ChessEngineAdapter.pieceColor(move.capturedPiece);
      const icon = ChessEngineAdapter.pieceIcon(move.capturedPiece);
      if (!icon) continue;
      const item = {
        icon,
        svg: chessPieceArt(move.capturedPiece, icon, { size: "captured", images: pieceImages ?? getChessPieceImages() }),
        colorClass: capturedColor === "black" ? "has-black" : "has-white",
        pieceName: ChessEngineAdapter.pieceName(move.capturedPiece)
      };
      if (capturedColor === "black") white.push(item);
      else black.push(item);
    }
    return {
      white: { pieces: white, hasAny: white.length > 0 },
      black: { pieces: black, hasAny: black.length > 0 }
    };
  }
};

// src/apps/ChessCreateGameDialog.js
function openChessBoard(gameId) {
  if (!gameId) return null;
  const existing = ChessAppRegistry.getBoard(gameId);
  if (existing) {
    existing.bringToTop?.();
    existing.render({ force: true });
    return existing;
  }
  const app = new ChessBoardApp(gameId);
  app.render({ force: true });
  return app;
}
function openChessLobby() {
  const existing = ChessAppRegistry.getLobby();
  if (existing) {
    existing.bringToTop?.();
    existing.render({ force: true });
    return existing;
  }
  const app = new ChessLobbyApp();
  app.render({ force: true });
  return app;
}

var ChessCreateGameDialog = class extends BaseApplication {
  static DEFAULT_OPTIONS = {
    id: `${MODULE_ID}-create`,
    classes: [MODULE_ID, "chess-create"],
    window: {
      title: "\u041D\u043E\u0432\u0430\u044F \u0448\u0430\u0445\u043C\u0430\u0442\u043D\u0430\u044F \u043F\u0430\u0440\u0442\u0438\u044F",
      icon: "fa-solid fa-chess-board"
    },
    position: {
      width: 640,
      height: "auto"
    }
  };
  static PARTS = {
    body: {
      template: `modules/${MODULE_ID}/src/templates/create-game.hbs`
    }
  };
  constructor(options = {}) {
    super(options);
    this.submitting = false;
  }
  async _prepareContext(options) {
    const users = game.users.map((user) => ({
      id: user.id,
      name: `${user.name}${user.active ? "" : " \xB7 \u043E\u0444\u043B\u0430\u0439\u043D"}`,
      selectedWhite: user.id === game.user.id,
      selectedBlack: user.isGM && user.id !== game.user.id
    }));
    const firstOther = users.find((user) => user.id !== game.user.id);
    if (!users.some((user) => user.selectedBlack) && firstOther) firstOther.selectedBlack = true;
    const aiDelaySeconds = Math.max(0, Number(getSetting(SETTINGS.AI_DELAY_MS, 450)) || 0) / 1e3;
    return {
      users,
      aiUserId: AI_USER_ID,
      aiLevels: [1, 2, 3, 4, 5].map((level) => ({ level, selected: level === 2 })),
      defaultAiDelayMinSeconds: aiDelaySeconds.toFixed(1),
      defaultAiDelayMaxSeconds: aiDelaySeconds.toFixed(1),
      clockPresets: [
        { value: CLOCK_PRESETS.NONE, label: "\u0411\u0435\u0437 \u0447\u0430\u0441\u043E\u0432", selected: true },
        { value: CLOCK_PRESETS.RAPID_5, label: "5 \u043C\u0438\u043D\u0443\u0442" },
        { value: CLOCK_PRESETS.RAPID_10, label: "10 \u043C\u0438\u043D\u0443\u0442" },
        { value: CLOCK_PRESETS.RAPID_15_10, label: "15 \u043C\u0438\u043D\u0443\u0442 + 10 \u0441\u0435\u043A\u0443\u043D\u0434" },
        { value: CLOCK_PRESETS.CLASSICAL_30, label: "30 \u043C\u0438\u043D\u0443\u0442" },
        { value: CLOCK_PRESETS.CUSTOM, label: "\u0421\u0432\u043E\u0438 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F \u043D\u0438\u0436\u0435" }
      ],
      title: `\u0428\u0430\u0445\u043C\u0430\u0442\u044B: ${game.user.name}`,
      canCreate: ChessPermissionService.canOpenCreate(game.user),
      allowSpectatorsDefault: getSetting(SETTINGS.ALLOW_SPECTATORS_DEFAULT, true)
    };
  }
  _onRender(context, options) {
    super._onRender(context, options);
    this.element.querySelector("form")?.addEventListener("submit", (event) => this.#submit(event));
    this.element.querySelector('[data-action="cancel"]')?.addEventListener("click", () => this.close());
    this.element.querySelector('select[name="clockPreset"]')?.addEventListener("change", () => this.#syncClockFields());
    this.#syncClockFields();
  }
  #syncClockFields() {
    const preset = this.element.querySelector('select[name="clockPreset"]')?.value ?? CLOCK_PRESETS.NONE;
    const fields = this.element.querySelector(".fcm-clock-custom-fields");
    if (fields) fields.hidden = preset !== CLOCK_PRESETS.CUSTOM;
  }
  async #submit(event) {
    event.preventDefault();
    if (this.submitting) return;
    this.submitting = true;
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    for (const control of formElement.elements ?? []) control.disabled = true;
    const payload = {
      title: form.get("title"),
      whiteUserId: form.get("whiteUserId"),
      blackUserId: form.get("blackUserId"),
      whiteDisplayName: String(form.get("whiteDisplayName") ?? "").trim(),
      blackDisplayName: String(form.get("blackDisplayName") ?? "").trim(),
      startFen: String(form.get("startFen") ?? "").trim() || null,
      allowSpectators: form.get("allowSpectators") === "on",
      aiLevel: Number(form.get("aiLevel") || 2),
      aiDelayMinMs: Math.round(Math.max(0, Number(form.get("aiDelayMinSeconds") || 0)) * 1e3),
      aiDelayMaxMs: Math.round(Math.max(0, Number(form.get("aiDelayMaxSeconds") || 0)) * 1e3),
      clockPreset: String(form.get("clockPreset") ?? "none"),
      clockMinutes: Number(form.get("clockMinutes") || 10),
      clockIncrementSeconds: Number(form.get("clockIncrementSeconds") || 0)
    };
    try {
      const created = await ChessSocketService.request("create-game", payload);
      this.close();
      openChessBoard(created.id);
    } catch (error) {
      notifyError(error);
      this.submitting = false;
      for (const control of formElement.elements ?? []) control.disabled = false;
      this.#syncClockFields();
    }
  }
};

// src/apps/ChessLobbyApp.js
var ChessLobbyApp = class extends BaseApplication {
  static DEFAULT_OPTIONS = {
    id: `${MODULE_ID}-lobby`,
    classes: [MODULE_ID, "chess-lobby-app"],
    window: {
      title: "\u0428\u0430\u0445\u043C\u0430\u0442\u044B",
      icon: "fa-solid fa-chess-knight",
      resizable: true
    },
    position: {
      width: 720,
      height: 560
    }
  };
  static PARTS = {
    body: {
      template: `modules/${MODULE_ID}/src/templates/lobby.hbs`
    }
  };
  constructor(options = {}) {
    super(options);
    this.filter = "active";
    ChessAppRegistry.setLobby(this);
  }
  async _prepareContext(options) {
    const games = await ChessSocketService.request("list-games");
    const visible = games.filter((chessGame) => ChessPermissionService.canView(chessGame, game.user)).filter((chessGame) => this.#matchesFilter(chessGame)).map((chessGame) => ({
      ...chessGame,
      whiteName: playerName(chessGame, "white"),
      blackName: playerName(chessGame, "black"),
      turnText: chessGame.turn === "white" ? "\u0411\u0435\u043B\u044B\u0435" : "\u0427\u0451\u0440\u043D\u044B\u0435",
      statusText: this.#statusText(chessGame),
      modeText: chessGame.mode === "player-vs-ai" ? `AI ${chessGame.aiLevel ?? 1}` : "PvP",
      clockText: this.#clockText(chessGame),
      isMine: Boolean(ChessPermissionService.userColor(chessGame, game.user.id)),
      canArchive: ChessPermissionService.canArchive(chessGame, game.user),
      canDelete: ChessPermissionService.canDelete(chessGame, game.user),
      canRematch: ChessPermissionService.canRematch(chessGame, game.user),
      canUnarchive: ChessPermissionService.canArchive(chessGame, game.user) && chessGame.status === GAME_STATUS.ARCHIVED,
      updatedLabel: this.#date(chessGame.updatedAt)
    }));
    return {
      games: visible,
      hasGames: visible.length > 0,
      filter: this.filter,
      canCreate: ChessPermissionService.canOpenCreate(game.user),
      canImport: game.user.isGM,
      authorityWarning: !game.user.isGM && !ChessSocketService.hasActiveGm() ? "\u041D\u0435\u0442 \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0433\u043E \u0413\u041C-\u043A\u043B\u0438\u0435\u043D\u0442\u0430. \u041F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u043F\u0430\u0440\u0442\u0438\u0439 \u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D, \u043D\u043E \u0445\u043E\u0434\u044B \u0438\u0433\u0440\u043E\u043A\u043E\u0432 \u043D\u0435 \u0431\u0443\u0434\u0443\u0442 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u0430\u043D\u044B, \u043F\u043E\u043A\u0430 \u0413\u041C \u043D\u0435 \u0437\u0430\u0439\u0434\u0451\u0442 \u0432 \u043C\u0438\u0440." : null,
      filters: [
        { key: "active", label: "\u0410\u043A\u0442\u0438\u0432\u043D\u044B\u0435", active: this.filter === "active" },
        { key: "mine", label: "\u041C\u043E\u0438", active: this.filter === "mine" },
        { key: "finished", label: "\u0417\u0430\u0432\u0435\u0440\u0448\u0451\u043D\u043D\u044B\u0435", active: this.filter === "finished" },
        { key: "archived", label: "\u0410\u0440\u0445\u0438\u0432", active: this.filter === "archived" },
        { key: "all", label: "\u0412\u0441\u0435", active: this.filter === "all" }
      ]
    };
  }
  _onRender(context, options) {
    super._onRender(context, options);
    this.element.querySelector('[data-action="create"]')?.addEventListener("click", () => new ChessCreateGameDialog().render({ force: true }));
    this.element.querySelector('[data-action="refresh"]')?.addEventListener("click", () => this.render({ force: true }));
    this.element.querySelector('[data-action="import-json"]')?.addEventListener("click", () => this.#importJson());
    for (const button of this.element.querySelectorAll("[data-filter]")) {
      button.addEventListener("click", () => {
        this.filter = button.dataset.filter;
        this.render({ force: true });
      });
    }
    for (const button of this.element.querySelectorAll("[data-open-game]")) {
      button.addEventListener("click", () => openChessBoard(button.dataset.openGame));
    }
    for (const button of this.element.querySelectorAll("[data-archive-game]")) {
      button.addEventListener("click", () => this.#archive(button.dataset.archiveGame));
    }
    for (const button of this.element.querySelectorAll("[data-unarchive-game]")) {
      button.addEventListener("click", () => this.#unarchive(button.dataset.unarchiveGame));
    }
    for (const button of this.element.querySelectorAll("[data-rematch-game]")) {
      button.addEventListener("click", () => this.#rematch(button.dataset.rematchGame));
    }
    for (const button of this.element.querySelectorAll("[data-export-game]")) {
      button.addEventListener("click", () => this.#exportJson(button.dataset.exportGame));
    }
    for (const button of this.element.querySelectorAll("[data-delete-game]")) {
      button.addEventListener("click", () => this.#delete(button.dataset.deleteGame));
    }
  }
  async close(options) {
    ChessAppRegistry.deleteLobby(this);
    return super.close(options);
  }
  #matchesFilter(chessGame) {
    switch (this.filter) {
      case "active":
        return chessGame.status === GAME_STATUS.ACTIVE || chessGame.status === GAME_STATUS.WAITING;
      case "mine":
        return Boolean(ChessPermissionService.userColor(chessGame, game.user.id));
      case "finished":
        return chessGame.status === GAME_STATUS.FINISHED;
      case "archived":
        return chessGame.status === GAME_STATUS.ARCHIVED;
      case "all":
        return true;
      default:
        return true;
    }
  }
  #statusText(chessGame) {
    if (chessGame.status === GAME_STATUS.ARCHIVED) return "\u0410\u0440\u0445\u0438\u0432";
    if (chessGame.status === GAME_STATUS.FINISHED) return chessGame.resultText || "\u0417\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0430";
    if (chessGame.checkMate) return "\u041C\u0430\u0442";
    if (chessGame.staleMate) return "\u041F\u0430\u0442";
    if (chessGame.check) return "\u0428\u0430\u0445";
    return `\u0425\u043E\u0434: ${chessGame.turn === "white" ? "\u0431\u0435\u043B\u044B\u0435" : "\u0447\u0451\u0440\u043D\u044B\u0435"}`;
  }
  #clockText(chessGame) {
    const snapshot = ChessClockService.snapshot(chessGame);
    if (!snapshot.enabled) return null;
    return `\u23F1 ${snapshot.whiteLabel} / ${snapshot.blackLabel}`;
  }
  #date(timestamp) {
    if (!timestamp) return "\u2014";
    return new Intl.DateTimeFormat(game.i18n.lang || "ru", { dateStyle: "short", timeStyle: "short" }).format(new Date(timestamp));
  }
  async #archive(gameId) {
    try {
      await ChessSocketService.request("archive-game", { gameId });
      this.render({ force: true });
    } catch (error) {
      notifyError(error);
    }
  }
  async #unarchive(gameId) {
    try {
      await ChessSocketService.request("unarchive-game", { gameId });
      this.render({ force: true });
    } catch (error) {
      notifyError(error);
    }
  }
  async #rematch(gameId) {
    try {
      const created = await ChessSocketService.request("rematch-game", { gameId, swapColors: true });
      this.render({ force: true });
      openChessBoard(created.id);
    } catch (error) {
      notifyError(error);
    }
  }
  async #exportJson(gameId) {
    try {
      const chessGame = await ChessSocketService.request("get-game", { gameId });
      if (!chessGame) throw new Error("\u041F\u0430\u0440\u0442\u0438\u044F \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430.");
      await ChessExportService.downloadJson(chessGame);
    } catch (error) {
      notifyError(error);
    }
  }
  async #importJson() {
    try {
      const imported = await ChessExportService.readJsonFromUserFile();
      if (!imported) return;
      const created = await ChessSocketService.request("import-game", { game: imported });
      this.filter = "all";
      this.render({ force: true });
      openChessBoard(created.id);
    } catch (error) {
      notifyError(error);
    }
  }
  async #delete(gameId) {
    const ok = await confirmDialog({
      title: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0448\u0430\u0445\u043C\u0430\u0442\u043D\u0443\u044E \u043F\u0430\u0440\u0442\u0438\u044E?",
      content: "<p>\u041F\u0430\u0440\u0442\u0438\u044F \u0431\u0443\u0434\u0435\u0442 \u0443\u0434\u0430\u043B\u0435\u043D\u0430 \u0431\u0435\u0437\u0432\u043E\u0437\u0432\u0440\u0430\u0442\u043D\u043E.</p>",
      defaultYes: false
    });
    if (!ok) return;
    try {
      await ChessSocketService.request("delete-game", { gameId });
      this.render({ force: true });
    } catch (error) {
      notifyError(error);
    }
  }
};

// src/services/ChessInviteService.js
var ChessInviteService = class {
  static #prompted = /* @__PURE__ */ new Set();
  static #ignored = /* @__PURE__ */ new Set();
  static async checkAll() {
    try {
      const games = await ChessSocketService.request("list-games");
      for (const chessGame of games) {
        if (chessGame?.id) await this.check(chessGame.id);
      }
    } catch (error) {
      console.debug("fbl-chess-minigame | invitation scan skipped", error);
    }
  }
  static async check(gameId, { force = false } = {}) {
    if (!gameId) return;
    if (!force && (this.#ignored.has(gameId) || this.#prompted.has(gameId))) return;
    if (ChessAppRegistry.isBoardOpen(gameId)) return;
    let chessGame = null;
    try {
      chessGame = await ChessSocketService.request("get-game", { gameId });
    } catch (error) {
      notifyError(error);
      return;
    }
    if (!chessGame || chessGame.status !== GAME_STATUS.ACTIVE) return;
    const ownColor = ChessPermissionService.userColor(chessGame, game.user.id);
    if (!ownColor) return;
    if (!force && this.#prompted.has(gameId)) return;
    this.#prompted.add(gameId);
    const opponentColor = ownColor === "white" ? "black" : "white";
    const color = ownColor === "white" ? "\u0431\u0435\u043B\u044B\u043C\u0438" : "\u0447\u0451\u0440\u043D\u044B\u043C\u0438";
    const open = await confirmDialog({
      title: "\u0428\u0430\u0445\u043C\u0430\u0442\u043D\u0430\u044F \u043F\u0430\u0440\u0442\u0438\u044F \u043D\u0430\u0447\u0430\u043B\u0430\u0441\u044C",
      content: `<div class="fcm-dialog-content"><p><strong>${escapeHtml(chessGame.title)}</strong></p><p>\u0412\u044B \u0438\u0433\u0440\u0430\u0435\u0442\u0435 ${color}. \u0421\u043E\u043F\u0435\u0440\u043D\u0438\u043A: ${escapeHtml(playerName(chessGame, opponentColor))}.</p></div>`,
      defaultYes: true
    });
    if (open) {
      this.#ignored.delete(gameId);
      openChessBoard(gameId);
      return;
    }
    this.#ignored.add(gameId);
  }
};

// src/main.js
Hooks.once("init", () => {
  ChessSocketService.initialize();
  game.settings.register(MODULE_ID, SETTINGS.CHAT_NOTIFICATIONS, {
    name: "\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F \u0432 \u0447\u0430\u0442",
    hint: "\u041F\u0438\u0441\u0430\u0442\u044C \u0432 \u0447\u0430\u0442 \u0445\u043E\u0434\u044B, \u0448\u0430\u0445, \u043C\u0430\u0442 \u0438 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u043F\u0430\u0440\u0442\u0438\u0438.",
    scope: "world",
    config: true,
    type: Boolean,
    default: false
  });
  game.settings.register(MODULE_ID, SETTINGS.CREATE_PERMISSION, {
    name: "\u041A\u0442\u043E \u043C\u043E\u0436\u0435\u0442 \u0441\u043E\u0437\u0434\u0430\u0432\u0430\u0442\u044C \u0448\u0430\u0445\u043C\u0430\u0442\u043D\u044B\u0435 \u043F\u0430\u0440\u0442\u0438\u0438",
    hint: "\u041E\u0433\u0440\u0430\u043D\u0438\u0447\u0438\u0432\u0430\u0435\u0442 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u043D\u043E\u0432\u044B\u0445 \u043F\u0430\u0440\u0442\u0438\u0439. \u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0438\u0433\u0440\u043E\u043A\u043E\u0432 \u0432\u0441\u0451 \u0440\u0430\u0432\u043D\u043E \u043E\u0431\u0440\u0430\u0431\u0430\u0442\u044B\u0432\u0430\u044E\u0442\u0441\u044F \u0447\u0435\u0440\u0435\u0437 \u0430\u043A\u0442\u0438\u0432\u043D\u044B\u0439 \u0413\u041C-\u043A\u043B\u0438\u0435\u043D\u0442.",
    scope: "world",
    config: true,
    type: String,
    choices: {
      [CREATE_PERMISSION.GM_ONLY]: "\u0422\u043E\u043B\u044C\u043A\u043E \u0413\u041C",
      [CREATE_PERMISSION.PARTICIPANTS]: "\u0413\u041C \u0438 \u0438\u0433\u0440\u043E\u043A, \u0443\u0447\u0430\u0441\u0442\u0432\u0443\u044E\u0449\u0438\u0439 \u0432 \u043F\u0430\u0440\u0442\u0438\u0438",
      [CREATE_PERMISSION.ANYONE]: "\u041B\u044E\u0431\u043E\u0439 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C"
    },
    default: CREATE_PERMISSION.GM_ONLY
  });
  game.settings.register(MODULE_ID, SETTINGS.ALLOW_SPECTATORS_DEFAULT, {
    name: "\u041D\u0430\u0431\u043B\u044E\u0434\u0430\u0442\u0435\u043B\u0438 \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E",
    hint: "\u0415\u0441\u043B\u0438 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u043E, \u043D\u043E\u0432\u044B\u0435 \u043F\u0430\u0440\u0442\u0438\u0438 \u0432\u0438\u0434\u043D\u044B \u0432\u0441\u0435\u043C \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F\u043C \u0432 \u043B\u043E\u0431\u0431\u0438. \u0415\u0441\u043B\u0438 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u043E, \u043F\u0430\u0440\u0442\u0438\u044F \u0432\u0438\u0434\u043D\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0430\u043C \u0438 \u0413\u041C\u0443.",
    scope: "world",
    config: true,
    type: Boolean,
    default: true
  });
  game.settings.register(MODULE_ID, SETTINGS.BOARD_THEME, {
    name: "\u0422\u0435\u043C\u0430 \u0448\u0430\u0445\u043C\u0430\u0442\u043D\u043E\u0439 \u0434\u043E\u0441\u043A\u0438",
    hint: "\u041C\u0435\u043D\u044F\u0435\u0442 \u0446\u0432\u0435\u0442\u043E\u0432\u0443\u044E \u0441\u0445\u0435\u043C\u0443 \u043A\u043B\u0435\u0442\u043E\u043A \u0434\u043E\u0441\u043A\u0438 \u0431\u0435\u0437 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0445 \u043F\u0430\u0440\u0442\u0438\u0439.",
    scope: "client",
    config: true,
    type: String,
    choices: {
      [BOARD_THEMES.CLASSIC]: "\u041A\u043B\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043A\u0430\u044F",
      [BOARD_THEMES.GREEN]: "\u0417\u0435\u043B\u0451\u043D\u0430\u044F",
      [BOARD_THEMES.ASH]: "\u041F\u0435\u043F\u0435\u043B\u044C\u043D\u0430\u044F"
    },
    default: BOARD_THEMES.CLASSIC
  });
  game.settings.register(MODULE_ID, SETTINGS.AI_DELAY_MS, {
    name: "\u0417\u0430\u0434\u0435\u0440\u0436\u043A\u0430 \u0445\u043E\u0434\u0430 \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u0430, \u043C\u0441",
    hint: "\u041F\u0430\u0443\u0437\u0430 \u043F\u0435\u0440\u0435\u0434 \u0445\u043E\u0434\u043E\u043C AI. \u041D\u0443\u0436\u043D\u0430, \u0447\u0442\u043E\u0431\u044B \u0445\u043E\u0434 \u043D\u0435 \u043F\u0440\u043E\u0438\u0441\u0445\u043E\u0434\u0438\u043B \u043C\u0433\u043D\u043E\u0432\u0435\u043D\u043D\u043E \u0438 \u0438\u0433\u0440\u043E\u043A \u0443\u0441\u043F\u0435\u0432\u0430\u043B \u0443\u0432\u0438\u0434\u0435\u0442\u044C \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 \u0434\u043E\u0441\u043A\u0438.",
    scope: "world",
    config: true,
    type: Number,
    default: 450,
    range: { min: 0, max: 5e3, step: 50 }
  });
  game.settings.register(MODULE_ID, SETTINGS.SOUND_SETTINGS, {
    name: "\u0417\u0432\u0443\u043A\u0438 \u0448\u0430\u0445\u043C\u0430\u0442",
    hint: "\u041E\u0431\u0449\u0438\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0437\u0432\u0443\u043A\u043E\u0432 \u0448\u0430\u0445\u043C\u0430\u0442\u043D\u043E\u0439 \u043C\u0438\u043D\u0438\u0438\u0433\u0440\u044B. \u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u0443\u0435\u0442\u0441\u044F \u0447\u0435\u0440\u0435\u0437 \u043E\u043A\u043D\u043E \u043F\u0430\u0440\u0442\u0438\u0438, \u043A\u043D\u043E\u043F\u043A\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0413\u041C\u0443.",
    scope: "world",
    config: false,
    type: Object,
    default: ChessSoundService.defaultSettings(),
    onChange: (value) => {
      const clean = ChessSoundService.normalize(value);
      if (JSON.stringify(clean) !== JSON.stringify(value ?? {})) {
        game.settings.set(MODULE_ID, SETTINGS.SOUND_SETTINGS, clean).catch((error) => console.warn(`${MODULE_ID} | Failed to normalize chess sounds`, error));
      }
    }
  });
  game.settings.register(MODULE_ID, SETTINGS.PIECE_IMAGES, {
    name: "\u041A\u0430\u0441\u0442\u043E\u043C\u043D\u044B\u0435 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u044F \u0448\u0430\u0445\u043C\u0430\u0442\u043D\u044B\u0445 \u0444\u0438\u0433\u0443\u0440",
    hint: "\u041E\u0431\u044A\u0435\u043A\u0442 \u0441 \u043F\u0443\u0442\u044F\u043C\u0438 \u043A \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u044F\u043C \u0444\u0438\u0433\u0443\u0440. \u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u0443\u0435\u0442\u0441\u044F \u0447\u0435\u0440\u0435\u0437 \u043E\u043A\u043D\u043E \u043F\u0430\u0440\u0442\u0438\u0438, \u043A\u043D\u043E\u043F\u043A\u0430 \u0432 \u0448\u0430\u043F\u043A\u0435 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0413\u041C\u0443.",
    scope: "world",
    config: false,
    type: Object,
    default: {},
    onChange: (value) => {
      const clean = normalizePieceImages(value);
      if (JSON.stringify(clean) !== JSON.stringify(value ?? {})) {
        game.settings.set(MODULE_ID, SETTINGS.PIECE_IMAGES, clean).catch((error) => console.warn(`${MODULE_ID} | Failed to normalize piece images`, error));
        return;
      }
      ChessAppRegistry.requestRender();
    }
  });
});
Hooks.once("ready", () => {
  game.fblChess = {
    openLobby: () => openChessLobby(),
    openCreate: () => new ChessCreateGameDialog().render({ force: true }),
    openPieceImages: () => new ChessPieceImagesDialog().render({ force: true }),
    openSoundSettings: () => new ChessSoundSettingsDialog().render({ force: true }),
    openGame: (gameId) => openChessBoard(gameId),
    listGames: () => ChessSocketService.request("list-games"),
    inviteGame: (gameId, userIds = []) => ChessSocketService.inviteUsers(Array.isArray(userIds) ? userIds : [userIds], gameId),
    socketStatus: () => ChessSocketService.debugStatus(),
    wakeAi: () => ChessSocketService.wakeAiTurns(),
    forceAiMove: (gameId) => ChessSocketService.forceAiMove(gameId),
    checkClocks: () => ChessSocketService.request("check-clock-flags"),
    rematchGame: (gameId, options = {}) => ChessSocketService.request("rematch-game", { gameId, swapColors: options.swapColors !== false, title: options.title }),
    importGame: async () => {
      const imported = await ChessExportService.readJsonFromUserFile();
      if (!imported) return null;
      return ChessSocketService.request("import-game", { game: imported });
    },
    exportGameJson: async (gameId) => {
      const chessGame = await ChessSocketService.request("get-game", { gameId });
      if (!chessGame) throw new Error("\u041F\u0430\u0440\u0442\u0438\u044F \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430.");
      return ChessExportService.downloadJson(chessGame);
    },
    exportGamePgn: async (gameId) => {
      const chessGame = await ChessSocketService.request("get-game", { gameId });
      if (!chessGame) throw new Error("\u041F\u0430\u0440\u0442\u0438\u044F \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430.");
      return ChessExportService.downloadPgn(chessGame);
    }
  };
  Hooks.on("createJournalEntry", (entry) => {
    const gameId = ChessGameRepository.indexEntry(entry);
    if (gameId) ChessAppRegistry.requestRender(gameId);
  });
  Hooks.on("updateJournalEntry", (entry) => {
    const gameId = ChessGameRepository.indexEntry(entry);
    if (gameId) ChessAppRegistry.requestRender(gameId);
  });
  Hooks.on("deleteJournalEntry", (entry) => {
    if (entry.getFlag(MODULE_ID, "kind") !== "chess-game") return;
    ChessGameRepository.forgetEntry(entry);
    ChessAppRegistry.requestRender();
  });
  Hooks.on(`${MODULE_ID}.changed`, (gameId) => {
    ChessAppRegistry.requestRender(gameId);
  });
  Hooks.on(`${MODULE_ID}.invite`, (gameId) => {
    ChessInviteService.check(gameId, { force: true });
  });
  Hooks.on(`${MODULE_ID}.socketReady`, () => {
    ChessInviteService.checkAll();
    ChessSocketService.startClockMaintenance();
    ChessSocketService.wakeAiTurns().catch((error) => console.warn(`${MODULE_ID} | AI wake failed`, error));
  });
  ChessSocketService.startClockMaintenance();
  setTimeout(() => ChessInviteService.checkAll(), 1200);
  setTimeout(() => ChessSocketService.wakeAiTurns().catch((error) => console.warn(`${MODULE_ID} | AI wake failed`, error)), 1800);
  console.log(`${MODULE_ID} | ready. Use game.fblChess.openLobby() to open the lobby.`);
});
