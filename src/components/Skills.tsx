import { skills } from '../data'

export default function Skills() {
  return (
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
  )
}
