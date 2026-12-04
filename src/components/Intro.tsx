import { useRef } from 'react'
import { principles } from '../data/profile'
import { useReveal } from '../lib/motion'
import { Marker } from './Marker'
import { SectionHead } from './SectionHead'

export function Intro() {
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)
  return (
    <section ref={ref} id="approach" tabIndex={-1} className="section wrap" aria-labelledby="approach-h">
      <SectionHead id="approach" title="Approach & philosophy" aside="Introduction" />
      <div className="grid">
        <p id="approach-h" className="intro__statement display" data-reveal>
          I’m Hasti — a designer with a computer-science core. I turn <em>messy information</em> into
          visual systems people understand at a glance, and I care how the work gets{' '}
          <em>built, shared and maintained</em>.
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
        <p className="mono muted" style={{ gridColumn: '1 / -1', marginTop: '2rem' }}>
          <Marker>Draft copy — rewrite in your own voice</Marker>
        </p>
      </div>
    </section>
  )
}
