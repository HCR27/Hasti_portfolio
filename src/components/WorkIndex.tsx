import { ArrowRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { disciplineLabel, kindLabel, projects } from '../data/projects'
import { gsap, prefersReducedMotion, useReveal } from '../lib/motion'
import { ProjectArt } from '../visuals/ProjectArt'
import { SectionHead } from './SectionHead'

/** Editorial index with a cursor-following preview (desktop) and inline thumbnails (touch). */
export function WorkIndex() {
  const ref = useRef<HTMLElement>(null)
  const preview = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState<string | null>(null)
  useReveal(ref)

  useEffect(() => {
    const el = preview.current
    if (!el || window.matchMedia('(hover: none)').matches) return
    const reduced = prefersReducedMotion()
    const xTo = gsap.quickTo(el, 'x', { duration: reduced ? 0 : 0.6, ease: 'power3' })
    const yTo = gsap.quickTo(el, 'y', { duration: reduced ? 0 : 0.6, ease: 'power3' })
    const move = (e: PointerEvent) => {
      xTo(e.clientX + 24)
      yTo(e.clientY - el.offsetHeight / 2)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  useEffect(() => {
    const el = preview.current
    if (!el) return
    gsap.to(el, { opacity: active ? 1 : 0, scale: active ? 1 : 0.85, duration: prefersReducedMotion() ? 0 : 0.45, ease: 'expo.out' })
  }, [active])

  const current = projects.find((p) => p.slug === active)

  return (
    <section ref={ref} id="work" tabIndex={-1} className="section wrap" aria-labelledby="work-h">
      <SectionHead id="work" title="Selected work" aside={`${projects.length} case studies`} />
      <h2 id="work-h" className="display" style={{ fontSize: 'clamp(2.6rem, 1rem + 5vw, 7rem)', marginBottom: '3rem', maxWidth: '14ch' }} data-reveal>
        Case studies, <em>not</em> a gallery.
      </h2>
      <ul className="index-list" onPointerLeave={() => setActive(null)}>
        {projects.map((p) => (
          <li key={p.slug}>
            <Link
              to={`/work/${p.slug}`}
              className="index-row"
              onPointerEnter={() => setActive(p.slug)}
              onFocus={() => setActive(null)}
              data-reveal
            >
              <span className="mono muted">{p.index}</span>
              <span className="index-row__title">{p.title}</span>
              <span className="index-row__disc mono">{disciplineLabel[p.discipline]}</span>
              <span className="index-row__kind mono muted">{kindLabel[p.kind]}</span>
              <ArrowRight className="arrow" size={22} aria-hidden="true" />
              <span className="index-row__thumb" aria-hidden="true">
                <ProjectArt slug={p.slug} title={p.title} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div ref={preview} className="preview" aria-hidden="true">
        {current && <ProjectArt slug={current.slug} title={current.title} />}
      </div>
    </section>
  )
}
