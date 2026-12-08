import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import Outcomes from '../components/Outcomes'
import { usePageTitle } from '../hooks'

const cards = [
  { to: '/projects/architecture', tag: 'Interactive', title: 'Hybrid architecture', text: 'A modern React app living inside a legacy host, explained as a step-by-step code flow.' },
  { to: '/projects/agentic-ai', tag: 'Simulator', title: 'Agentic repository intelligence', text: 'Describe a bug and watch an MCP agent find the spot using docs instead of reading the whole repo.' },
  { to: '/experience', tag: '7+ years', title: 'Experience', text: 'Banking, retail and enterprise platforms across Essilor, Capgemini and TCS.' },
  { to: '/about', tag: 'Profile', title: 'About me', text: 'Who I am, how I work and where I’m heading as a UI architect.' },
  { to: '/skills', tag: 'Toolbox', title: 'Skills', text: 'Frontend, architecture, agentic AI and delivery practices, plus certifications.' },
  { to: '/contact', tag: 'Open to remote', title: 'Contact', text: 'Email, LinkedIn and GitHub.' },
]

export default function Home() {
  usePageTitle('')
  return (
    <>
      <Hero />
      <Outcomes />
      <section className="section" aria-labelledby="explore">
        <p className="eyebrow">Explore</p>
        <h2 id="explore">Where to start</h2>
        <div className="grid tiles">
          {cards.map((c) => (
            <Link key={c.to} to={c.to} className="card tile">
              <span className="pill">{c.tag}</span>
              <h3>{c.title}</h3>
              <p className="muted small">{c.text}</p>
              <span className="tile-go" aria-hidden="true">Open →</span>
            </Link>
          ))}
        </div>
      </section>

    </>
  )
}
