import { useCallback, useRef, useState } from 'react'

/**
 * Lightweight Web Audio sound engine.
 * All effects AND the background music are synthesized — no audio assets required.
 * AudioContext is created lazily on the first user gesture (no autoplay).
 */

/* --- Music: a calm generative loop, Am → F → C → G --- */
const BEAT = 0.28 // seconds per eighth note
const STEPS_PER_CHORD = 8 // eighths per chord
const ARP_PATTERN = [0, 1, 2, 3, 3, 2, 1, 0]

const CHORDS = [
  { notes: [220.0, 261.63, 329.63, 392.0], bass: 110.0 }, // Am7
  { notes: [174.61, 220.0, 261.63, 329.63], bass: 87.31 }, // Fmaj7
  { notes: [196.0, 261.63, 329.63, 392.0], bass: 130.81 }, // C (G3 C4 E4)
  { notes: [246.94, 293.66, 392.0, 493.88], bass: 98.0 }, // G
]

export function useSound() {
  const [soundOn, setSoundOn] = useState(true)
  const [musicOn, setMusicOn] = useState(false)
  const ctxRef = useRef(null)
  const musicRef = useRef(null)

  const ensureCtx = useCallback(() => {
    if (!ctxRef.current) {
      const AC = window.AudioContext || window.webkitAudioContext
      if (!AC) return null
      ctxRef.current = new AC()
    }
    if (ctxRef.current.state === 'suspended') ctxRef.current.resume()
    return ctxRef.current
  }, [])

  /* ---------- Sound effects ---------- */
  const play = useCallback(
    (name) => {
      if (!soundOn) return
      const ctx = ensureCtx()
      if (!ctx) return

      const tone = ({ freq, endFreq, dur = 0.15, type = 'sine', gain = 0.12, delay = 0 }) => {
        const t0 = ctx.currentTime + delay
        const osc = ctx.createOscillator()
        const g = ctx.createGain()
        osc.type = type
        osc.frequency.setValueAtTime(freq, t0)
        if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, t0 + dur)
        g.gain.setValueAtTime(0.0001, t0)
        g.gain.exponentialRampToValueAtTime(gain, t0 + 0.016)
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
        osc.connect(g)
        g.connect(ctx.destination)
        osc.start(t0)
        osc.stop(t0 + dur + 0.06)
      }

      switch (name) {
        case 'flip':
          tone({ freq: 400, endFreq: 540, dur: 0.09, type: 'triangle', gain: 0.07 })
          break
        case 'match':
          tone({ freq: 660, dur: 0.16, gain: 0.13 })
          tone({ freq: 880, dur: 0.22, gain: 0.13, delay: 0.09 })
          break
        case 'wrong':
          tone({ freq: 230, endFreq: 155, dur: 0.24, type: 'sine', gain: 0.09 })
          break
        case 'click':
          tone({ freq: 620, dur: 0.05, type: 'triangle', gain: 0.1 })
          break
        case 'hint':
          tone({ freq: 880, dur: 0.12, gain: 0.11 })
          tone({ freq: 1318, dur: 0.18, gain: 0.11, delay: 0.1 })
          break
        case 'win':
          ;[523, 659, 784, 1046].forEach((f, i) =>
            tone({ freq: f, dur: 0.32, gain: 0.13, delay: i * 0.14 })
          )
          break
        default:
          break
      }
    },
    [soundOn, ensureCtx]
  )

  /* ---------- Generative music loop ---------- */
  const startMusic = useCallback(() => {
    const ctx = ensureCtx()
    if (!ctx || musicRef.current) return

    const master = ctx.createGain()
    master.gain.setValueAtTime(0.0001, ctx.currentTime)
    master.gain.exponentialRampToValueAtTime(0.9, ctx.currentTime + 0.6)
    master.connect(ctx.destination)

    const nodes = []
    const state = {
      interval: null,
      nextTime: ctx.currentTime + 0.12,
      step: 0,
    }

    const note = (freq, time, dur, type, gain) => {
      const osc = ctx.createOscillator()
      const g = ctx.createGain()
      osc.type = type
      osc.frequency.value = freq
      g.gain.setValueAtTime(0.0001, time)
      g.gain.exponentialRampToValueAtTime(gain, time + 0.04)
      g.gain.setValueAtTime(gain, Math.max(time + 0.01, time + dur * 0.55))
      g.gain.exponentialRampToValueAtTime(0.0001, time + dur)
      osc.connect(g)
      g.connect(master)
      osc.start(time)
      osc.stop(time + dur + 0.06)
      nodes.push(osc)
    }

    const schedule = () => {
      while (state.nextTime < ctx.currentTime + 0.35) {
        const t = state.nextTime
        const chord = CHORDS[Math.floor(state.step / STEPS_PER_CHORD) % CHORDS.length]
        const stepInChord = state.step % STEPS_PER_CHORD

        if (stepInChord === 0) {
          // sustained pad over the whole chord
          chord.notes.forEach((f, i) =>
            note(f, t, BEAT * STEPS_PER_CHORD, 'sine', i === 3 ? 0.012 : 0.022)
          )
        }
        if (stepInChord % 4 === 0) {
          // bass on beats
          note(chord.bass, t, BEAT * 3.5, 'sine', 0.12)
        }
        // gentle arpeggio
        const arp = chord.notes[ARP_PATTERN[stepInChord] % chord.notes.length]
        note(arp, t, BEAT * 0.95, 'triangle', stepInChord % 2 === 0 ? 0.055 : 0.04)

        state.nextTime += BEAT
        state.step += 1
      }
    }

    state.interval = setInterval(schedule, 40)
    musicRef.current = { master, nodes, interval: state.interval }
    schedule()
  }, [ensureCtx])

  const stopMusic = useCallback(() => {
    const m = musicRef.current
    if (!m) return
    clearInterval(m.interval)
    const ctx = ctxRef.current
    try {
      m.master.gain.cancelScheduledValues(ctx.currentTime)
      m.master.gain.setValueAtTime(m.master.gain.value, ctx.currentTime)
      m.master.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.4)
    } catch {
      /* ignore */
    }
    m.nodes.forEach((n) => {
      try {
        n.stop(ctx.currentTime + 0.45)
      } catch {
        /* already stopped */
      }
    })
    setTimeout(() => {
      try {
        m.master.disconnect()
      } catch {
        /* ignore */
      }
    }, 550)
    musicRef.current = null
  }, [])

  const toggleSound = useCallback(() => setSoundOn((s) => !s), [])
  const toggleMusic = useCallback(() => {
    setMusicOn((m) => {
      const next = !m
      if (next) startMusic()
      else stopMusic()
      return next
    })
  }, [startMusic, stopMusic])

  return { soundOn, musicOn, toggleSound, toggleMusic, play }
}
