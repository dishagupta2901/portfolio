import { useState } from 'react'
import { skillScenarios } from '../sim/data'
import { useReveal } from '../hooks'

export default function SkillSim() {
  const [id, setId] = useState(skillScenarios[0].id)
  const s = skillScenarios.find((x) => x.id === id)!
  const { shown, run, reset } = useReveal(900)
  const done = shown >= s.steps.length

  return (
    <div className="card sim">
      <div className="tabs" role="group" aria-label="Skill">
        {skillScenarios.map((x) => (
          <button key={x.id} className={`tab ${x.id === id ? 'is-active' : ''}`} aria-pressed={x.id === id} onClick={() => { setId(x.id); reset() }}>
            {x.label}
          </button>
        ))}
      </div>
      <div className="sim-grid">
        <div>
          <h3 className="sim-h">SKILL.md</h3>
          <pre className="code" tabIndex={0}><code>{s.skillMd}</code></pre>
        </div>
        <div>
          <h3 className="sim-h">Run</h3>
          <button className="btn primary" onClick={() => run(s.steps.length)}>{done ? 'Run again' : `Run ${s.id === 'sync' ? '/sync' : '/document'}`}</button>
          <ol className="steps" aria-live="polite">
            {s.steps.slice(0, shown).map((st, i) => (
              <li key={i} className="step">
                <strong>{st.label}</strong>
                <p>{st.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
      {done && s.diff && (
        <div>
          <h3 className="sim-h mono">{s.diff.file}</h3>
          <pre className="code diff" tabIndex={0}>
            {s.diff.lines.map((l, i) => (
              <span key={i} className={l.startsWith('+') ? 'add' : l.startsWith('-') ? 'del' : ''}>{l}{'\n'}</span>
            ))}
          </pre>
        </div>
      )}
    </div>
  )
}
