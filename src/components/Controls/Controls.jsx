import {
  FaQuestion,
  FaMoon,
  FaSun,
  FaMusic,
  FaVolumeUp,
  FaVolumeMute,
} from 'react-icons/fa'

export default function Controls({
  theme,
  musicOn,
  soundOn,
  onTheme,
  onMusic,
  onSound,
  onHowToPlay,
}) {
  return (
    <div className="controls" role="group" aria-label="Game controls">
      <button
        type="button"
        className="icon-btn"
        onClick={onHowToPlay}
        aria-label="How to play"
        title="How to play"
      >
        <FaQuestion />
      </button>
      <button
        type="button"
        className={`icon-btn ${theme === 'light' ? 'active' : ''}`}
        onClick={onTheme}
        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
        title="Theme"
      >
        {theme === 'dark' ? <FaSun /> : <FaMoon />}
      </button>
      <button
        type="button"
        className={`icon-btn ${musicOn ? 'active' : ''}`}
        onClick={onMusic}
        aria-label={musicOn ? 'Turn music off' : 'Turn music on'}
        aria-pressed={musicOn}
        title="Music"
      >
        <FaMusic />
      </button>
      <button
        type="button"
        className={`icon-btn ${soundOn ? '' : 'active'}`}
        onClick={onSound}
        aria-label={soundOn ? 'Mute sound effects' : 'Unmute sound effects'}
        aria-pressed={soundOn}
        title="Sound"
      >
        {soundOn ? <FaVolumeUp /> : <FaVolumeMute />}
      </button>
    </div>
  )
}
