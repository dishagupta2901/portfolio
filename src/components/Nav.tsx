import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'
import { projects } from '../data.projects'

const before: [string, string][] = [['/', 'Home'], ['/about', 'About']]
const after: [string, string][] = [['/experience', 'Experience'], ['/skills', 'Skills'], ['/contact', 'Contact']]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [sub, setSub] = useState(false)
  const { pathname } = useLocation()
  const subRef = useRef<HTMLLIElement>(null)
  const inProjects = pathname.startsWith('/projects')

  useEffect(() => {
    setOpen(false)
    setSub(false)
  }, [pathname])

  useEffect(() => {
    if (!sub) return
    const onDown = (e: MouseEvent) => { if (!subRef.current?.contains(e.target as Node)) setSub(false) }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setSub(false) }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [sub])

  return (
    <header className="nav">
      <Link className="brand" to="/" aria-label="Disha Gupta, home">
        DG<span>.</span>
      </Link>
      <nav aria-label="Primary" className={open ? 'open' : ''} id="primary-nav">
        <ul>
          {before.map(([to, label]) => (
            <li key={to}><NavLink to={to} end={to === '/'}>{label}</NavLink></li>
          ))}
          <li className="has-sub" ref={subRef}>
            <button className={`sub-btn ${inProjects ? 'active' : ''}`} aria-expanded={sub} aria-controls="projects-menu" onClick={() => setSub((s) => !s)}>
              Projects <span aria-hidden="true" className="caret">▾</span>
            </button>
            <ul id="projects-menu" className={`submenu ${sub ? 'open' : ''}`}>
              <li><NavLink to="/projects" end>All projects</NavLink></li>
              {projects.map((p) => (
                <li key={p.to}><NavLink to={p.to}>{p.title}</NavLink></li>
              ))}
            </ul>
          </li>
          {after.map(([to, label]) => (
            <li key={to}><NavLink to={to}>{label}</NavLink></li>
          ))}
        </ul>
      </nav>
      <div className="nav-actions">
        <ThemeToggle />
        <button className="icon-btn menu-btn" aria-label="Menu" aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen((o) => !o)}>
          <span aria-hidden="true">{open ? '✕' : '☰'}</span>
        </button>
      </div>
    </header>
  )
}
