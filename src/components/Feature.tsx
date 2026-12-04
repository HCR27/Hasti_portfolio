import { ArrowUpRight } from 'lucide-react'
import { useEffect, useRef, type ReactNode } from 'react'
import { Link } from 'react-router'
import { getProject, kindLabel } from '../data/projects'
import { gsap, prefersReducedMotion, useReveal } from '../lib/motion'
import { ProjectArt } from '../visuals/ProjectArt'
import { SectionHead } from './SectionHead'

interface Props {
  id: string
  title: string
  headline: ReactNode
  copy: string
  capabilities: string[]
  slug: string
  dark?: boolean
  flip?: boolean
  children?: ReactNode
}

/** A discipline chapter: point of view on the left, a featured case study on the right. */
export function Feature({ id, title, headline, copy, capabilities, slug, dark, flip, children }: Props) {
  const ref = useRef<HTMLElement>(null)
  const p = getProject(slug)!
  useReveal(ref)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.frame--main svg', { scale: 1.12 }, {
        scale: 1,
        ease: 'none',
        scrollTrigger: { trigger: '.frame--main', start: 'top bottom', end: 'bottom center', scrub: true },
      })
      gsap.from('.frame--main', {
        clipPath: 'inset(12% 8% 12% 8%)',
        duration: 1.4,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.frame--main', start: 'top 85%', once: true },
      })
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} id={id} tabIndex={-1} className={`section ${dark ? 'section--ink' : ''}`} aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <SectionHead id={id} title={title} aside={kindLabel[p.kind]} />
        <div className={`grid feature ${flip ? 'feature--flip' : ''}`}>
          <div className="feature__text">
            <h2 id={`${id}-h`} className="feature__title display" data-reveal>{headline}</h2>
            <p className="feature__copy" data-reveal>{copy}</p>
            <ul className="feature__list" data-reveal>
              {capabilities.map((c, i) => (
                <li key={c}><span>{c}</span><span className="mono muted">{String(i + 1).padStart(2, '0')}</span></li>
              ))}
            </ul>
            <Link to={`/work/${p.slug}`} className="pill" data-reveal>
              Read the case study <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="feature__media">
            {/* Duplicate of the "Read the case study" link — hidden from AT and the tab order. */}
            <Link to={`/work/${p.slug}`} aria-hidden="true" tabIndex={-1}>
              <figure>
                <div className="frame frame--main">
                  <ProjectArt slug={p.slug} title={p.title} />
                </div>
                <figcaption className="frame__cap mono">
                  <span>{p.index} — {p.title}</span>
                  <span className="muted">{p.client}</span>
                </figcaption>
              </figure>
            </Link>
            {children}
          </div>
        </div>
      </div>
    </section>
  )
}
