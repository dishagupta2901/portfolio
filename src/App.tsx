import { lazy, Suspense } from 'react'
import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import { usePageTitle } from './hooks'

const Projects = lazy(() => import('./pages/Projects'))
const About = lazy(() => import('./pages/About'))
const Architecture = lazy(() => import('./pages/Architecture'))
const AgenticAI = lazy(() => import('./pages/AgenticAI'))
const Experience = lazy(() => import('./pages/Experience'))
const Skills = lazy(() => import('./pages/Skills'))
const Contact = lazy(() => import('./pages/Contact'))

function NotFound() {
  usePageTitle('Not found')
  return (
    <section className="section">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <p className="lead">That route doesn’t exist.</p>
      <Link className="btn primary" to="/">Back home</Link>
    </section>
  )
}

export default function App() {
  return (
    <BrowserRouter
      basename={import.meta.env.BASE_URL.replace(/\/$/, '')}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Suspense fallback={<p className="section muted" role="status">Loading…</p>}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="projects" element={<Projects />} />
            <Route path="projects/architecture" element={<Architecture />} />
            <Route path="projects/agentic-ai" element={<AgenticAI />} />
            <Route path="architecture" element={<Navigate to="/projects/architecture" replace />} />
            <Route path="agentic-ai" element={<Navigate to="/projects/agentic-ai" replace />} />
            <Route path="experience" element={<Experience />} />
            <Route path="skills" element={<Skills />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
