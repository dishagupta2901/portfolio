import { useEffect, useRef, useState } from 'react'
import { outcomes } from '../data'
import { prefersReducedMotion } from '../hooks'

function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [n, setN] = useState(prefersReducedMotion() ? value : 0)

  useEffect(() => {
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      setN(value)
      return
    }
    const el = ref.current
    if (!el) return
    let raf = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / 900)
        setN(Math.round(value * (1 - (1 - p) ** 3)))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, { threshold: 0.4 })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [value])

  return <span ref={ref}>{n}</span>
}

export default function Outcomes() {
  return (
    <section className="section" aria-labelledby="outcomes">
      <p className="eyebrow">Impact</p>
      <h2 id="outcomes">Outcomes, not just responsibilities</h2>
      <ul className="grid outcomes">
        {outcomes.map((o) => (
          <li key={o.title} className="card outcome">
            <span className="pill">{o.tag}</span>
            <p className="big" aria-label={`${o.prefix}${o.value}${o.suffix}`}>
              <span aria-hidden="true">{o.prefix}<CountUp value={o.value} />{o.suffix}</span>
            </p>
            <h3>{o.title}</h3>
            <p className="muted small">{o.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
