import { useState } from 'react'

const BLOCKS = [
  { x: 30, y: 72, label: 'Orders' },
  { x: 120, y: 72, label: 'Catalog' },
  { x: 30, y: 142, label: 'Reports' },
  { x: 120, y: 142, label: 'Billing' },
]

/** Hero art: click a legacy block to "migrate" it into the React app. */
export function HeroArt() {
  const [done, setDone] = useState<boolean[]>(BLOCKS.map(() => false))
  const count = done.filter(Boolean).length
  const toggle = (i: number) => setDone((d) => d.map((v, n) => (n === i ? !v : v)))
  const reset = () => setDone(BLOCKS.map(() => false))

  return (
    <figure className="art-wrap">
      <svg className="art" viewBox="0 0 420 340" role="group" aria-label="Interactive illustration: migrate screens from a legacy host into a React app">
        <defs>
          <linearGradient id="g1" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="var(--accent)" />
            <stop offset="1" stopColor="var(--accent2)" />
          </linearGradient>
        </defs>
        <rect x="10" y="20" width="400" height="300" rx="20" className="art-host" />
        <text x="30" y="52" className="art-label">Legacy host · ASP.NET</text>

        {BLOCKS.map((b, i) =>
          done[i] ? null : (
            <g key={b.label} className="art-block" role="button" tabIndex={0} aria-label={`Migrate ${b.label} to React`}
              onClick={() => toggle(i)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), toggle(i))}>
              <rect x={b.x} y={b.y} width="82" height="58" rx="10" className="art-legacy" />
              <text x={b.x + 41} y={b.y + 34} textAnchor="middle" className="art-label">{b.label}</text>
            </g>
          ),
        )}

        <rect x="225" y="72" width="165" height="196" rx="16" fill="url(#g1)" opacity=".14" />
        <rect x="225" y="72" width="165" height="196" rx="16" fill="none" stroke="url(#g1)" strokeWidth="2" strokeDasharray="6 6" className="art-dash" />
        <text x="241" y="98" className="art-label art-accent">React app · /app</text>
        {BLOCKS.map((b, i) =>
          done[i] ? (
            <g key={b.label} className="art-block" role="button" tabIndex={0} aria-label={`Roll ${b.label} back to legacy`}
              onClick={() => toggle(i)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), toggle(i))}>
              <rect x="241" y={112 + done.slice(0, i).filter(Boolean).length * 38} width="133" height="30" rx="8" fill="url(#g1)" className="art-in" />
              <text x="307" y={132 + done.slice(0, i).filter(Boolean).length * 38} textAnchor="middle" className="art-label art-on">{b.label}</text>
            </g>
          ) : null,
        )}

        <circle cx="372" cy="40" r="5" fill={count === BLOCKS.length ? 'var(--ok)' : 'var(--warn)'} />
        <text x="30" y="300" className="art-label">{count}/{BLOCKS.length} screens on React · one domain, one session</text>
      </svg>
      <figcaption className="small muted art-cap">
        Click a legacy block to migrate it.{' '}
        {count > 0 && <button className="linkbtn" onClick={reset}>Reset</button>}
      </figcaption>
    </figure>
  )
}

/** Monogram avatar used in the About section. */
export function Avatar() {
  return (
    <svg className="avatar" viewBox="0 0 200 200" role="img" aria-label="Monogram DG">
      <defs>
        <linearGradient id="av" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="var(--accent)" />
          <stop offset="1" stopColor="var(--accent2)" />
        </linearGradient>
      </defs>
      <rect width="200" height="200" rx="44" fill="url(#av)" />
      <circle cx="160" cy="40" r="60" fill="#fff" opacity=".12" />
      <text x="100" y="124" textAnchor="middle" fontSize="84" fontWeight="700" fill="var(--on-accent)" fontFamily="Inter, sans-serif" letterSpacing="-4">DG</text>
    </svg>
  )
}
