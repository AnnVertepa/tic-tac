import {
  createBoard,
  isValidMove,
  makeMove,
  checkWinner,
  isDraw,
  getWinningLine
} from './gameLogic'

import type { Board } from './types'

describe('Game logic', () => {
  test('создаёт пустое поле 3x3', () => {
    const board = createBoard()

    expect(board).toHaveLength(3)
    expect(board.every(row => row.length === 3)).toBe(true)
    expect(board.flat().every(cell => cell === null)).toBe(true)
  })

  test('разрешает ход в свободную клетку', () => {
    const board = createBoard()

    expect(isValidMove(board, 0, 0)).toBe(true)
    expect(isValidMove(board, 1, 1)).toBe(true)
  })

  test('запрещает ход в занятую клетку', () => {
    const board = makeMove(createBoard(), 0, 0, 'X')

    expect(isValidMove(board, 0, 0)).toBe(false)
  })

  test('запрещает координаты за пределами поля', () => {
    const board = createBoard()

    expect(isValidMove(board, -1, 0)).toBe(false)
    expect(isValidMove(board, 3, 0)).toBe(false)
    expect(isValidMove(board, 0, -1)).toBe(false)
    expect(isValidMove(board, 0, 3)).toBe(false)
    expect(isValidMove(board, 1.5, 1)).toBe(false)
  })

  test('размещает символ в выбранной клетке', () => {
    const board = makeMove(createBoard(), 1, 1, 'X')

    expect(board[1][1]).toBe('X')
  })

  test('не изменяет исходное поле', () => {
    const original = createBoard()
    const updated = makeMove(original, 1, 1, 'O')

    expect(original[1][1]).toBeNull()
    expect(updated[1][1]).toBe('O')
    expect(updated).not.toBe(original)
  })

  test('не перезаписывает занятую клетку', () => {
    const board = makeMove(createBoard(), 0, 0, 'X')
    const updated = makeMove(board, 0, 0, 'O')

    expect(updated).toBe(board)
    expect(updated[0][0]).toBe('X')
  })

  test('определяет победу по горизонтали', () => {
    const board: Board = [
      ['X', 'X', 'X'],
      [null, 'O', null],
      [null, null, 'O']
    ]

    expect(checkWinner(board)).toBe('X')
    expect(getWinningLine(board)).toEqual([
      [0, 0], [0, 1], [0, 2]
    ])
  })

  test('определяет победу по вертикали', () => {
    const board: Board = [
      ['O', 'X', null],
      ['O', 'X', null],
      ['O', null, 'X']
    ]

    expect(checkWinner(board)).toBe('O')
  })

  test('определяет победу по диагонали', () => {
    const board: Board = [
      ['X', 'O', null],
      [null, 'X', 'O'],
      [null, null, 'X']
    ]

    expect(checkWinner(board)).toBe('X')
  })

  test('возвращает null при отсутствии победителя', () => {
    expect(checkWinner(createBoard())).toBeNull()
    expect(getWinningLine(createBoard())).toBeNull()
  })

  test('определяет ничью', () => {
    const board: Board = [
      ['X', 'O', 'X'],
      ['X', 'O', 'O'],
      ['O', 'X', 'X']
    ]

    expect(isDraw(board)).toBe(true)
    expect(checkWinner(board)).toBeNull()
  })

  test('не считает незавершённую игру ничьей', () => {
    expect(isDraw(createBoard())).toBe(false)
  })

  test('не считает победу ничьей', () => {
    const board: Board = [
      ['X', 'X', 'X'],
      ['O', 'O', 'X'],
      ['O', 'X', 'O']
    ]

    expect(isDraw(board)).toBe(false)
  })

  test('запрещает ходы после победы', () => {
    const board: Board = [
      ['X', 'X', 'X'],
      ['O', 'O', null],
      [null, null, null]
    ]

    const updated = makeMove(board, 2, 2, 'O')

    expect(updated).toBe(board)
    expect(updated[2][2]).toBeNull()
  })

  test('запрещает ходы после ничьей', () => {
    const board: Board = [
      ['X', 'O', 'X'],
      ['X', 'O', 'O'],
      ['O', 'X', 'X']
    ]

    expect(makeMove(board, 0, 0, 'O')).toBe(board)
  })
})
