import { Link } from 'react-router-dom'
import { profile } from '../data'
import UIPlayground from './UIPlayground'

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-grid">
        <div>
          <p className="eyebrow">UI architecture · Legacy modernisation · Agentic AI</p>
          <h1 id="hero-title">
            {profile.name}
            <span className="grad">{profile.title}</span>
          </h1>
          <p className="lead">{profile.summary}</p>
          <div className="cta">
            <Link className="btn primary" to="/projects/architecture">Explore my architecture work</Link>
            <Link className="btn" to="/projects/agentic-ai">Try the MCP simulator</Link>
          </div>
        </div>
        <UIPlayground />
      </div>
    </section>
  )
}
