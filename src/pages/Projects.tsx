import { Link } from 'react-router-dom'
import { projects } from '../data.projects'
import { usePageTitle } from '../hooks'

export default function Projects() {
  usePageTitle('Projects')
  return (
    <section className="section" aria-labelledby="pr-title">
      <p className="eyebrow">Projects</p>
      <h1 id="pr-title">Things I’ve built and designed</h1>
      <p className="lead">Two interactive write-ups of my architecture and AI engineering work. Both are anonymised and run entirely in your browser.</p>
      <div className="grid tiles">
        {projects.map((p) => (
          <Link key={p.to} to={p.to} className="card tile">
            <span className="pill">{p.tag}</span>
            <h3>{p.title}</h3>
            <p className="muted small">{p.text}</p>
            <span className="tile-go" aria-hidden="true">Open →</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
