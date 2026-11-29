
type Cell = 'X' | 'O' | null
type Position = [number, number]

interface GameBoardProps {
  board: Cell[][]
  onCellClick: (row: number, col: number) => void
  disabled?: boolean
  winningLine?: [Position, Position, Position] | null
}

export const GameBoard = ({
  board,
  onCellClick,
  disabled = false,
  winningLine = null
}: GameBoardProps) => {
  const isWinningCell = (row: number, col: number): boolean => {
    return winningLine?.some(
      ([r, c]) => r === row && c === col
    ) ?? false
  }

  return (
    <div
      role="grid"
      aria-label="Игровое поле"
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 80px)',
        gap: '6px',
        margin: '20px 0'
      }}
    >
      {board.map((line, row) =>
        line.map((cell, col) => (
          <button
            key={`${row}-${col}`}
            type="button"
            onClick={() => onCellClick(row, col)}
            disabled={disabled || cell !== null}
            aria-label={`Клетка ${row + 1}, ${col + 1}: ${cell ?? 'пусто'}`}
            style={{
              width: '80px',
              height: '80px',
              fontSize: '36px',
              fontWeight: 'bold',
              border: '2px solid #555',
              borderRadius: '8px',
              cursor: disabled || cell !== null ? 'default' : 'pointer',
              backgroundColor: isWinningCell(row, col)
                ? '#a5d6a7'
                : '#fff',
              color: cell === 'X' ? '#2563eb' : '#dc2626'
            }}
          >
            {cell}
          </button>
        ))
      )}
    </div>
  )
}
