import { useRef } from 'react'
import { certifications, education, experience } from '../data/profile'
import { useReveal } from '../lib/motion'
import { SectionHead } from './SectionHead'

export function Experience() {
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)
  return (
    <section ref={ref} id="experience" tabIndex={-1} className="section wrap" aria-labelledby="experience-h">
      <SectionHead id="experience" title="Experience & education" aside="2022 — present" />
      <h2 id="experience-h" className="display" style={{ fontSize: 'clamp(2.6rem, 1rem + 5vw, 7rem)', marginBottom: '3rem', maxWidth: '16ch' }} data-reveal>
        Where the <em>discipline</em> comes from.
      </h2>
      <div className="xp">
        {experience.map((r) => (
          <article className="xp-row" key={r.title} data-reveal>
            <p className="xp-row__period mono">{r.period}</p>
            <div className="xp-row__role">
              <h3>{r.title}</h3>
              <p className="muted">{r.org}</p>
            </div>
            <ul className="xp-row__points">
              {r.points.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
          </article>
        ))}
      </div>
      <div className="edu">
        {education.map((e) => (
          <div key={e.degree} data-reveal>
            <p className="mono muted">Education · {e.period}</p>
            <h3>{e.degree}</h3>
            <p className="muted">{e.org}</p>
          </div>
        ))}
        {certifications.map((c) => (
          <div key={c.name} data-reveal>
            <p className="mono muted">Certification</p>
            <h3>{c.name}</h3>
            <p className="muted">{c.issuer}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
