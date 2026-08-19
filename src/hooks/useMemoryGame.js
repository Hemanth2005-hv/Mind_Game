import { useCallback, useEffect, useRef, useState } from 'react'
import { buildDeck, LEVELS } from '../data/cards'

const HINT_COUNT = 3
const WRONG_DELAY = 950
const HINT_DELAY = 1700

function loadBest(level) {
  try {
    const t = Number(localStorage.getItem(`mcg-best-time-${level}`)) || null
    const s = Number(localStorage.getItem(`mcg-best-score-${level}`)) || 0
    return { bestTime: t, bestScore: s }
  } catch {
    return { bestTime: null, bestScore: 0 }
  }
}

export function useMemoryGame(sfx) {
  const [level, setLevel] = useState('easy')
  const [cards, setCards] = useState(() => buildDeck('easy'))
  const [firstId, setFirstId] = useState(null)
  const [moves, setMoves] = useState(0)
  const [matches, setMatches] = useState(0)
  const [time, setTime] = useState(0)
  const [status, setStatus] = useState('idle')
  const [hints, setHints] = useState(HINT_COUNT)
  const [hintIds, setHintIds] = useState([])
  const [shakeIds, setShakeIds] = useState([])
  const [lock, setLock] = useState(false)
  const [score, setScore] = useState(null)
  const [best, setBest] = useState(() => loadBest('easy'))
  const [gameId, setGameId] = useState(0)

  const timers = useRef([])
  const totalPairs = LEVELS[level].pairs

  const clearTimers = useCallback(() => {
    timers.current.forEach((t) => clearTimeout(t))
    timers.current = []
  }, [])

  useEffect(() => () => clearTimers(), [clearTimers])

  /* Timer */
  useEffect(() => {
    if (status !== 'playing') return undefined
    const id = setInterval(() => setTime((t) => t + 1), 1000)
    return () => clearInterval(id)
  }, [status])

  /* Win detection + scoring */
  useEffect(() => {
    if (status !== 'playing' || matches !== totalPairs || totalPairs === 0) return

    const movePenalty = Math.max(0, moves - matches) * 4
    const timePenalty = Math.floor(time * 1.5)
    const hintPenalty = (HINT_COUNT - hints) * 100
    const computed = Math.max(
      100,
      Math.round(1000 + matches * 25 - movePenalty - timePenalty - hintPenalty)
    )

    setScore(computed)
    const prev = loadBest(level)
    const bestTime = prev.bestTime === null || time < prev.bestTime ? time : prev.bestTime
    const bestScore = computed > prev.bestScore ? computed : prev.bestScore
    try {
      localStorage.setItem(`mcg-best-time-${level}`, String(bestTime))
      localStorage.setItem(`mcg-best-score-${level}`, String(bestScore))
    } catch {
      /* ignore storage errors */
    }
    setBest({ bestTime, bestScore })
    setStatus('won')
    sfx.play('win')
  }, [matches, totalPairs, status, moves, time, hints, level, sfx])

  /* New game / level change */
  const startNewGame = useCallback(
    (lvl = level) => {
      clearTimers()
      setLevel(lvl)
      setCards(buildDeck(lvl))
      setFirstId(null)
      setMoves(0)
      setMatches(0)
      setTime(0)
      setStatus('idle')
      setHints(HINT_COUNT)
      setHintIds([])
      setShakeIds([])
      setLock(false)
      setScore(null)
      setBest(loadBest(lvl))
      setGameId((g) => g + 1)
    },
    [level, clearTimers]
  )

  /* Flip logic */
  const flipCard = useCallback(
    (id) => {
      if (lock || status === 'won') return
      const card = cards.find((c) => c.id === id)
      if (!card || card.matched || card.flipped) return

      if (firstId === null) {
        if (status === 'idle') setStatus('playing')
        sfx.play('flip')
        setCards((prev) => prev.map((c) => (c.id === id ? { ...c, flipped: true } : c)))
        setFirstId(id)
        return
      }

      if (firstId === id) return
      const first = cards.find((c) => c.id === firstId)
      sfx.play('flip')
      setCards((prev) => prev.map((c) => (c.id === id ? { ...c, flipped: true } : c)))
      setMoves((m) => m + 1)
      setFirstId(null)

      if (first.emoji === card.emoji) {
        const nextMatches = matches + 1
        setCards((prev) =>
          prev.map((c) =>
            c.id === id || c.id === firstId ? { ...c, flipped: true, matched: true } : c
          )
        )
        setMatches(nextMatches)
        sfx.play('match')
      } else {
        sfx.play('wrong')
        setShakeIds([firstId, id])
        setLock(true)
        timers.current.push(
          setTimeout(() => {
            setCards((prev) =>
              prev.map((c) =>
                c.id === firstId || c.id === id ? { ...c, flipped: false } : c
              )
            )
            setShakeIds([])
            setLock(false)
          }, WRONG_DELAY)
        )
      }
    },
    [cards, firstId, lock, status, matches, sfx]
  )

  /* Hint: briefly reveal a random unmatched pair */
  const useHint = useCallback(() => {
    if (hints <= 0 || lock || status === 'won') return
    const groups = {}
    cards.forEach((c) => {
      if (!c.matched && !c.flipped) {
        groups[c.emoji] = groups[c.emoji] || []
        groups[c.emoji].push(c.id)
      }
    })
    const pairs = Object.values(groups).filter((ids) => ids.length >= 2)
    if (pairs.length === 0) return

    const ids = pairs[Math.floor(Math.random() * pairs.length)].slice(0, 2)
    setHintIds(ids)
    setHints((h) => h - 1)
    setLock(true)
    sfx.play('hint')
    timers.current.push(
      setTimeout(() => {
        setHintIds([])
        setLock(false)
      }, HINT_DELAY)
    )
  }, [cards, hints, lock, status, sfx])

  const levelConfig = LEVELS[level]

  return {
    level,
    levelConfig,
    cards,
    status,
    time,
    moves,
    matches,
    totalPairs,
    hints,
    hintIds,
    shakeIds,
    score,
    best,
    gameId,
    flipCard,
    useHint,
    startNewGame,
  }
}
