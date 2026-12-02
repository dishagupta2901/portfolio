import { useEffect, useRef, useState } from 'react'
import { hybridSteps } from '../data'

type N = { id: string; x: number; y: number; w: number; h: number; label: string; sub?: string; kind?: string }
const nodes: N[] = [
  { id: 'browser', x: 10, y: 150, w: 110, h: 54, label: 'Browser', sub: '/app/orders/42' },
  { id: 'host', x: 160, y: 150, w: 140, h: 54, label: 'ASP.NET host', sub: 'auth · session' },
  { id: 'router', x: 340, y: 150, w: 140, h: 54, label: 'Route resolver', sub: 'Razor or React?' },
  { id: 'css', x: 520, y: 8, w: 200, h: 36, label: 'Shared generic CSS · wwwroot', kind: 'css' },
  { id: 'razor', x: 520, y: 70, w: 200, h: 56, label: 'Legacy Razor pages', sub: 'not yet migrated', kind: 'legacy' },
  { id: 'shell', x: 520, y: 150, w: 200, h: 56, label: 'React shell · /app/*', sub: 'feature modules', kind: 'react' },
  { id: 'api', x: 520, y: 240, w: 200, h: 50, label: 'API controllers', sub: 'same origin' },
  { id: 'data', x: 340, y: 240, w: 140, h: 50, label: 'Services → DB' },
]
const edges: { a: string; b: string; d: string; dash?: boolean }[] = [
  { a: 'browser', b: 'host', d: 'M120,177 L160,177' },
  { a: 'host', b: 'router', d: 'M300,177 L340,177' },
  { a: 'router', b: 'razor', d: 'M480,168 C505,168 500,98 520,98' },
  { a: 'router', b: 'shell', d: 'M480,185 L520,185' },
  { a: 'shell', b: 'api', d: 'M620,206 L620,240' },
  { a: 'api', b: 'data', d: 'M520,265 L480,265' },
  { a: 'css', b: 'razor', d: 'M620,44 L620,70', dash: true },
  { a: 'css', b: 'shell', d: 'M720,26 C760,26 760,178 720,178', dash: true },
]

export default function HybridFlow() {
  const [i, setI] = useState(0)
  const [playing, setPlaying] = useState(false)
  const timer = useRef<number>()
  const step = hybridSteps[i]

  useEffect(() => {
    if (!playing) return
    timer.current = window.setInterval(() => {
      setI((n) => {
        if (n + 1 >= hybridSteps.length) {
          setPlaying(false)
          return n
        }
        return n + 1
      })
    }, 3200)
    return () => window.clearInterval(timer.current)
  }, [playing])

  const go = (n: number) => {
    setPlaying(false)
    setI(Math.max(0, Math.min(hybridSteps.length - 1, n)))
  }
  const on = (id: string) => step.active.includes(id)
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return (
    <div className="card flowcard">
      <svg viewBox="0 0 780 310" className="flowsvg" role="img" aria-label={`Code flow diagram. Current step: ${step.title}`}>
        <defs>
          <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" className="arrow-fill" /></marker>
          <marker id="arr-on" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" className="arrow-fill on" /></marker>
        </defs>
        {edges.map((e) => (
          <path
            key={e.a + e.b}
            d={e.d}
            fill="none"
            className={`edge ${on(e.a) && on(e.b) ? 'is-on' : ''} ${e.dash ? 'dashed' : ''}`}
            markerEnd={`url(#${on(e.a) && on(e.b) ? 'arr-on' : 'arr'})`}
          />
        ))}
        {nodes.map((n) => (
          <g key={n.id} className={`gnode ${n.kind ?? ''} ${on(n.id) ? 'is-on' : ''}`}>
            <rect x={n.x} y={n.y} width={n.w} height={n.h} rx="10" />
            <text x={n.x + n.w / 2} y={n.y + (n.sub ? n.h / 2 - 3 : n.h / 2 + 4)} textAnchor="middle" className="t1">{n.label}</text>
            {n.sub && <text x={n.x + n.w / 2} y={n.y + n.h / 2 + 13} textAnchor="middle" className="t2">{n.sub}</text>}
          </g>
        ))}
      </svg>

      <ul className="legend small muted" aria-label="Legend">
        <li><i className="sw legacy" /> Legacy (Razor)</li>
        <li><i className="sw react" /> React app</li>
        <li><i className="sw shared" /> Shared CSS (dashed)</li>
        <li><i className="sw active" /> Active in this step</li>
      </ul>

      <div className="stepper" role="tablist" aria-label="Request flow steps">
        {hybridSteps.map((s, n) => (
          <button key={s.id} role="tab" aria-selected={n === i} className={`dot ${n === i ? 'is-active' : ''}`} onClick={() => go(n)} aria-label={`Step ${n + 1}: ${s.title}`}>
            {n + 1}
          </button>
        ))}
      </div>

      <div className="flow-detail" aria-live="polite">
        <div>
          <p className="mono small muted">Step {i + 1} of {hybridSteps.length}</p>
          <h3>{step.title}</h3>
          <p className="muted">{step.text}</p>
        </div>
        <pre className="code" tabIndex={0}><code>{step.code}</code></pre>
      </div>

      <div className="cta">
        <button className="btn" onClick={() => go(i - 1)} disabled={i === 0}>← Previous</button>
        <button className="btn primary" onClick={() => (i >= hybridSteps.length - 1 ? go(0) : go(i + 1))}>
          {i >= hybridSteps.length - 1 ? 'Restart' : 'Next →'}
        </button>
        {!reduced && (
          <button className="btn" onClick={() => { if (i >= hybridSteps.length - 1) setI(0); setPlaying((p) => !p) }} aria-pressed={playing}>
            {playing ? '❚❚ Pause' : '▶ Auto-play'}
          </button>
        )}
      </div>
    </div>
  )
}
