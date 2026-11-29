
type Difficulty = 'easy' | 'medium' | 'hard'

interface GameControlsProps {
  difficulty: Difficulty
  onDifficultyChange: (difficulty: Difficulty) => void
  onNewGame: () => void
  onSurrender: () => void
  canSurrender: boolean
}

export const GameControls = ({
  difficulty,
  onDifficultyChange,
  onNewGame,
  onSurrender,
  canSurrender
}: GameControlsProps) => {
  return (
    <div style={{ marginTop: '20px' }}>
      <label htmlFor="difficulty">Сложность ИИ: </label>

      <select
        id="difficulty"
        value={difficulty}
        onChange={event =>
          onDifficultyChange(event.target.value as Difficulty)
        }
        style={{
          padding: '8px',
          marginRight: '12px'
        }}
      >
        <option value="easy">Лёгкая</option>
        <option value="medium">Средняя</option>
        <option value="hard">Сложная</option>
      </select>

      <div
        style={{
          display: 'flex',
          gap: '10px',
          marginTop: '15px'
        }}
      >
        <button type="button" onClick={onNewGame}>
          Новая игра
        </button>

        <button
          type="button"
          onClick={onSurrender}
          disabled={!canSurrender}
        >
          Сдаться
        </button>
      </div>
    </div>
  )
}
