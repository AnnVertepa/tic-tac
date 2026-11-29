
import { render, screen, fireEvent } from '@testing-library/react'

import { GameControls } from './GameControls'

describe('GameControls', () => {
  const defaultProps = {
    difficulty: 'easy' as const,
    onDifficultyChange: jest.fn(),
    onNewGame: jest.fn(),
    onSurrender: jest.fn(),
    canSurrender: true
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  test('отображает выбор сложности', () => {
    render(<GameControls {...defaultProps} />)

    expect(
      screen.getByLabelText('Сложность ИИ:')
    ).toBeInTheDocument()

    expect(
      screen.getByRole('option', { name: 'Лёгкая' })
    ).toBeInTheDocument()

    expect(
      screen.getByRole('option', { name: 'Средняя' })
    ).toBeInTheDocument()

    expect(
      screen.getByRole('option', { name: 'Сложная' })
    ).toBeInTheDocument()
  })

  test('вызывает обработчик при смене сложности', () => {
    const onDifficultyChange = jest.fn()

    render(
      <GameControls
        {...defaultProps}
        onDifficultyChange={onDifficultyChange}
      />
    )

    fireEvent.change(
      screen.getByLabelText('Сложность ИИ:'),
      { target: { value: 'hard' } }
    )

    expect(onDifficultyChange).toHaveBeenCalledWith('hard')
  })

  test('вызывает обработчик новой игры', () => {
    const onNewGame = jest.fn()

    render(
      <GameControls
        {...defaultProps}
        onNewGame={onNewGame}
      />
    )

    fireEvent.click(
      screen.getByRole('button', { name: 'Новая игра' })
    )

    expect(onNewGame).toHaveBeenCalledTimes(1)
  })

  test('позволяет сдаться во время игры', () => {
    const onSurrender = jest.fn()

    render(
      <GameControls
        {...defaultProps}
        onSurrender={onSurrender}
      />
    )

    const button = screen.getByRole('button', {
      name: 'Сдаться'
    })

    expect(button).toBeEnabled()

    fireEvent.click(button)

    expect(onSurrender).toHaveBeenCalledTimes(1)
  })

  test('запрещает сдаться после завершения игры', () => {
    const onSurrender = jest.fn()

    render(
      <GameControls
        {...defaultProps}
        canSurrender={false}
        onSurrender={onSurrender}
      />
    )

    const button = screen.getByRole('button', {
      name: 'Сдаться'
    })

    expect(button).toBeDisabled()

    fireEvent.click(button)

    expect(onSurrender).not.toHaveBeenCalled()
  })

  test('отображает выбранную сложность', () => {
    render(
      <GameControls
        {...defaultProps}
        difficulty="medium"
      />
    )

    expect(
      screen.getByRole('combobox')
    ).toHaveValue('medium')
  })
})
