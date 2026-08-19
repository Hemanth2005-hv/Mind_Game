export const CARD_EMOJIS = [
  '🚀',
  '⭐',
  '❤️',
  '💎',
  '🏀',
  '🌙',
  '🍕',
  '🎮',
  '🍩',
  '🌈',
  '⚡',
  '🍉',
  '🦊',
  '🐼',
  '🎧',
  '🎯',
  '🔥',
  '🍒',
  '🌸',
  '🦋',
  '👾',
  '🍄',
]

export const LEVELS = {
  easy: { label: 'Easy', cols: 4, rows: 4, pairs: 8 },
  medium: { label: 'Medium', cols: 6, rows: 4, pairs: 12 },
  hard: { label: 'Hard', cols: 6, rows: 6, pairs: 18 },
}

export const LEVEL_ORDER = ['easy', 'medium', 'hard']

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function buildDeck(levelKey) {
  const { pairs } = LEVELS[levelKey]
  const emojis = shuffle(CARD_EMOJIS).slice(0, pairs)
  const deck = []
  emojis.forEach((emoji, i) => {
    deck.push({ id: i * 2, emoji, flipped: false, matched: false })
    deck.push({ id: i * 2 + 1, emoji, flipped: false, matched: false })
  })
  return shuffle(deck)
}

export function formatTime(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds))
  const mm = String(Math.floor(s / 60)).padStart(2, '0')
  const ss = String(s % 60).padStart(2, '0')
  return `${mm}:${ss}`
}
