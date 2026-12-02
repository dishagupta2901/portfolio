import { useState } from 'react'
import { profile } from '../data'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }
  return (
    <section id="contact" className="section" aria-labelledby="ct-title">
      <p className="eyebrow">Open to remote roles</p>
      <h1 id="ct-title">Let’s build something</h1>
      <p className="lead">Hiring for a senior frontend or UI architecture role? I’d love to talk.</p>
      <div className="cta">
        <a className="btn primary" href={`mailto:${profile.email}`}>Email me</a>
        <button className="btn" onClick={copy} aria-live="polite">{copied ? '✓ Copied' : 'Copy email'}</button>
        <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
        <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
      </div>
      <p className="small muted">{profile.location}</p>
    </section>
  )
}
