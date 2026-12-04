import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/motion'

// Three shapes drawn with the same four-curve structure, so GSAP can morph between them.
const SHAPES = [
  'M100,50 C127.6,50 150,72.4 150,100 C150,127.6 127.6,150 100,150 C72.4,150 50,127.6 50,100 C50,72.4 72.4,50 100,50 Z',
  'M100,56 C144,56 144,56 144,100 C144,144 144,144 100,144 C56,144 56,144 56,100 C56,56 56,56 100,56 Z',
  'M100,42 C112,74 126,88 158,100 C126,112 112,126 100,158 C88,126 74,112 42,100 C74,88 88,74 100,42 Z',
]

/** Hero motion graphic: a morphing shape inside a rotating ring of words. */
export function HeroMark() {
  const shape = useRef<SVGPathElement>(null)

  useEffect(() => {
    if (!shape.current || prefersReducedMotion()) return
    const tl = gsap.timeline({ repeat: -1, defaults: { duration: 1.4, ease: 'expo.inOut' } })
    ;[1, 2, 0].forEach((i, n) => {
      tl.to(shape.current, { attr: { d: SHAPES[i] }, rotation: (n + 1) * 90, svgOrigin: '100 100' }, '+=1.1')
    })
    return () => {
      tl.kill()
    }
  }, [])

  return (
    <div className="hero__dot" aria-hidden="true">
      <svg viewBox="0 0 200 200" className="mark">
        <defs>
          <path id="mark-ring" d="M100,100 m-86,0 a86,86 0 1,1 172,0 a86,86 0 1,1 -172,0" />
        </defs>
        <g className="mark__ring">
          <text>
            <textPath href="#mark-ring" textLength="535">
              BRANDING · SOCIAL · UI/UX · TYPOGRAPHY · PRINT ·
            </textPath>
          </text>
        </g>
        <circle cx="100" cy="100" r="68" className="mark__orbit" />
        <g className="mark__sat">
          <circle cx="100" cy="32" r="5" />
        </g>
        <path ref={shape} d={SHAPES[0]} className="mark__shape" />
      </svg>
    </div>
  )
}
