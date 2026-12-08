import { useMemo, useState } from 'react'
import { docs, INDEX, presets } from '../sim/data'
import { investigate, type Result } from '../sim/engine'
import { useReveal } from '../hooks'

const fmt = (n: number) => n.toLocaleString('en-US')

export default function InvestigateSim() {
  const [text, setText] = useState(presets[0])
  const [result, setResult] = useState<Result | null>(null)
  const { shown, run, reset } = useReveal(750)

  const total = result?.calls.length ?? 0
  const done = !!result && shown >= total
  const readSet = useMemo(
    () => new Set(result?.calls.slice(0, shown).map((c) => c.readPath).filter(Boolean)),
    [result, shown],
  )
  const spent = result ? result.calls.slice(0, shown).reduce((n, c) => n + c.tokens, 0) : 0

  const start = (q: string) => {
    if (!q.trim()) return
    const r = investigate(q)
    setResult(r)
    run(r.calls.length)
  }
  const saved = result ? Math.max(0, Math.round((1 - result.total / result.blind) * 100)) : 0

  return (
    <div className="card sim">
      <label htmlFor="bug" className="small muted">Describe a bug, as you would to the agent</label>
      <div className="bugrow">
        <input
          id="bug"
          className="input"
          value={text}
          onChange={(e) => { setText(e.target.value); setResult(null); reset() }}
          onKeyDown={(e) => e.key === 'Enter' && start(text)}
          placeholder="e.g. Order total is wrong after applying a discount code"
        />
        <button className="btn primary" onClick={() => start(text)} disabled={!text.trim()}>Investigate</button>
      </div>
      <div className="tabs" role="group" aria-label="Example bugs">
        {presets.map((p) => (
          <button key={p} className="tab" onClick={() => { setText(p); setResult(null); reset() }}>{p}</button>
        ))}
      </div>

      <div className="sim-grid">
        <div>
          <h3 className="sim-h">Docs index <span className="muted small">(what the agent can read)</span></h3>
          <ul className="docs">
            {[{ path: INDEX.path, tokens: INDEX.tokens }, ...docs].map((d) => (
              <li key={d.path} className={readSet.has(d.path) ? 'is-read' : ''}>
                <span className="mono">{d.path}</span>
                <span className="mono small muted">{readSet.has(d.path) ? `read · ${fmt(d.tokens)} tok` : `${fmt(d.tokens)} tok`}</span>
              </li>
            ))}
          </ul>
          <p className="small muted">Only the docs that match are opened. Source files are never read in full.</p>
        </div>

        <div>
          <h3 className="sim-h">MCP tool calls</h3>
          <ol className="calls" aria-live="polite">
            {!result && <li className="muted small">Run an investigation to see the agent’s tool calls.</li>}
            {result?.calls.slice(0, shown).map((c, i) => (
              <li key={i} className="call">
                <div className="call-head">
                  <span className="mono"><b>{c.tool}</b> {c.args}</span>
                  <span className="pill">{fmt(c.tokens)} tok</span>
                </div>
                <span className="small muted">{c.note}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {result && (
        <div className="meter" aria-label="Token comparison">
          <div>
            <span className="small">Agent with docs: <b>{fmt(spent)}</b> tokens</span>
            <div className="bar alt"><i style={{ width: `${(spent / result.blind) * 100}%` }} /></div>
          </div>
          <div>
            <span className="small">Blind code reading (modeled): <b>{fmt(result.blind)}</b> tokens</span>
            <div className="bar"><i style={{ width: '100%' }} /></div>
          </div>
        </div>
      )}

      {done && result && (
        <div className="result" aria-live="polite">
          <div className="row">
            <h3>{result.locations.length ? 'Suspected locations' : 'No documented area matched'}</h3>
            <span className={`pill ${result.confidence === 'high' ? 'ok' : result.confidence === 'none' ? 'legacy' : ''}`}>
              confidence: {result.confidence}
            </span>
          </div>
          {result.locations.length ? (
            <ul className="locs">
              {result.locations.map((l) => (
                <li key={l.file + l.symbol}>
                  <span className="mono">{l.file}:{l.line}</span> <b>{l.symbol}</b>
                  <div className="small muted">{l.why}</div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">
              The index has no doc covering this, so the agent fell back to a code search at higher cost. This is the signal for the
              <span className="mono"> /document </span> skill to add coverage.
            </p>
          )}
          {result.locations.length > 0 && <p className="pill ok inline">≈ {saved}% fewer tokens than blind reading (simulated)</p>}
        </div>
      )}
      <p className="small muted note">
        Simulated on a fictional demo repository. Token counts are modeled from mock file sizes, so treat them as illustrative.
        On the real legacy codebase, AI-assisted tickets tracked in Azure Boards typically finished 50–60% below their original
        estimates (e.g. ~8 hours against a 20-hour estimate). This compares against estimates, not a controlled experiment.
      </p>
    </div>
  )
}
