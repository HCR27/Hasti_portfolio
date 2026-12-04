import { ArrowLeft, ArrowRight, Info } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link, useParams } from 'react-router'
import { Marker } from '../components/Marker'
import { disciplineLabel, getProject, kindLabel, projects, type Project } from '../data/projects'
import { gsap, prefersReducedMotion, useReveal } from '../lib/motion'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { ProjectArt } from '../visuals/ProjectArt'
import NotFound from './NotFound'

const notices: Record<Project['kind'], string> = {
  concept:
    'The client is fictional and the brief was written to practise a real-world problem. Research items describe the approach; no results are claimed.',
  real: 'Only facts stated on my résumé are included; supporting visuals use illustrative data, never real patient or financial information.',
  experiment: 'Built into this site — try it on the homepage.',
}

function Chapter({ n, label, children }: { n: string; label: string; children: React.ReactNode }) {
  return (
    <section className="chapter" data-reveal aria-labelledby={`ch-${n}`}>
      <h2 id={`ch-${n}`} className="chapter__label mono">
        <span className="muted">{n} </span>{label}
      </h2>
      <div className="chapter__body">{children}</div>
    </section>
  )
}

export default function CaseStudy() {
  const { slug } = useParams()
  const p = getProject(slug)
  const ref = useRef<HTMLElement>(null)
  useDocumentTitle(p?.title)
  useReveal(ref, [slug])

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.case-hero .mask > span', { yPercent: 110, duration: 1.3, ease: 'expo.out', stagger: 0.08 })
      gsap.from('.case-art', { clipPath: 'inset(10% 10% 10% 10%)', duration: 1.6, ease: 'expo.out', delay: 0.2 })
    }, el)
    return () => ctx.revert()
    // Re-run when navigating between case studies (the component is reused).
  }, [slug])

  if (!p) return <NotFound />
  const i = projects.indexOf(p)
  const next = projects[(i + 1) % projects.length]

  return (
    <article ref={ref} key={p.slug}>
      <header className="case-hero wrap">
        <Link to="/" state={{ scrollTo: 'work' }} className="mono link">
          <ArrowLeft size={12} aria-hidden="true" style={{ display: 'inline' }} /> All work
        </Link>
        <h1 className="case-hero__title display">
          <span className="mask"><span>{p.title}</span></span>
        </h1>
        <div className="grid">
          <p className="case-hero__tag lede">{p.tagline}</p>
        </div>
        <div className="notice" role="note">
          <Info size={18} aria-hidden="true" />
          <p><strong>{kindLabel[p.kind]}.</strong> {notices[p.kind]}</p>
        </div>
        <dl className="meta-table">
          <div><dt className="mono muted">Client</dt><dd>{p.client}</dd></div>
          <div><dt className="mono muted">Discipline</dt><dd>{disciplineLabel[p.discipline]}</dd></div>
          <div><dt className="mono muted">Year</dt><dd>{p.year}</dd></div>
          <div><dt className="mono muted">Tools</dt><dd>{p.tools.join(', ')} {p.toolsUnverified && <Marker />}</dd></div>
        </dl>
      </header>

      <div className="wrap">
        <figure>
          <div className="case-art">
            {p.images?.length ? (
              <img src={p.images[0].src} alt={p.images[0].alt} loading="eager" decoding="async" />
            ) : (
              <ProjectArt slug={p.slug} title={p.title} />
            )}
          </div>
          <figcaption className="frame__cap mono muted">
            <span>Fig. 1 — {p.title}</span>
            <span>
              {p.images?.length ? 'Final artwork' : 'Illustrative artwork generated in code'}{' '}
              {!p.images?.length && <Marker>Replace with real exports</Marker>}
            </span>
          </figcaption>
        </figure>

        <div style={{ marginTop: 'clamp(4rem, 9vw, 8rem)' }}>
          <Chapter n="01" label="Overview"><p className="lede">{p.overview}</p></Chapter>
          <Chapter n="02" label="Business challenge"><p>{p.challenge}</p></Chapter>
          <Chapter n="03" label="Target audience">
            <ul className="bullets">
              {p.audience.map((a, k) => <li key={a}><span className="mono muted">{String(k + 1).padStart(2, '0')}</span>{a}</li>)}
            </ul>
          </Chapter>
          <Chapter n="04" label="Creative strategy"><p className="lede">{p.strategy}</p></Chapter>
          <Chapter n="05" label={p.kind === 'concept' ? 'Research & inspiration (approach)' : 'Research & inspiration'}>
            <ul className="bullets">
              {p.research.map((r, k) => <li key={r}><span className="mono muted">{String(k + 1).padStart(2, '0')}</span>{r}</li>)}
            </ul>
          </Chapter>
          <Chapter n="06" label="Design process">
            <ol className="steps">
              {p.process.map((s, k) => (
                <li key={s.title}>
                  <span className="mono muted">Step {k + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </Chapter>
          <Chapter n="07" label="Visual execution">
            <ul className="bullets">
              {p.execution.map((x, k) => <li key={x}><span className="mono muted">{String(k + 1).padStart(2, '0')}</span>{x}</li>)}
            </ul>
          </Chapter>
          <Chapter n="08" label="Tools & technologies">
            <ul className="tags">{p.tools.map((t) => <li key={t}>{t}</li>)}</ul>
            {p.toolsUnverified && <Marker>Confirm which tools were used</Marker>}
          </Chapter>
          <Chapter n="09" label="Final deliverables">
            <ul className="tags">{p.deliverables.map((t) => <li key={t}>{t}</li>)}</ul>
          </Chapter>
          <Chapter n="10" label="Outcomes">
            {p.outcomes.length ? (
              <ul className="bullets">
                {p.outcomes.map((o, k) => <li key={o}><span className="mono muted">{String(k + 1).padStart(2, '0')}</span>{o}</li>)}
              </ul>
            ) : (
              <p>
                {p.kind === 'concept'
                  ? 'This is a concept, so there are no real-world results to report. Success would be measured by the KPIs defined in the strategy.'
                  : 'No measured outcomes yet.'}
              </p>
            )}
            {p.toConfirm && (
              <div>
                <Marker>Details to add</Marker>
                <ul className="bullets">
                  {p.toConfirm.map((t) => <li key={t}><span className="mono muted">—</span>{t}</li>)}
                </ul>
              </div>
            )}
          </Chapter>
        </div>

        <Link to={`/work/${next.slug}`} className="next">
          <span className="mono muted">Next case study <ArrowRight size={12} aria-hidden="true" style={{ display: 'inline' }} /></span>
          <span className="next__title display" style={{ display: 'block' }}>{next.title}</span>
        </Link>
      </div>
    </article>
  )
}
