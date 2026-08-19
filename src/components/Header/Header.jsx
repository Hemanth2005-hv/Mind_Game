import { FaBrain } from 'react-icons/fa'
import Controls from '../Controls/Controls.jsx'

export default function Header({
  theme,
  musicOn,
  soundOn,
  onTheme,
  onMusic,
  onSound,
  onHowToPlay,
}) {
  return (
    <header className="app-header">
      <div className="brand">
        <div className="logo" aria-hidden="true">
          <FaBrain />
        </div>
        <div>
          <h1>
            Memory <span className="grad">Card</span> Game
          </h1>
          <p className="tagline">“Flip. Match. Remember. Master the Game.”</p>
        </div>
      </div>

      <Controls
        theme={theme}
        musicOn={musicOn}
        soundOn={soundOn}
        onTheme={onTheme}
        onMusic={onMusic}
        onSound={onSound}
        onHowToPlay={onHowToPlay}
      />
    </header>
  )
}
