import {
  easyDifficulty,
  mediumDifficulty,
  hardDifficulty,
  getAiMove
} from './ai'
import {
  createBoard,
  makeMove,
  checkWinner,
  isDraw
} from './gameLogic'

import type { Board } from './types'

describe('AI difficulty', () => {
  const drawBoard: Board = [
    ['X', 'O', 'X'],
    ['X', 'O', 'O'],
    ['O', 'X', 'X']
  ]

  test('лёгкий ИИ выбирает свободную клетку', () => {
    const board = createBoard()
    board[0][0] = 'X'

    const move = easyDifficulty(board)

    expect(move).not.toBeNull()

    if (move) {
      const [row, col] = move
      expect(board[row][col]).toBeNull()
    }
  })

  test('лёгкий ИИ использует случайный выбор', () => {
    const randomSpy = jest
      .spyOn(Math, 'random')
      .mockReturnValue(0)

    try {
      expect(easyDifficulty(createBoard())).toEqual([0, 0])
    } finally {
      randomSpy.mockRestore()
    }
  })

  test('лёгкий ИИ не ходит после ничьей', () => {
    expect(easyDifficulty(drawBoard)).toBeNull()
  })

  test('средний ИИ делает выигрышный ход', () => {
    const board: Board = [
      ['O', 'O', null],
      ['X', 'X', null],
      [null, null, null]
    ]

    expect(mediumDifficulty(board)).toEqual([0, 2])
  })

  test('средний ИИ блокирует победу игрока', () => {
    const board: Board = [
      ['X', 'X', null],
      [null, 'O', null],
      [null, null, null]
    ]

    expect(mediumDifficulty(board)).toEqual([0, 2])
  })

  test('средний ИИ занимает свободный центр', () => {
    const board: Board = [
      ['X', null, null],
      [null, null, null],
      [null, null, null]
    ]

    expect(mediumDifficulty(board)).toEqual([1, 1])
  })

  test('средний ИИ выбирает свободную клетку, если центр занят', () => {
    const board: Board = [
      ['X', 'O', 'X'],
      ['O', 'O', 'X'],
      ['X', null, null]
    ]

    const randomSpy = jest
      .spyOn(Math, 'random')
      .mockReturnValue(0)

    try {
      expect(mediumDifficulty(board)).toEqual([2, 1])
    } finally {
      randomSpy.mockRestore()
    }
  })

  test('средний ИИ не ходит после окончания игры', () => {
    expect(mediumDifficulty(drawBoard)).toBeNull()
  })

  test('сложный ИИ делает выигрышный ход', () => {
    const board: Board = [
      ['O', 'O', null],
      ['X', 'X', null],
      [null, null, null]
    ]

    expect(hardDifficulty(board)).toEqual([0, 2])
  })

  test('сложный ИИ блокирует победу игрока', () => {
    const board: Board = [
      ['X', 'X', null],
      ['O', null, null],
      [null, null, null]
    ]

    expect(hardDifficulty(board)).toEqual([0, 2])
  })

  test('сложный ИИ выбирает свободную клетку', () => {
    const board = makeMove(createBoard(), 0, 0, 'X')
    const move = hardDifficulty(board)

    expect(move).not.toBeNull()

    if (move) {
      const [row, col] = move
      expect(board[row][col]).toBeNull()
    }
  })

  test('сложный ИИ не изменяет исходное поле', () => {
    const board = createBoard()
    const original = board.map(row => [...row])

    hardDifficulty(board)

    expect(board).toEqual(original)
  })

  test('сложный ИИ не ходит после ничьей', () => {
    expect(hardDifficulty(drawBoard)).toBeNull()
  })

  test('сложный ИИ не ходит после победы', () => {
    const board: Board = [
      ['X', 'X', 'X'],
      ['O', 'O', null],
      [null, null, null]
    ]

    expect(hardDifficulty(board)).toBeNull()
  })

  test('getAiMove выбирает правильный алгоритм', () => {
    const board: Board = [
      ['O', 'O', null],
      ['X', 'X', null],
      [null, null, null]
    ]

    expect(getAiMove(board, 'medium')).toEqual([0, 2])
    expect(getAiMove(board, 'hard')).toEqual([0, 2])

    const easyMove = getAiMove(board, 'easy')
    expect(easyMove).not.toBeNull()
  })
})

describe('Hard AI strategy', () => {
  test('сложный ИИ не проигрывает при любом ходе игрока', () => {
    const checkAllGames = (board: Board): void => {
      const winner = checkWinner(board)

      expect(winner).not.toBe('X')

      if (winner !== null || isDraw(board)) {
        return
      }

      for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 3; col++) {
          if (board[row][col] !== null) {
            continue
          }

          const playerBoard = makeMove(board, row, col, 'X')

          expect(checkWinner(playerBoard)).not.toBe('X')

          if (isDraw(playerBoard)) {
            continue
          }

          const aiMove = hardDifficulty(playerBoard)

          expect(aiMove).not.toBeNull()

          if (aiMove) {
            const [aiRow, aiCol] = aiMove
            const nextBoard = makeMove(playerBoard, aiRow, aiCol, 'O')

            checkAllGames(nextBoard)
          }
        }
      }
    }

    checkAllGames(createBoard())
  })
})

