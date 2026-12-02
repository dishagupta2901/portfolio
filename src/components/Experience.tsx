import { useState } from 'react'
import { experience } from '../data'

export default function Experience() {
  const [open, setOpen] = useState<Record<string, boolean>>({ [experience[0].company]: true })
  const allOpen = experience.every((e) => open[e.company])
  const setAll = (v: boolean) => setOpen(Object.fromEntries(experience.map((e) => [e.company, v])))

  return (
    <section id="experience" className="section" aria-labelledby="exp-title">
      <p className="eyebrow">Career</p>
      <div className="row">
        <h1 id="exp-title">Experience</h1>
        <button className="btn sm" onClick={() => setAll(!allOpen)}>{allOpen ? 'Collapse all' : 'Expand all'}</button>
      </div>
      <ol className="timeline">
        {experience.map((e) => {
          const isOpen = !!open[e.company]
          const panel = `exp-${e.company.replace(/\W+/g, '-')}`
          return (
            <li key={e.company} className="card">
              <button className="acc" aria-expanded={isOpen} aria-controls={panel} onClick={() => setOpen((o) => ({ ...o, [e.company]: !isOpen }))}>
                <span>
                  <strong>{e.role}</strong> <span className="muted">· {e.company}</span>
                  <span className="mono small muted block-sm">{e.period}</span>
                </span>
                <span aria-hidden="true" className="chev">{isOpen ? '−' : '+'}</span>
              </button>
              {isOpen && (
                <ul id={panel}>
                  {e.points.map((p) => (<li key={p}>{p}</li>))}
                </ul>
              )}
            </li>
          )
        })}
      </ol>
    </section>
  )
}
