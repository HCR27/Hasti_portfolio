import { ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import { services } from '../data/profile'
import { scrollToTarget, useReveal } from '../lib/motion'
import { SectionHead } from './SectionHead'

export function Services() {
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)
  return (
    <section ref={ref} id="services" tabIndex={-1} className="section section--ink" aria-labelledby="services-h">
      <div className="wrap">
        <SectionHead id="services" title="What I do" aside={`${services.length} disciplines`} />
        <h2 id="services-h" className="display services__title" data-reveal>
          Design that is <em>clear</em>, consistent and ready to use.
        </h2>
        <ol className="services">
          {services.map((s, i) => (
            <li className="service" key={s.title} data-reveal>
              <span className="mono service__no">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="service__title">{s.title}</h3>
              <p className="service__body">{s.body}</p>
              <ul className="service__tools" aria-label="Tools">
                {s.tools.map((t) => <li key={t} className="mono">{t}</li>)}
              </ul>
            </li>
          ))}
        </ol>
        <a
          href="#contact"
          className="pill services__cta"
          onClick={(e) => {
            e.preventDefault()
            scrollToTarget('#contact')
          }}
          data-reveal
        >
          Start a project <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
