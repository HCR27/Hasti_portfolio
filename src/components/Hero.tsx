import { ArrowDown } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { profile } from '../data/profile'
import { gsap, prefersReducedMotion, scrollToTarget } from '../lib/motion'

const split = (word: string) =>
  [...word].map((c, i) => (
    <span className="ch" key={i}>
      {c}
    </span>
  ))

/**
 * Signature hero: the name is set in a variable serif whose weight and softness
 * follow the pointer — the identity literally responds to the viewer.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const chars = Array.from(el.querySelectorAll<HTMLElement>('.ch'))
    const reduced = prefersReducedMotion()

    const ctx = gsap.context(() => {
      if (reduced) return
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.from(chars, { yPercent: 110, duration: 1.4, stagger: 0.035, delay: 0.15 })
        .from('.hero__dot', { scale: 0, duration: 1.2 }, 0.6)
        .from('.hero__meta > *', { y: 24, opacity: 0, duration: 1, stagger: 0.08 }, 0.8)
      gsap.to('.hero__dot', {
        yPercent: 220,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.hero__name', {
        yPercent: -12,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, el)

    if (reduced || window.matchMedia('(hover: none)').matches) return () => ctx.revert()

    // Pointer-reactive variable axes. Only font-variation-settings is written each frame.
    let px = -9999
    let py = -9999
    let raf = 0
    const state = chars.map(() => ({ w: 300, s: 0 }))
    // Cache glyph centres (page coordinates) so the frame loop never forces layout.
    let centres: { x: number; y: number }[] = []
    const measure = () => {
      centres = chars.map((c) => {
        const r = c.getBoundingClientRect()
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 + window.scrollY }
      })
    }
    measure()
    const settle = window.setTimeout(measure, 2200) // after the entrance animation
    window.addEventListener('resize', measure)
    const onMove = (e: PointerEvent) => {
      px = e.clientX
      py = e.clientY
    }
    const onLeave = () => {
      px = -9999
      py = -9999
    }
    const loop = () => {
      const vw = window.innerWidth
      chars.forEach((c, i) => {
        const d = Math.hypot(px - centres[i].x, py - (centres[i].y - window.scrollY))
        const t = Math.max(0, 1 - d / (vw * 0.28))
        const target = 300 + t * 600
        const soft = Math.max(0, Math.min(100, (px / vw) * 100))
        state[i].w += (target - state[i].w) * 0.12
        state[i].s += (soft - state[i].s) * 0.08
        c.style.fontVariationSettings = `'wght' ${state[i].w.toFixed(1)}, 'opsz' 144, 'SOFT' ${state[i].s.toFixed(0)}`
      })
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    // Pause the loop when the hero is off-screen.
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf)
      if (entry.isIntersecting) {
        measure()
        raf = requestAnimationFrame(loop)
      }
    })
    io.observe(el)

    return () => {
      ctx.revert()
      io.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('resize', measure)
      window.clearTimeout(settle)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <section ref={root} className="hero wrap" aria-labelledby="hero-title">
      <h1 id="hero-title" className="hero__name" aria-label={`${profile.name}, ${profile.role}`}>
        <span className="row" aria-hidden="true">{split('Hasti')}</span>
        <span className="row" aria-hidden="true">{split('Dhameliya')}</span>
      </h1>
      <span className="hero__dot" aria-hidden="true" />
      <div className="hero__meta grid">
        <p className="hero__statement">{profile.statement}</p>
        <p className="mono">
          {profile.role}
          <br />
          <span className="muted">{profile.location}</span>
        </p>
        <div className="mono">
          <p><span className="status-dot" aria-hidden="true" />{profile.availability}</p>
          <a
            href="#approach"
            className="link"
            onClick={(e) => {
              e.preventDefault()
              scrollToTarget('#approach')
            }}
          >
            Scroll to begin <ArrowDown size={12} aria-hidden="true" style={{ display: 'inline' }} />
          </a>
        </div>
      </div>
    </section>
  )
}
