import { ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import { profile } from '../data/profile'
import { useReveal } from '../lib/motion'
import { SectionHead } from './SectionHead'

export function Contact() {
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)

  return (
    <section ref={ref} id="contact" tabIndex={-1} className="section wrap" aria-labelledby="contact-h">
      <SectionHead id="contact" title="Contact" aside={profile.availability} />
      <h2 id="contact-h" className="contact__big display" data-reveal>
        Let’s make<br /><em>something clear.</em>
      </h2>
      <a className="contact__mail link" href={`mailto:${profile.email}`} data-reveal>{profile.email}</a>

      <ul className="contact__links" aria-label="Profiles">
        {profile.links.map((l) => (
          <li key={l.label} data-reveal>
            <a href={l.href} target="_blank" rel="noopener noreferrer">
              <span>{l.label}</span>
              <ArrowUpRight size={28} aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
