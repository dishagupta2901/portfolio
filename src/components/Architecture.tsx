import { useState } from 'react'
import { archOptions, cssStrategy } from '../data'
import HybridFlow from './HybridFlow'

const stars = (n: number) => '★'.repeat(n) + '☆'.repeat(5 - n)
const views = [
  ['flow', 'Code flow'],
  ['options', 'Structure decision'],
  ['css', 'CSS strategy'],
] as const
type View = (typeof views)[number][0]

export default function Architecture() {
  const [view, setView] = useState<View>('flow')
  const [id, setId] = useState('c')
  const opt = archOptions.find((o) => o.id === id)!

  return (
    <section id="architecture" className="section" aria-labelledby="arch-title">
      <p className="eyebrow">Architecture</p>
      <h1 id="arch-title">Hybrid architecture: a modern React app inside a legacy host</h1>
      <p className="lead">
        A pattern I designed for modernising a large ASP.NET application: host a standalone React app inside the legacy
        site, share what is already generic, and let the legacy surface shrink as modules move across. The system is
        anonymised and the snippets are generic.
      </p>

      <div className="tabs view-tabs" role="tablist" aria-label="Architecture views">
        {views.map(([v, label]) => (
          <button key={v} role="tab" id={`tab-${v}`} aria-selected={view === v} aria-controls={`panel-${v}`} className={`tab ${view === v ? 'is-active' : ''}`} onClick={() => setView(v)}>
            {label}
          </button>
        ))}
      </div>

      {view === 'flow' && (
        <div role="tabpanel" id="panel-flow" aria-labelledby="tab-flow">
          <p className="muted">Step through a request to see how the host and the React app share one flow.</p>
          <HybridFlow />
        </div>
      )}

      {view === 'options' && (
        <div role="tabpanel" id="panel-options" aria-labelledby="tab-options">
          <p className="muted">
            The big question: invest in a shared workspace now, or evolve only when real reuse appears? Compare the three
            options I evaluated.
          </p>
          <div className="card">
            <div className="tabs" role="group" aria-label="Architecture option">
              {archOptions.map((o) => (
                <button key={o.id} className={`tab ${o.id === id ? 'is-active' : ''}`} aria-pressed={o.id === id} onClick={() => setId(o.id)}>
                  {o.name}{o.recommended ? ' ✓' : ''}
                </button>
              ))}
            </div>
            <p className="lead small-lead">{opt.summary}</p>
            <div className="grid two">
              <div>
                <h4>Pros</h4>
                <ul className="plain">{opt.pros.map((p) => (<li key={p}>＋ {p}</li>))}</ul>
              </div>
              <div>
                <h4>Trade-offs</h4>
                <ul className="plain">{opt.cons.map((p) => (<li key={p}>− {p}</li>))}</ul>
              </div>
            </div>
            <table className="matrix">
              <caption className="sr">Scores for {opt.name}</caption>
              <tbody>
                {Object.entries(opt.scores).map(([k, v]) => (
                  <tr key={k}><th scope="row">{k}</th><td aria-label={`${v} out of 5`} className="stars">{stars(v)}</td></tr>
                ))}
              </tbody>
            </table>
            {opt.recommended && <p className="pill ok inline">Recommended: best balance</p>}
          </div>
        </div>
      )}

      {view === 'css' && (
        <div role="tabpanel" id="panel-css" aria-labelledby="tab-css">
          <p className="muted">Share early what is generic; extract React components only after reuse is proven.</p>
          <div className="grid two">
            <div className="card">
              <h4>Share now (host stylesheet)</h4>
              <ul className="chips">{cssStrategy.now.map((c) => (<li key={c} className="mono">{c}</li>))}</ul>
              <p className="muted small">Sharing CSS needs no monorepo and no component library.</p>
            </div>
            <div className="card">
              <h4>Share later (React packages)</h4>
              <ul className="chips">{cssStrategy.later.map((c) => (<li key={c}>{c}</li>))}</ul>
              <p className="muted small">Extract only after reuse is proven across apps.</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
