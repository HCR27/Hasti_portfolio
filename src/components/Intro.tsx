import { useRef } from 'react'
import { principles } from '../data/profile'
import { useReveal } from '../lib/motion'
import { SectionHead } from './SectionHead'

export function Intro() {
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)
  return (
    <section ref={ref} id="approach" tabIndex={-1} className="section wrap" aria-labelledby="approach-h">
      <SectionHead id="approach" title="Approach & philosophy" aside="Introduction" />
      <div className="grid">
        <p id="approach-h" className="intro__statement display" data-reveal>
          I’m Hasti — a designer with a background in IT. I create <em>logos and visual identities</em>{' '}
          that are simple to read, easy to remember and <em>built to work everywhere</em>.
        </p>
        <ol className="principles">
          {principles.map((p, i) => (
            <li className="principle" key={p.k} data-reveal>
              <span className="mono muted">{String(i + 1).padStart(2, '0')}</span>
              <h3>{p.k}</h3>
              <p>{p.v}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
