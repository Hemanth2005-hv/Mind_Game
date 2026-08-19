import { FaLightbulb } from 'react-icons/fa'

export default function HintButton({ hints, onUseHint }) {
  const exhausted = hints <= 0
  return (
    <button
      type="button"
      className="hint-btn"
      onClick={onUseHint}
      disabled={exhausted}
      aria-label={exhausted ? 'No hints remaining' : `Use a hint (${hints} left)`}
      title={exhausted ? 'No hints remaining' : `Use a hint (${hints} left)`}
    >
      <FaLightbulb aria-hidden="true" />
      <span>{exhausted ? 'No hints' : `Hint ${hints}`}</span>
    </button>
  )
}
