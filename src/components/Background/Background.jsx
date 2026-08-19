import { useEffect, useMemo, useRef } from 'react'

const rand = (min, max) => min + Math.random() * (max - min)

function buildParticles() {
  return Array.from({ length: 22 }, (_, i) => ({
    id: i,
    left: rand(0, 100),
    top: rand(0, 100),
    size: rand(2, 5),
    opacity: rand(0.25, 0.65),
    duration: rand(10, 22),
    delay: -rand(0, 20),
  }))
}

function buildShapes() {
  const defs = [
    { left: '6%', top: '16%', size: 74, delay: 0 },
    { left: '88%', top: '22%', size: 58, delay: 1.2 },
    { left: '14%', top: '70%', size: 46, delay: 2.1 },
    { left: '80%', top: '72%', size: 84, delay: 0.6 },
  ]
  return defs.map((d, i) => ({ ...d, id: i }))
}

export default function Background() {
  const particles = useMemo(buildParticles, [])
  const shapes = useMemo(buildShapes, [])
  const layerRefs = useRef({})

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    let raf = 0
    let target = { x: 0, y: 0 }
    let current = { x: 0, y: 0 }

    const onMove = (e) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2
      target.y = (e.clientY / window.innerHeight - 0.5) * 2
    }

    const tick = () => {
      current.x += (target.x - current.x) * 0.05
      current.y += (target.y - current.y) * 0.05
      const { x, y } = current
      const layers = {
        grid: [10, 10],
        blobs: [26, 22],
        shapes: [34, 30],
        particles: [48, 42],
        rays: [8, 6],
      }
      Object.entries(layers).forEach(([key, [fx, fy]]) => {
        const el = layerRefs.current[key]
        if (el) el.style.transform = `translate3d(${x * fx}px, ${y * fy}px, 0)`
      })
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    raf = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="bg" aria-hidden="true">
      <div className="bg-layer bg-base" />

      <div className="bg-layer" ref={(el) => { layerRefs.current.rays = el }}>
        <div className="bg-rays" />
      </div>

      <div className="bg-layer" ref={(el) => { layerRefs.current.grid = el }}>
        <div className="bg-grid" />
      </div>

      <div className="bg-layer" ref={(el) => { layerRefs.current.blobs = el }}>
        <div className="bg-blob b1" />
        <div className="bg-blob b2" />
        <div className="bg-blob b3" />
      </div>

      <div className="bg-layer" ref={(el) => { layerRefs.current.shapes = el }}>
        {shapes.map((s) => (
          <div
            key={s.id}
            className="bg-shape"
            style={{
              left: s.left,
              top: s.top,
              width: s.size,
              height: s.size,
              animationDelay: `${s.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="bg-layer" ref={(el) => { layerRefs.current.particles = el }}>
        {particles.map((p) => (
          <span
            key={p.id}
            className="bg-particle"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: p.size,
              height: p.size,
              '--p-opacity': p.opacity,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>
    </div>
  )
}
