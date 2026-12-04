import { useEffect, useRef } from 'react'
import { processSteps } from '../data/profile'
import { gsap, prefersReducedMotion, useReveal } from '../lib/motion'
import { SectionHead } from './SectionHead'

/**
 * Horizontal, scroll-pinned story of the four process steps on wide screens.
 * Stacks vertically on narrow screens and with reduced motion.
 */
export function Process() {
  const ref = useRef<HTMLElement>(null)
  const track = useRef<HTMLOListElement>(null)
  useReveal(ref)

  useEffect(() => {
    const el = ref.current
    const tr = track.current
    if (!el || !tr || prefersReducedMotion()) return
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1000px)', () => {
      const distance = () => tr.scrollWidth - tr.clientWidth
      const tween = gsap.to(tr, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: el.querySelector('.process__pin'),
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      })
      const bar = el.querySelector('.process__bar span')
      const st = tween.scrollTrigger
      const sync = () => {
        if (bar && st) gsap.set(bar, { scaleX: st.progress })
      }
      gsap.ticker.add(sync)
      return () => gsap.ticker.remove(sync)
    })
    return () => mm.revert()
  }, [])

  return (
    <section ref={ref} id="process" tabIndex={-1} className="process" aria-labelledby="process-h">
      <div className="process__pin">
        <div className="wrap">
          <SectionHead id="process" title="Process" aside="How I work" />
          <h2 id="process-h" className="display process__title" data-reveal>
            Four steps, <em>no guesswork</em>.
          </h2>
        </div>
        <ol ref={track} className="process__track">
          {processSteps.map((s, i) => (
            <li className="step" key={s.title}>
              <span className="step__no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="step__title"><span className="sr-only">Step {i + 1}: </span>{s.title}</h3>
              <p className="step__body">{s.body}</p>
            </li>
          ))}
        </ol>
        <div className="wrap">
          <div className="process__bar" aria-hidden="true"><span /></div>
        </div>
      </div>
    </section>
  )
}
