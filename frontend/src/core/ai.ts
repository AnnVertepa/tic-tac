
import { checkWinner, isDraw, makeMove } from './gameLogic'

import type { Board, Difficulty, Player } from './types'

export type Position = [number, number]

function getAvailableMoves(board: Board): Position[] {
  const moves: Position[] = []

  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      if (board[row][col] === null) {
        moves.push([row, col])
      }
    }
  }

  return moves
}

export function easyDifficulty(board: Board): Position | null {
  if (checkWinner(board) || isDraw(board)) {
    return null
  }

  const moves = getAvailableMoves(board)

  if (moves.length === 0) {
    return null
  }

  const randomIndex = Math.floor(Math.random() * moves.length)

  return moves[randomIndex]
}

function findWinningMove(
  board: Board,
  player: Player
): Position | null {
  const moves = getAvailableMoves(board)

  for (const [row, col] of moves) {
    const nextBoard = makeMove(board, row, col, player)

    if (checkWinner(nextBoard) === player) {
      return [row, col]
    }
  }

  return null
}

export function mediumDifficulty(board: Board): Position | null {
  if (checkWinner(board) || isDraw(board)) {
    return null
  }

  const winMove = findWinningMove(board, 'O')

  if (winMove) {
    return winMove
  }

  const blockMove = findWinningMove(board, 'X')

  if (blockMove) {
    return blockMove
  }

  if (board[1][1] === null) {
    return [1, 1]
  }

  return easyDifficulty(board)
}

function minimax(
  board: Board,
  depth: number,
  isMaximizing: boolean
): number {
  const winner = checkWinner(board)

  if (winner === 'O') {
    return 10 - depth
  }

  if (winner === 'X') {
    return depth - 10
  }

  if (isDraw(board)) {
    return 0
  }

  const moves = getAvailableMoves(board)

  if (isMaximizing) {
    let bestScore = -Infinity

    for (const [row, col] of moves) {
      const nextBoard = makeMove(board, row, col, 'O')
      const score = minimax(nextBoard, depth + 1, false)

      bestScore = Math.max(bestScore, score)
    }

    return bestScore
  }

  let bestScore = Infinity

  for (const [row, col] of moves) {
    const nextBoard = makeMove(board, row, col, 'X')
    const score = minimax(nextBoard, depth + 1, true)

    bestScore = Math.min(bestScore, score)
  }

  return bestScore
}

export function hardDifficulty(board: Board): Position | null {
  if (checkWinner(board) || isDraw(board)) {
    return null
  }

  const moves = getAvailableMoves(board)

  if (moves.length === 0) {
    return null
  }

  let bestScore = -Infinity
  let bestMove: Position | null = null

  for (const [row, col] of moves) {
    const nextBoard = makeMove(board, row, col, 'O')
    const score = minimax(nextBoard, 0, false)

    if (score > bestScore) {
      bestScore = score
      bestMove = [row, col]
    }
  }

  return bestMove
}

export function getAiMove(
  board: Board,
  difficulty: Difficulty
): Position | null {
  switch (difficulty) {
  case 'easy':
    return easyDifficulty(board)
  case 'medium':
    return mediumDifficulty(board)
  case 'hard':
    return hardDifficulty(board)
  }
}
