# 🧠 Memory Card Game

> **Flip. Match. Remember. Master the Game.**

A beautifully crafted, animated memory card matching game built with React, Framer Motion, and pure CSS — no image assets required. Features three difficulty levels, generative sound effects and music, a hint system, scoring, and a fully immersive parallax background.

![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite&logoColor=white)

---

## 📑 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [How to Play](#how-to-play)
- [Game Mechanics](#game-mechanics)
- [Features in Detail](#features-in-detail)
- [Configuration](#configuration)
- [Browser Support](#browser-support)
- [Contributing](#contributing)
- [License](#license)

---

## ✨ Features

- 🎮 **Three Difficulty Levels** — Easy (4×4), Medium (6×4), Hard (6×6)
- 🎨 **Dark & Light Themes** — Switch instantly with persisted preference
- 🔊 **Synthesized Sound Effects** — Flip, match, wrong, hint, win — all generated via Web Audio API (no audio files)
- 🎵 **Generative Background Music** — Calm looping chord progression (Am → F → C → G) with arpeggios
- 💡 **Hint System** — 3 hints per game that briefly reveal a matching pair
- 🏆 **Scoring & Best Records** — Tracks best time and best score per level in localStorage
- ✨ **Rich Animations** — Card flips, tilt on hover, sparkle particles on match, confetti on victory, parallax background
- 📱 **Fully Responsive** — Adapts from mobile to desktop with fluid card sizing
- ♿ **Accessible** — ARIA labels, focus-visible outlines, keyboard navigable
- 🖼️ **Zero Image Assets** — Cards use emoji icons; all graphics are pure CSS

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | React 18.3 |
| **Build Tool** | Vite 5.4 |
| **Animations** | Framer Motion 11.11 |
| **Icons** | React Icons (FontAwesome) |
| **Styling** | Pure CSS (custom properties, glass morphism) |
| **Audio** | Web Audio API (all synthesized) |
| **State** | React hooks + localStorage for persistence |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.0
- **npm** ≥ 9.0 (or yarn / pnpm)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/memory-card-game.git
cd memory-card-game

# Install dependencies
npm install
```

### Development

```bash
# Start the dev server
npm run dev
```

The app will be available at **http://localhost:5173** with hot module replacement enabled.

### Production Build

```bash
# Build for production
npm run build

# Preview the production build locally
npm run preview
```
---

## 📂 Project Structure

```
memory-card-game/
├── index.html                          # Entry HTML with Google Fonts (Outfit)
├── package.json                        # Dependencies and scripts
├── vite.config.js                      # Vite configuration
├── public/                             # Static assets (empty)
└── src/
    ├── main.jsx                        # React entry point
    ├── App.jsx                         # Root component
    ├── pages/
    │   └── Game/
    │       └── Game.jsx                # Main game page
    ├── components/
    │   ├── Background/
    │   │   └── Background.jsx          # Parallax background with particles
    │   ├── Header/
    │   │   └── Header.jsx              # App header with branding
    │   ├── Controls/
    │   │   └── Controls.jsx            # Theme, music, sound, help toggles
    │   ├── GameStats/
    │   │   └── GameStats.jsx           # Stats dashboard
    │   ├── MemoryBoard/
    │   │   └── MemoryBoard.jsx         # CSS Grid board
    │   ├── MemoryCard/
    │   │   └── MemoryCard.jsx          # Card with 3D flip & sparkle FX
    │   ├── LevelPanel/
    │   │   └── LevelPanel.jsx          # Difficulty selector & progress
    │   ├── HintButton/
    │   │   └── HintButton.jsx          # Hint FAB with count
    │   ├── VictoryModal/
    │   │   └── VictoryModal.jsx        # Win screen with confetti
    │   └── HowToPlayModal/
    │       └── HowToPlayModal.jsx      # Tutorial/rules modal
    ├── hooks/
    │   ├── useMemoryGame.js            # Core game logic
    │   └── useSound.js                 # Web Audio engine
    ├── data/
    │   └── cards.js                    # Emojis, levels, deck builder
    └── styles/
        ├── variables.css               # CSS custom properties & themes
        ├── global.css                  # Base styles & layout
        └── animations.css              # @keyframes & motion utilities
```

---

## 🎯 How to Play

1. **Flip two cards** — Click any card to reveal its emoji. Then click a second card.
2. **Match the pair** — If both cards show the same emoji, they stay face-up and a match is scored.
3. **Remember positions** — Mismatched cards flip back after ~1 second. Memorize their locations!
4. **Match all pairs** — The game ends when all pairs are matched. Your score is calculated.
5. **Use hints wisely** — Stuck? Use a hint to briefly reveal a random unmatched pair. You get **3 hints per game**.
6. **Beat your best** — Finish faster and with fewer moves to earn a higher score.

---

## ⚙️ Game Mechanics

### Difficulty Levels

| Level | Grid | Pairs | Total Cards |
|-------|------|-------|-------------|
| 🟢 **Easy** | 4 × 4 | 8 | 16 |
| 🟡 **Medium** | 6 × 4 | 12 | 24 |
| 🔴 **Hard** | 6 × 6 | 18 | 36 |

The game uses a pool of **22 unique emoji icons**. At each level, the specified number of emojis are randomly selected and duplicated to form the deck.

### Scoring System

The final score is calculated at the end of each game:

```
Score = max(100, 1000 + (matches * 25) - movePenalty - timePenalty - hintPenalty)
```

| Penalty Factor | Formula |
|----------------|---------|
| **Move penalty** | max(0, moves - matches) * 4 |
| **Time penalty** | floor(time * 1.5) |
| **Hint penalty** | (3 - hintsRemaining) * 100 |

**Tips for a high score:**
- Match quickly — every second costs 1.5 points
- Minimize wrong guesses — each wasted move costs 4 points
- Save your hints — each hint used costs 100 points

### Hints

- You start with **3 hints** per game
- Clicking the hint button briefly reveals a random unmatched pair for **1.7 seconds**
- Cards flash with a golden border during the hint
- Using a hint locks the board temporarily to prevent interference
---

## 🎨 Features in Detail

### Dark & Light Themes

The game ships with two themes:

- **Dark** (default) — Deep navy background with electric blue accents and glass morphism
- **Light** — Soft blue-white palette with adjusted gradients and shadows

Toggle via the sun/moon button in the header. Your preference is saved to localStorage and restored on reload.

### Sound Effects & Music

All audio is **synthesized in real-time** using the Web Audio API — no audio files needed:

| Sound | Description |
|-------|-------------|
| **Flip** | Quick triangle wave sweep (400→540 Hz) |
| **Match** | Two ascending sine tones (660 Hz, 880 Hz) |
| **Wrong** | Descending sine drop (230→155 Hz) |
| **Click** | Short triangle blip (620 Hz) |
| **Hint** | Two bright tones (880 Hz, 1318 Hz) |
| **Win** | Four-note ascending arpeggio (C5→E5→G5→C6) |

**Background music** (opt-in via the music button) plays a generative loop of gentle arpeggiated chords: Am7 → Fmaj7 → C → G. It uses sine and triangle oscillators with a master gain fade-in/fade-out for smooth transitions.

### Animations

The game is packed with CSS and Framer Motion animations:

- **Card entrance** — Staggered spring animation on game start
- **3D flip** — Spring-based rotateY transition on card faces
- **Hover tilt** — Cards follow mouse position with rotateX/rotateY via Framer Motion spring physics
- **Match sparkle** — 8 golden particles burst outward on matched pairs
- **Wrong shake** — Keyframe shake animation on incorrect guesses
- **Hint pulse** — Pulsing golden border on hinted cards
- **Victory confetti** — 64 falling confetti particles + 16 gold particles on win
- **Score counter** — Smooth eased counting animation from 0 to final score
- **Parallax background** — 5 layers (grid, blobs, shapes, particles, rays) shift on mouse movement
- **Floating elements** — Subtle up/down bob on stat cards, level panel, and hint button

### Responsive Design

The layout adapts fluidly to all screen sizes:

- **Desktop (>1024px)** — Two-column grid with side panel
- **Tablet (768–1024px)** — Stacked layout, adjusted card sizes
- **Mobile (<768px)** — Single column, full-width board, compact controls

Card sizing uses clamp() and CSS Grid minmax() for smooth scaling. The card gap and max-width are controlled via CSS custom properties.

### Accessibility

- **ARIA labels** on all interactive elements (cards, buttons, modals)
- **role="grid"** on the board with card aria-label showing face-up emoji or "face down"
- **Focus-visible** outlines on all buttons and cards
- **Keyboard navigation** — Tab through cards and controls; Enter/Space to flip
- **prefers-reduced-motion** — Disables tilt tracking and parallax background movement
- **Escape key** closes modals
---

## ⚙️ Configuration

### Vite Config (vite.config.js)

```js
server: {
  host: true,    // Accessible on local network
  port: 5173,    // Default Vite port
}
```

### Customization

| What | Where | How |
|------|-------|-----|
| Card emojis | src/data/cards.js | Edit the CARD_EMOJIS array |
| Difficulty levels | src/data/cards.js | Modify LEVELS object (cols, rows, pairs) |
| Hints per game | src/hooks/useMemoryGame.js | Change HINT_COUNT constant |
| Hint reveal duration | src/hooks/useMemoryGame.js | Change HINT_DELAY constant |
| Wrong-match delay | src/hooks/useMemoryGame.js | Change WRONG_DELAY constant |
| Color palette | src/styles/variables.css | Edit CSS custom properties |
| Music chords | src/hooks/useSound.js | Modify CHORDS array with frequencies |

---

## 🌐 Browser Support

| Browser | Supported |
|---------|-----------|
| Chrome | Yes |
| Firefox | Yes |
| Safari | Yes |
| Edge | Yes |
| Mobile Chrome | Yes |
| Mobile Safari | Yes |

Requires support for:
- CSS Custom Properties
- CSS Grid
- backdrop-filter
- Web Audio API
- ES2020+

---

## 🤝 Contributing

Contributions are welcome! Here is how to get started:

1. **Fork** the repository
2. **Create** a feature branch: git checkout -b feature/amazing-feature
3. **Commit** your changes: git commit -m "Add amazing feature"
4. **Push** to the branch: git push origin feature/amazing-feature
5. **Open** a Pull Request

### Development Guidelines

- Follow existing code style and component patterns
- Keep components small and focused
- Use CSS custom properties for theming
- Test on both dark and light themes
- Ensure keyboard navigation works
- Verify animations respect prefers-reduced-motion

---

## 📄 License

This project is open source and available under the MIT License.

---

## 🙏 Acknowledgments

- **React** — UI framework
- **Vite** — Fast build tool
- **Framer Motion** — Physics-based animations
- **React Icons** — Beautiful icon set
- **Google Fonts** — Outfit typeface
- **Web Audio API** — Zero-dependency synthesized audio

---

<p align="center">
  <i>Built with React + Framer Motion</i><br>
  <i>Flip. Match. Remember. Master the Game.</i>
</p>