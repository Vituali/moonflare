"use client";

import { useState, useEffect, useRef } from "react";

type PieceColor = "white" | "black";
type PieceType = "king" | "queen" | "rook" | "bishop" | "knight" | "pawn";

interface Square {
  row: number;
  col: number;
  piece?: {
    type: PieceType;
    color: PieceColor;
  };
  isValidMove?: boolean;
}

export interface Move {
  from: { row: number; col: number };
  to: { row: number; col: number };
  promotion?: PieceType;
}

export function ChessBoard({ onMove, remoteMove }: { onMove: (move: Move) => void; remoteMove?: Move | null }) {
  const [board, setBoard] = useState<Square[][]>(() => {
    const initBoard: Square[][] = Array(8).fill(null).map((_, r) =>
      Array(8).fill(null).map((_, c) => ({ row: r, col: c, piece: undefined, isValidMove: false }))
    );

    // White pieces
    const whitePieces: PieceType[] = ["rook", "knight", "bishop", "queen", "king", "bishop", "knight", "rook"];
    whitePieces.forEach((type, c) => {
      initBoard[0][c].piece = { type, color: "white" };
    });
    for (let c = 0; c < 8; c++) {
      initBoard[1][c].piece = { type: "pawn", color: "white" };
    }

    // Black pieces
    const blackPieces: PieceType[] = ["rook", "knight", "bishop", "queen", "king", "bishop", "knight", "rook"];
    blackPieces.forEach((type, c) => {
      initBoard[7][c].piece = { type, color: "black" };
    });
    for (let c = 0; c < 8; c++) {
      initBoard[6][c].piece = { type: "pawn", color: "black" };
    }

    return initBoard;
  });
  const [selectedSquare, setSelectedSquare] = useState<{ row: number; col: number } | null>(null);
  const [validMoves, setValidMoves] = useState<{ row: number; col: number }[]>([]);
  const [gameOver, setGameOver] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);

  const pieceSymbols: Record<PieceColor, Record<PieceType, string>> = {
    white: {
      king: "K",
      queen: "Q",
      rook: "R",
      bishop: "B",
      knight: "N",
      pawn: "P",
    },
    black: {
      king: "k",
      queen: "q",
      rook: "r",
      bishop: "b",
      knight: "n",
      pawn: "p",
    },
  };

  // Initialize board pieces
  useEffect(() => {
    const initPieces = () => {
      const newBoard: Square[][] = Array(8).fill(null).map((_, r) =>
        Array(8).fill(null).map((_, c) => ({ row: r, col: c, piece: undefined, isValidMove: false }))
      );

      // White pieces
      const whitePieces: PieceType[] = ["rook", "knight", "bishop", "queen", "king", "bishop", "knight", "rook"];
      whitePieces.forEach((type, c) => {
        newBoard[0][c].piece = { type, color: "white" };
      });
      for (let c = 0; c < 8; c++) {
        newBoard[1][c].piece = { type: "pawn", color: "white" };
      }

      // Black pieces
      const blackPieces: PieceType[] = ["rook", "knight", "bishop", "queen", "king", "bishop", "knight", "rook"];
      blackPieces.forEach((type, c) => {
        newBoard[7][c].piece = { type, color: "black" };
      });
      for (let c = 0; c < 8; c++) {
        newBoard[6][c].piece = { type: "pawn", color: "black" };
      }

      setBoard(newBoard);
    };
    initPieces();
  }, []);

  // Apply remote move from opponent
  useEffect(() => {
    if (!remoteMove) return;
    setBoard(prev => {
      const newBoard = prev.map(r => r.map(sq => ({ ...sq })));
      const movingPiece = newBoard[remoteMove.from.row][remoteMove.from.col].piece;
      newBoard[remoteMove.to.row][remoteMove.to.col].piece = movingPiece;
      newBoard[remoteMove.from.row][remoteMove.from.col].piece = undefined;
      return newBoard;
    });
  }, [remoteMove]);

  // Calculate valid moves for a piece
  useEffect(() => {
    if (!selectedSquare) {
      setValidMoves([]);
      return;
    }

    const { row, col } = selectedSquare;
    const piece = board[row][col]?.piece;
    if (!piece) {
      setValidMoves([]);
      return;
    }

    const moves: { row: number; col: number }[] = [];

    switch (piece.type) {
      case "pawn": {
        const direction = piece.color === "white" ? -1 : 1;
        const startRow = piece.color === "white" ? 6 : 1;

        // Forward move
        if (row + direction >= 0 && row + direction < 8 && !board[row + direction][col]?.piece) {
          moves.push({ row: row + direction, col });
          // Double from start
          if (row === startRow && row + 2 * direction >= 0 && row + 2 * direction < 8 && !board[row + 2 * direction][col]?.piece) {
            moves.push({ row: row + 2 * direction, col });
          }
        }

        // Captures
        [ -1, 1 ].forEach(dc => {
          if (col + dc >= 0 && col + dc < 8) {
            const target = board[row + direction][col + dc];
            if (target?.piece && target?.piece.color !== piece.color) {
              moves.push({ row: row + direction, col: col + dc });
            }
          }
        });
        break;
      }

      case "rook": {
        const directions = [[1, 0], [-1, 0], [0, 1], [0, -1]];
        for (const [dr, dc] of directions) {
          let r = row + dr;
          let c = col + dc;
          while (r >= 0 && r < 8 && c >= 0 && c < 8) {
            if (!board[r][c]?.piece) {
              moves.push({ row: r, col: c });
            } else if (board[r][c]?.piece?.color !== piece.color) {
              moves.push({ row: r, col: c });
              break;
            }
            break;
          }
        }
        break;
      }

      case "bishop": {
        const directions = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
        for (const [dr, dc] of directions) {
          let r = row + dr;
          let c = col + dc;
          while (r >= 0 && r < 8 && c >= 0 && c < 8) {
            if (!board[r][c]?.piece) {
              moves.push({ row: r, col: c });
            } else if (board[r][c]?.piece?.color !== piece.color) {
              moves.push({ row: r, col: c });
              break;
            }
            break;
          }
        }
        break;
      }

      case "queen": {
        const directions = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
        for (const [dr, dc] of directions) {
          let r = row + dr;
          let c = col + dc;
          while (r >= 0 && r < 8 && c >= 0 && c < 8) {
            if (!board[r][c]?.piece) {
              moves.push({ row: r, col: c });
            } else if (board[r][c]?.piece?.color !== piece.color) {
              moves.push({ row: r, col: c });
              break;
            }
            break;
          }
        }
        break;
      }

      case "knight": {
        const knightMoves = [
          [2, 1], [2, -1], [-2, 1], [-2, -1],
          [1, 2], [1, -2], [-1, 2], [-1, -2]
        ];
        for (const [dr, dc] of knightMoves) {
          const r = row + dr;
          const c = col + dc;
          if (r >= 0 && r < 8 && c >= 0 && c < 8 && (!board[r][c]?.piece || board[r][c]?.piece?.color !== piece.color)) {
            moves.push({ row: r, col: c });
          }
        }
        break;
      }

      case "king": {
        const kingMoves = [
          [1, 0], [-1, 0], [0, 1], [0, -1],
          [1, 1], [1, -1], [-1, 1], [-1, -1]
        ];
        for (const [dr, dc] of kingMoves) {
          const r = row + dr;
          const c = col + dc;
          if (r >= 0 && r < 8 && c >= 0 && c < 8 && (!board[r][c]?.piece || board[r][c]?.piece?.color !== piece.color)) {
            moves.push({ row: r, col: c });
          }
        }
        break;
      }
    }

    setValidMoves(moves);
  }, [board, selectedSquare]);

  // Handle square click
  const handleSquareClick = (row: number, col: number) => {
    const piece = board[row][col]?.piece;

    // If clicking on own piece, select it
    if (piece && piece.color === "white") {
      setSelectedSquare({ row, col });
      setValidMoves([]);
    } else if (selectedSquare && validMoves.some(m => m.row === row && m.col === col)) {
      // Make move
      const newBoard = board.map(r => r.map(sq => ({ ...sq })));
      const movingPiece = newBoard[selectedSquare.row][selectedSquare.col].piece;
      newBoard[row][col].piece = movingPiece;
      newBoard[selectedSquare.row][selectedSquare.col].piece = undefined;
      setBoard(newBoard);
      
      const move: Move = {
        from: selectedSquare,
        to: { row, col }
      };
      onMove(move);
      setSelectedSquare(null);
      setValidMoves([]);
    } else if (!selectedSquare) {
      setSelectedSquare({ row, col });
      setValidMoves([]);
    } else {
      setSelectedSquare(null);
      setValidMoves([]);
    }
  };

  // Check for checkmate/stalemate
  useEffect(() => {
    // Simple check - if no valid moves for current player
    const currentPlayer = "white"; // Simplified - would need turn tracking
    let hasValidMoves = false;

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (board[r][c]?.piece?.color === currentPlayer) {
          hasValidMoves = true;
          break;
        }
      }
      if (hasValidMoves) break;
    }

    if (!hasValidMoves) {
      setGameOver(true);
      setWinner(currentPlayer === "white" ? "black" : "white");
    }
  }, [board]);

  return (
    <div className="chess-board">
      {board.map((row, r) =>
        row.map((square, c) => {
          const piece = square.piece;
          const isSelected = selectedSquare && selectedSquare.row === r && selectedSquare.col === c;
          const isValidMove = validMoves.some(m => m.row === r && m.col === c);
          const isGameOver = gameOver && winner && !(piece?.color === "white" || piece?.color === "black");

          const squareClass = isSelected
            ? "square selected"
            : isValidMove
              ? "square valid-move"
              : isGameOver
                ? "square game-over"
                : "";

          return (
            <div
              key={r * 8 + c}
              className={`square ${squareClass}`}
              onClick={() => handleSquareClick(r, c)}
              style={{ backgroundColor: (r + c) % 2 === 0 ? "#f0d9b5" : "#b58863" }}
            >
              {piece && !gameOver && (
                <span className="piece">{pieceSymbols[piece.color][piece.type]}</span>
              )}
              {isSelected && piece?.color === "white" && (
                <div className="valid-move-indicator"></div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}