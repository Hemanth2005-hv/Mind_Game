import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { FaTrophy, FaRedoAlt } from 'react-icons/fa'
import { formatTime } from '../../data/cards'

const CONFETTI_COLORS = ['#38bdf8', '#0ea5e9', '#fbbf24', '#ffffff', '#818cf8', '#f472b6']

const rand = (min, max) => min + Math.random() * (max - min)

function buildConfetti() {
  return Array.from({ length: 64 }, (_, i) => ({
    id: i,
    left: rand(0, 100),
    delay: rand(0, 0.9),
    duration: rand(2.2, 4.2),
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    rotate: rand(0, 360),
  }))
}

function buildGold() {
  return Array.from({ length: 16 }, (_, i) => ({
    id: i,
    left: rand(8, 92),
    bottom: rand(5, 30),
    delay: rand(0.2, 1.1),
    duration: rand(2, 3.4),
  }))
}

export default function VictoryModal({
  score,
  time,
  moves,
  matches,
  totalPairs,
  isNewBest,
  onNewGame,
}) {
  const [display, setDisplay] = useState(0)
  const confetti = useMemo(buildConfetti, [])
  const gold = useMemo(buildGold, [])

  useEffect(() => {
    setDisplay(0)
    const target = score
    const duration = 1200
    const start = performance.now()
    let raf
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration)
      setDisplay(Math.round(target * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [score])

  return (
    <motion.div
      className="modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label="You win"
    >
      <div className="confetti-layer" aria-hidden="true">
        {confetti.map((c) => (
          <span
            key={c.id}
            className="confetti"
            style={{
              left: `${c.left}%`,
              background: c.color,
              animationDuration: `${c.duration}s`,
              animationDelay: `${c.delay}s`,
              transform: `rotate(${c.rotate}deg)`,
            }}
          />
        ))}
        {gold.map((g) => (
          <span
            key={g.id}
            className="gold-particle"
            style={{
              left: `${g.left}%`,
              bottom: `${g.bottom}%`,
              animationDuration: `${g.duration}s`,
              animationDelay: `${g.delay}s`,
            }}
          />
        ))}
      </div>

      <motion.div
        className="victory-card"
        initial={{ opacity: 0, scale: 0.8, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.88, y: 24 }}
        transition={{ type: 'spring', stiffness: 240, damping: 20 }}
      >
        <span className="trophy" aria-hidden="true">
          <FaTrophy />
        </span>

        <h2 className="you-win">🎉 YOU WIN! 🎉</h2>
        <p className="win-sub">Amazing memory skills!</p>

        <div className="score-big">{display.toLocaleString()}</div>
        <div className="score-label">Final Score</div>

        {isNewBest && <span className="new-best">⭐ New Best!</span>}

        <div className="victory-stats">
          <div className="vstat">
            <b>{formatTime(time)}</b>
            <span>Time</span>
          </div>
          <div className="vstat">
            <b>{moves}</b>
            <span>Moves</span>
          </div>
          <div className="vstat">
            <b>
              {matches}/{totalPairs}
            </b>
            <span>Matches</span>
          </div>
        </div>

        <button type="button" className="new-game-btn" onClick={onNewGame}>
          <FaRedoAlt className="btn-icon" aria-hidden="true" />
          Play Again
        </button>
      </motion.div>
    </motion.div>
  )
}
