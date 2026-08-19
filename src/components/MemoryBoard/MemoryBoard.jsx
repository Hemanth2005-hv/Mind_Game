import MemoryCard from '../MemoryCard/MemoryCard.jsx'

export default function MemoryBoard({ cards, cols, gameId, onFlip, hintIds, shakeIds }) {
  return (
    <div
      className="board"
      key={gameId}
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      role="grid"
      aria-label="Memory card board"
    >
      {cards.map((card, index) => (
        <MemoryCard
          key={card.id}
          card={card}
          index={index}
          onFlip={onFlip}
          isHint={hintIds.includes(card.id)}
          isWrong={shakeIds.includes(card.id)}
        />
      ))}
    </div>
  )
}
