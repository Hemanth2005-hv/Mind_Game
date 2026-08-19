import { FaClock, FaHandPointer, FaLayerGroup, FaTrophy } from 'react-icons/fa'
import { formatTime } from '../../data/cards'

export default function GameStats({ time, moves, matches, totalPairs, bestTime, isPlaying }) {
  const stats = [
    {
      icon: <FaClock />,
      label: 'Time',
      value: formatTime(time),
      pulse: isPlaying,
    },
    { icon: <FaHandPointer />, label: 'Moves', value: moves },
    {
      icon: <FaLayerGroup />,
      label: 'Matches',
      value: `${matches} / ${totalPairs}`,
    },
    {
      icon: <FaTrophy />,
      label: 'Best Score',
      value: bestTime === null ? '—' : formatTime(bestTime),
    },
  ]

  return (
    <div className="stats" aria-label="Game statistics">
      {stats.map((s) => (
        <div className="stat-card" key={s.label}>
          <div className={`stat-icon${s.pulse ? ' pulsing' : ''}`} aria-hidden="true">
            {s.icon}
          </div>
          <div className="stat-label">{s.label}</div>
          <div className="stat-value">{s.value}</div>
        </div>
      ))}
    </div>
  )
}
