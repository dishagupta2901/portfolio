import InvestigateSim from '../components/InvestigateSim'
import SkillSim from '../components/SkillSim'
import { usePageTitle } from '../hooks'

const lifecycle = [
  { n: '1', title: 'Docs index', text: 'Markdown maps of features, code flows and modules, with file:line pointers, so the agent knows where to look before it reads any code.' },
  { n: '2', title: 'MCP queries', text: 'The agent searches the index, opens only matching docs, then reads just the relevant functions. Fewer tokens, faster answers.' },
  { n: '3', title: 'Skills keep it fresh', text: '/document updates only the docs a change touched. /sync pulls, refreshes docs and pushes, so the index never goes stale.' },
]

export default function AgenticAI() {
  usePageTitle('Agentic AI')
  return (
    <>
      <section className="section" aria-labelledby="ai-title">
        <p className="eyebrow">Agentic AI</p>
        <h1 id="ai-title">Agentic repository intelligence</h1>
        <p className="lead">
          Understanding a large legacy codebase is expensive: agents re-read the same files and burn tokens. I built a workflow
          where documentation is the agent’s map. Give it a bug, and it finds the spot by reading a few docs instead of the repo.
        </p>
        <ol className="grid life">
          {lifecycle.map((l) => (
            <li key={l.n} className="card">
              <span className="num mono">{l.n}</span>
              <h3>{l.title}</h3>
              <p className="muted small">{l.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section" aria-labelledby="sim1">
        <p className="eyebrow">Simulator 01</p>
        <h2 id="sim1">Give the MCP a bug, watch it find the spot</h2>
        <InvestigateSim />
      </section>

      <section className="section" aria-labelledby="sim2">
        <p className="eyebrow">Simulator 02</p>
        <h2 id="sim2">Skills that keep the docs current</h2>
        <p className="lead">Two reusable skills close the loop: one rewrites docs after a change, the other syncs the repo.</p>
        <SkillSim />
      </section>
    </>
  )
}
