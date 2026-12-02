import { Link } from 'react-router-dom'
import { about, profile } from '../data'
import { Avatar } from './Illustrations'

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="ab-title">
      <p className="eyebrow">About</p>
      <h1 id="ab-title">Who I am and what I do</h1>
      <div className="about">
        <aside className="card about-card">
          <Avatar />
          <h3>{profile.name}</h3>
          <p className="muted small">{profile.title}</p>
          <dl className="facts">
            {about.facts.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
          <Link className="btn primary block" to="/contact">Work with me</Link>
        </aside>
        <div>
          {about.paragraphs.map((p) => (<p key={p} className="lead">{p}</p>))}
          <div className="grid focus">
            {about.focus.map((f) => (
              <div key={f.title} className="card">
                <h3>{f.title}</h3>
                <p className="muted small">{f.text}</p>
              </div>
            ))}
          </div>
          <div className="cta">
            <Link className="btn" to="/projects/architecture">See my architecture thinking</Link>
            <Link className="btn" to="/experience">View experience</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
