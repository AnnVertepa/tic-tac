
import { render, screen, fireEvent } from '@testing-library/react'

import { GameBoard } from './GameBoard'

describe('GameBoard', () => {
  const emptyBoard: ('X' | 'O' | null)[][] = [
    [null, null, null],
    [null, null, null],
    [null, null, null]
  ]

  test('отображает девять клеток', () => {
    render(
      <GameBoard
        board={emptyBoard}
        onCellClick={jest.fn()}
      />
    )

    expect(screen.getAllByRole('button')).toHaveLength(9)
  })

  test('отображает крестики и нолики', () => {
    const board: ('X' | 'O' | null)[][] = [
      ['X', null, null],
      [null, 'O', null],
      [null, null, null]
    ]

    render(
      <GameBoard
        board={board}
        onCellClick={jest.fn()}
      />
    )

    expect(screen.getByText('X')).toBeInTheDocument()
    expect(screen.getByText('O')).toBeInTheDocument()
  })

  test('вызывает обработчик при нажатии на пустую клетку', () => {
    const onCellClick = jest.fn()

    render(
      <GameBoard
        board={emptyBoard}
        onCellClick={onCellClick}
      />
    )

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Клетка 1, 1: пусто'
      })
    )

    expect(onCellClick).toHaveBeenCalledWith(0, 0)
    expect(onCellClick).toHaveBeenCalledTimes(1)
  })

  test('не позволяет нажать на занятую клетку', () => {
    const onCellClick = jest.fn()

    const board: ('X' | 'O' | null)[][] = [
      ['X', null, null],
      [null, null, null],
      [null, null, null]
    ]

    render(
      <GameBoard
        board={board}
        onCellClick={onCellClick}
      />
    )

    const button = screen.getByRole('button', {
      name: 'Клетка 1, 1: X'
    })

    expect(button).toBeDisabled()

    fireEvent.click(button)

    expect(onCellClick).not.toHaveBeenCalled()
  })

  test('блокирует поле после завершения игры', () => {
    const onCellClick = jest.fn()

    render(
      <GameBoard
        board={emptyBoard}
        onCellClick={onCellClick}
        disabled
      />
    )

    const buttons = screen.getAllByRole('button')

    buttons.forEach(button => {
      expect(button).toBeDisabled()
    })

    fireEvent.click(buttons[0])

    expect(onCellClick).not.toHaveBeenCalled()
  })

  test('подсвечивает выигрышную комбинацию', () => {
    const board: ('X' | 'O' | null)[][] = [
      ['X', 'X', 'X'],
      ['O', null, null],
      [null, null, 'O']
    ]

    render(
      <GameBoard
        board={board}
        onCellClick={jest.fn()}
        winningLine={[
          [0, 0],
          [0, 1],
          [0, 2]
        ]}
      />
    )

    const winningCell = screen.getByRole('button', {
      name: 'Клетка 1, 1: X'
    })

    const otherCell = screen.getByRole('button', {
      name: 'Клетка 2, 1: O'
    })

    expect(winningCell).toHaveStyle({
      backgroundColor: '#a5d6a7'
    })

    expect(otherCell).toHaveStyle({
      backgroundColor: '#fff'
    })
  })
})
