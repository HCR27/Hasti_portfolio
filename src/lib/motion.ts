import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { useEffect, useState } from 'react'

gsap.registerPlugin(ScrollTrigger)

export { gsap, ScrollTrigger }

const query = '(prefers-reduced-motion: reduce)'

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia(query).matches

export function useReducedMotion() {
  const [reduced, setReduced] = useState(prefersReducedMotion)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setReduced(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return reduced
}

let lenis: Lenis | null = null

/** Smooth scrolling synced to GSAP's ticker. Skipped entirely for reduced motion. */
export function useSmoothScroll() {
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced) return
    lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.9 })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis?.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis?.destroy()
      lenis = null
    }
  }, [reduced])
}

export function scrollToTarget(target: string | HTMLElement | number, immediate = false) {
  if (lenis) {
    lenis.scrollTo(target, { offset: 0, immediate, duration: 1.2 })
    return
  }
  if (typeof target === 'number') window.scrollTo({ top: target, behavior: 'auto' })
  else {
    const el = typeof target === 'string' ? document.querySelector(target) : target
    el?.scrollIntoView({ behavior: immediate || prefersReducedMotion() ? 'auto' : 'smooth' })
  }
}

/** Reveal any [data-reveal] descendants of `root` as they scroll into view. */
export function useReveal(root: React.RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useEffect(() => {
    const el = root.current
    if (!el || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      // Large headings rise out of a mask; dark sections open from a rounded inset.
      gsap.utils.toArray<HTMLElement>('.display[data-reveal]').forEach((node) => {
        gsap.from(node, {
          yPercent: 40,
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 1.4,
          ease: 'expo.out',
          clearProps: 'clipPath',
          scrollTrigger: { trigger: node, start: 'top 90%', once: true },
        })
      })
      if (el.classList.contains('section--ink')) {
        gsap.fromTo(
          el,
          { clipPath: 'inset(4% 3% 0% 3% round 2.5rem)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 0rem)',
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 25%', scrub: 0.6 },
          },
        )
      }
      gsap.utils.toArray<HTMLElement>('[data-reveal]:not(.display)').forEach((node) => {
        gsap.from(node, {
          y: node.dataset.reveal === 'line' ? '105%' : 40,
          opacity: node.dataset.reveal === 'line' ? 1 : 0,
          duration: 1.1,
          ease: 'expo.out',
          scrollTrigger: { trigger: node, start: 'top 88%', once: true },
        })
      })
    }, el)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

export function setScrollLocked(locked: boolean) {
  document.documentElement.style.overflow = locked ? 'hidden' : ''
  if (locked) lenis?.stop()
  else lenis?.start()
}
