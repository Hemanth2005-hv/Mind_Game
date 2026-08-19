import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { FaRedoAlt } from 'react-icons/fa'
import Background from '../../components/Background/Background.jsx'
import Header from '../../components/Header/Header.jsx'
import GameStats from '../../components/GameStats/GameStats.jsx'
import MemoryBoard from '../../components/MemoryBoard/MemoryBoard.jsx'
import LevelPanel from '../../components/LevelPanel/LevelPanel.jsx'
import HintButton from '../../components/HintButton/HintButton.jsx'
import VictoryModal from '../../components/VictoryModal/VictoryModal.jsx'
import HowToPlayModal from '../../components/HowToPlayModal/HowToPlayModal.jsx'
import { useMemoryGame } from '../../hooks/useMemoryGame.js'
import { useSound } from '../../hooks/useSound.js'

export default function Game() {
  const sfx = useSound()
  const game = useMemoryGame(sfx)

  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('mcg-theme') || 'dark'
    } catch {
      return 'dark'
    }
  })
  const [howToOpen, setHowToOpen] = useState(false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('mcg-theme', theme)
    } catch {
      /* ignore */
    }
  }, [theme])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setHowToOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const isPlaying = game.status === 'playing'
  const isNewBest =
    game.score !== null && game.score >= game.best.bestScore && game.best.bestScore > 0

  const handleNewGame = () => {
    sfx.play('click')
    game.startNewGame()
  }

  const handleLevelChange = (lvl) => {
    if (lvl === game.level) return
    sfx.play('click')
    game.startNewGame(lvl)
  }

  const handleRipple = (e) => {
    const btn = e.currentTarget
    const rect = btn.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height)
    const span = document.createElement('span')
    span.className = 'ripple'
    span.style.width = `${size}px`
    span.style.height = `${size}px`
    span.style.left = `${e.clientX - rect.left - size / 2}px`
    span.style.top = `${e.clientY - rect.top - size / 2}px`
    btn.appendChild(span)
    setTimeout(() => span.remove(), 700)
  }

  return (
    <div className="app">
      <Background />

      <div className="app-inner">
        <Header
          theme={theme}
          musicOn={sfx.musicOn}
          soundOn={sfx.soundOn}
          onTheme={() => {
            sfx.play('click')
            setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
          }}
          onMusic={sfx.toggleMusic}
          onSound={sfx.toggleSound}
          onHowToPlay={() => {
            sfx.play('click')
            setHowToOpen(true)
          }}
        />

        <div className="content-grid">
          <section className="board-col">
            <GameStats
              time={game.time}
              moves={game.moves}
              matches={game.matches}
              totalPairs={game.totalPairs}
              bestTime={game.best.bestTime}
              isPlaying={isPlaying}
            />

            <div className="action-row">
              <button
                type="button"
                className="new-game-btn"
                onClick={(e) => {
                  handleRipple(e)
                  handleNewGame()
                }}
              >
                <FaRedoAlt className="btn-icon" aria-hidden="true" />
                New Game
              </button>
            </div>

            <div className="board-wrap">
              <div className="hint-fab">
                <HintButton hints={game.hints} onUseHint={game.useHint} />
              </div>

              <MemoryBoard
                cards={game.cards}
                cols={game.levelConfig.cols}
                gameId={game.gameId}
                onFlip={game.flipCard}
                hintIds={game.hintIds}
                shakeIds={game.shakeIds}
              />
            </div>
          </section>

          <LevelPanel
            level={game.level}
            matches={game.matches}
            totalPairs={game.totalPairs}
            onChangeLevel={handleLevelChange}
          />
        </div>

        <footer className="app-footer">
          Flip. Match. Remember. Master the Game. — built with React + Framer Motion
        </footer>
      </div>

      <AnimatePresence>
        {game.status === 'won' && (
          <VictoryModal
            score={game.score}
            time={game.time}
            moves={game.moves}
            matches={game.matches}
            totalPairs={game.totalPairs}
            isNewBest={isNewBest}
            onNewGame={() => {
              sfx.play('click')
              game.startNewGame()
            }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {howToOpen && (
          <HowToPlayModal
            onClose={() => {
              sfx.play('click')
              setHowToOpen(false)
            }}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
