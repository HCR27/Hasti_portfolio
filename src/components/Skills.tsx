import { useRef } from 'react'
import { skills } from '../data/profile'
import { useReveal } from '../lib/motion'
import { Marker } from './Marker'
import { SectionHead } from './SectionHead'

export function Skills() {
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)
  return (
    <section ref={ref} id="capabilities" tabIndex={-1} className="section section--ink" aria-labelledby="capabilities-h">
      <div className="wrap">
        <SectionHead id="capabilities" title="Capabilities & tools" aside="Design × build" />
        <h2 id="capabilities-h" className="display" style={{ fontSize: 'clamp(2.6rem, 1rem + 5vw, 7rem)', marginBottom: '4rem', maxWidth: '15ch' }} data-reveal>
          A designer who can <em>ship</em>.
        </h2>
        <div className="skills">
          {skills.map((g) => (
            <div key={g.group} data-reveal>
              <h3 className="mono muted">{g.group}</h3>
              <ul>
                {g.items.map((s) => (
                  <li key={s.name}>
                    <span>{s.name}</span>
                    {!s.verified && <Marker />}
                  </li>
                ))}
              </ul>
              {g.note && <Marker>{g.note}</Marker>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
