import { useState } from 'react'
import { motion, useSpring } from 'framer-motion'
import { FaBrain } from 'react-icons/fa'

const SPARK_COUNT = 8

function buildSparks() {
  return Array.from({ length: SPARK_COUNT }, (_, i) => {
    const angle = (i / SPARK_COUNT) * Math.PI * 2 + Math.random() * 0.4
    const dist = 38 + Math.random() * 34
    return {
      id: i,
      dx: `${Math.cos(angle) * dist}px`,
      dy: `${Math.sin(angle) * dist}px`,
      delay: `${i * 0.025}s`,
    }
  })
}

export default function MemoryCard({ card, index, onFlip, isHint, isWrong }) {
  const [hover, setHover] = useState(false)
  const [sparks] = useState(buildSparks)

  const rx = useSpring(0, { stiffness: 190, damping: 14 })
  const ry = useSpring(0, { stiffness: 190, damping: 14 })
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const flipped = card.flipped
  const matched = card.matched
  const showFace = flipped || isHint

  const handleMove = (e) => {
    if (reduced || matched) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    ry.set(x * 14)
    rx.set(-y * 12)
  }

  const handleLeave = () => {
    rx.set(0)
    ry.set(0)
    setHover(false)
  }

  const className = [
    'card',
    matched && 'is-matched',
    isWrong && 'is-wrong',
    isHint && 'is-hint',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <motion.button
      type="button"
      className={className}
      onClick={() => onFlip(card.id)}
      onMouseMove={handleMove}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={handleLeave}
      initial={{ opacity: 0, y: 46, scale: 0.55, rotateY: -50 }}
      animate={{ opacity: 1, y: 0, scale: 1, rotateY: 0 }}
      transition={{ type: 'spring', stiffness: 240, damping: 19, delay: index * 0.035 }}
      style={{ '--shine-delay': `${(index % 8) * 0.4}s` }}
      aria-label={
        showFace ? `Card ${card.id + 1}, ${card.emoji}` : `Card ${card.id + 1}, face down`
      }
      aria-pressed={flipped}
    >
      {/* Tilt + hover lift + tap. MotionValues go through `style` (not `animate`
          targets) — passing them as animate targets triggers a Framer bug that
          crashes the animation frame loop. */}
      <motion.div
        className="card-tilt"
        animate={{
          scale: hover && !matched ? 1.05 : 1,
          y: hover && !matched ? -6 : 0,
        }}
        whileTap={matched ? undefined : { scale: 0.94 }}
        transition={{ type: 'spring', stiffness: 220, damping: 16 }}
        style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      >
        <motion.div
          className="card-inner"
          animate={{ rotateY: showFace ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 21 }}
        >
          <div className="card-thickness" aria-hidden="true" />
          <div className="card-face card-back" aria-hidden="true">
            <span className="back-icon">
              <FaBrain />
            </span>
          </div>
          <div className="card-face card-front" aria-hidden="true">
            <span className="front-emoji">{card.emoji}</span>
          </div>
        </motion.div>
      </motion.div>

      {matched && (
        <div className="card-sparks" aria-hidden="true">
          {sparks.map((s) => (
            <span
              key={s.id}
              className="spark"
              style={{ '--dx': s.dx, '--dy': s.dy, '--spark-delay': s.delay }}
            >
              ✦
            </span>
          ))}
        </div>
      )}
    </motion.button>
  )
}
