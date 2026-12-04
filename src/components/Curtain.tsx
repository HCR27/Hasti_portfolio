import { useEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion } from '../lib/motion'

/** Short opening transition: an ink panel with the monogram lifts away. Skipped for reduced motion. */
export function Curtain() {
  const ref = useRef<HTMLDivElement>(null)
  const [done, setDone] = useState(prefersReducedMotion)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const tl = gsap.timeline({ onComplete: () => setDone(true) })
    tl.from(el.querySelectorAll('.curtain__ch'), { yPercent: 110, duration: 0.7, stagger: 0.06, ease: 'expo.out' })
      .to(el.querySelector('.curtain__line'), { scaleX: 1, duration: 0.6, ease: 'expo.inOut' }, 0.15)
      .to(el.querySelectorAll('.curtain__ch'), { yPercent: -110, duration: 0.5, stagger: 0.04, ease: 'expo.in' }, 0.85)
      .to(el, { clipPath: 'inset(0 0 100% 0)', duration: 0.9, ease: 'expo.inOut' }, 1.05)
    return () => {
      tl.kill()
    }
  }, [])

  if (done) return null
  return (
    <div ref={ref} className="curtain" aria-hidden="true">
      <span className="curtain__mark">
        <span className="curtain__ch">H</span>
        <span className="curtain__ch curtain__ch--it">D</span>
      </span>
      <span className="curtain__line" />
    </div>
  )
}
