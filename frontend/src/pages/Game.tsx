
import { useState } from 'react'

import { GameBoard, GameControls } from '@my-app/ui-library'
import { Link } from 'react-router-dom'

import { getAiMove } from '../core/ai'
import {
  createBoard,
  makeMove,
  checkWinner,
  isDraw,
  getWinningLine
} from '../core/gameLogic'

import type { Board, Difficulty } from '../core/types'

export const Game = () => {
  const [board, setBoard] = useState<Board>(createBoard)
  const [difficulty, setDifficulty] = useState<Difficulty>('easy')
  const [surrendered, setSurrendered] = useState<boolean>(false)

  const winner = checkWinner(board)
  const draw = isDraw(board)
  const gameOver = winner !== null || draw || surrendered

  const winningLine = getWinningLine(board)

  const handleCellClick = (row: number, col: number): void => {
    if (gameOver) {
      return
    }

    const playerBoard = makeMove(board, row, col, 'X')

    if (playerBoard === board) {
      return
    }

    if (checkWinner(playerBoard) || isDraw(playerBoard)) {
      setBoard(playerBoard)

      return
    }

    const aiMove = getAiMove(playerBoard, difficulty)

    if (aiMove) {
      const [aiRow, aiCol] = aiMove
      const nextBoard = makeMove(playerBoard, aiRow, aiCol, 'O')
      setBoard(nextBoard)
    } else {
      setBoard(playerBoard)
    }
  }

  const handleNewGame = (): void => {
    setBoard(createBoard())
    setSurrendered(false)
  }

  const handleDifficultyChange = (value: Difficulty): void => {
    setDifficulty(value)
    setBoard(createBoard())
    setSurrendered(false)
  }

  const handleSurrender = (): void => {
    if (!gameOver) {
      setSurrendered(true)
    }
  }

  const getStatus = (): string => {
    if (surrendered) {
      return 'Ты сдался! Победил компьютер.'
    }

    if (winner === 'X') {
      return 'Поздравляем! Ты победил!'
    }

    if (winner === 'O') {
      return 'Победил компьютер!'
    }

    if (draw) {
      return 'Ничья!'
    }

    return 'Твой ход (X)'
  }

  return (
    <main>
      <h1>Крестики-нолики с ИИ</h1>

      <p>Ты играешь за X, компьютер играет за O</p>

      <h2 aria-live="polite">{getStatus()}</h2>

      <GameBoard
        board={board}
        onCellClick={handleCellClick}
        disabled={gameOver}
        winningLine={winningLine}
      />

      <GameControls
        difficulty={difficulty}
        onDifficultyChange={handleDifficultyChange}
        onNewGame={handleNewGame}
        onSurrender={handleSurrender}
        canSurrender={!gameOver}
      />

      <p style={{ marginTop: '20px' }}>
        <Link to="/">Вернуться в главное меню</Link>
      </p>
    </main>
  )
}
