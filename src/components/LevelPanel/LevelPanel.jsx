import { FaGamepad } from 'react-icons/fa'
import { LEVELS, LEVEL_ORDER } from '../../data/cards'

export default function LevelPanel({ level, matches, totalPairs, onChangeLevel }) {
  const pct = totalPairs === 0 ? 0 : Math.round((matches / totalPairs) * 100)

  return (
    <aside className="side-panel" aria-label="Level and progress">
      <div className="level-panel">
        <div className="level-title">Level</div>

        <div className="level-control" role="group" aria-label="Difficulty level">
          {LEVEL_ORDER.map((key) => {
            const cfg = LEVELS[key]
            const active = level === key
            return (
              <button
                type="button"
                key={key}
                className={`level-btn${active ? ' active' : ''}`}
                onClick={() => onChangeLevel(key)}
                aria-pressed={active}
              >
                <span>{cfg.label}</span>
                <span className="lvl-size">
                  {cfg.cols} × {cfg.rows}
                </span>
              </button>
            )
          })}
        </div>

        <div className="gamepad-wrap" aria-hidden="true">
          <FaGamepad className="gamepad" />
        </div>

        <div className="motivate">
          <b>Great Job! 🎉</b>
          <p>Keep going and beat your best score!</p>
        </div>

        <div className="progress-wrap">
          <div className="progress-label">
            <span>Progress</span>
            <span>{pct}%</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>
    </aside>
  )
}
