import { certifications, skills } from '../data'

export default function Skills() {
  return (
    <>
      <section id="skills" className="section" aria-labelledby="sk-title">
        <p className="eyebrow">Toolbox</p>
        <h1 id="sk-title">Skills</h1>
        <div className="grid">
          {skills.map((g) => (
            <div key={g.group} className="card">
              <h3>{g.group}</h3>
              <ul className="chips">
                {g.items.map((i) => (<li key={i}>{i}</li>))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="certifications" className="section" aria-labelledby="cert-title">
        <p className="eyebrow">Learning</p>
        <h2 id="cert-title">Certifications</h2>
        <ul className="grid certs">
          {certifications.map((c) => (
            <li key={c.title} className="card">
              <span className="pill">{c.issuer}</span>
              <h3>{c.title}</h3>
              <p className="muted small">{c.kind} · {c.date}</p>
              <p className="cert-links small">
                <a href={import.meta.env.BASE_URL + c.file} target="_blank" rel="noopener noreferrer">
                  View PDF<span className="sr-only"> of {c.title} (opens in a new tab)</span>
                </a>
                <a href={import.meta.env.BASE_URL + c.file} download>
                  Download<span className="sr-only"> {c.title} certificate</span>
                </a>
              </p>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
