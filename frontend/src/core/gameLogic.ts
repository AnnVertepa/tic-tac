
import type { Board, Player } from './types'

type Position = [number, number]
type WinningLine = [Position, Position, Position]

const WINNING_LINES: WinningLine[] = [
  [[0, 0], [0, 1], [0, 2]],
  [[1, 0], [1, 1], [1, 2]],
  [[2, 0], [2, 1], [2, 2]],
  [[0, 0], [1, 0], [2, 0]],
  [[0, 1], [1, 1], [2, 1]],
  [[0, 2], [1, 2], [2, 2]],
  [[0, 0], [1, 1], [2, 2]],
  [[0, 2], [1, 1], [2, 0]]
]

export function createBoard(): Board {
  return [
    [null, null, null],
    [null, null, null],
    [null, null, null]
  ]
}

export function isValidMove(
  board: Board,
  row: number,
  col: number
): boolean {
  if (
    !Number.isInteger(row) ||
    !Number.isInteger(col) ||
    row < 0 ||
    row > 2 ||
    col < 0 ||
    col > 2
  ) {
    return false
  }

  return board[row]?.[col] === null
}

export function makeMove(
  board: Board,
  row: number,
  col: number,
  player: Player
): Board {
  if (!isValidMove(board, row, col) || checkWinner(board) || isDraw(board)) {
    return board
  }

  const newBoard = board.map(line => [...line])
  newBoard[row][col] = player

  return newBoard
}

export function getWinningLine(board: Board): WinningLine | null {
  for (const line of WINNING_LINES) {
    const [[r1, c1], [r2, c2], [r3, c3]] = line

    const first = board[r1]?.[c1]

    if (
      first != null &&
      first === board[r2]?.[c2] &&
      first === board[r3]?.[c3]
    ) {
      return line
    }
  }

  return null
}

export function checkWinner(board: Board): Player | null {
  const line = getWinningLine(board)

  if (!line) {
    return null
  }

  const [row, col] = line[0]

  return board[row][col]
}

export function isDraw(board: Board): boolean {
  if (checkWinner(board) !== null) {
    return false
  }

  return board.every(row => row.every(cell => cell !== null))
}
