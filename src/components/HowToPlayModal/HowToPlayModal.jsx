import { motion } from 'framer-motion'
import { FaTimes } from 'react-icons/fa'

const steps = [
  {
    title: 'Flip two cards',
    text: 'Click any card to flip it. Then flip a second card to look for a match.',
  },
  {
    title: 'Match the pair',
    text: 'If both cards show the same icon, they stay face-up and you score a match.',
  },
  {
    title: 'Remember positions',
    text: 'Mismatched cards flip back — memorize their locations for later turns.',
  },
  {
    title: 'Use hints wisely',
    text: 'Short on memory? Use a hint to reveal a matching pair. You get 3 per game.',
  },
  {
    title: 'Beat the clock',
    text: 'Finish with fewer moves and less time to earn a higher score and a new best!',
  },
]

export default function HowToPlayModal({ onClose }) {
  return (
    <motion.div
      className="modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="How to play"
    >
      <motion.div
        className="howto-card"
        initial={{ opacity: 0, scale: 0.85, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        onClick={(e) => e.stopPropagation()}
      >
        <h2>How to Play</h2>
        <p className="howto-sub">Flip. Match. Remember. Master the Game.</p>

        {steps.map((s, i) => (
          <div className="howto-step" key={s.title}>
            <span className="step-num">{i + 1}</span>
            <p>
              <b>{s.title}:</b> {s.text}
            </p>
          </div>
        ))}

        <div style={{ textAlign: 'center', marginTop: 18 }}>
          <button type="button" className="new-game-btn" onClick={onClose}>
            <FaTimes className="btn-icon" aria-hidden="true" />
            Got it
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}
