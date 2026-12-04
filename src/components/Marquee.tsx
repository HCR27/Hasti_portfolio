import { marqueeWords } from '../data/profile'

/** Endless band of tools and disciplines. Decorative: the same words are listed in Capabilities. */
export function Marquee() {
  const row = marqueeWords.map((w) => (
    <span key={w} className="marquee__item">
      {w}
      <span className="marquee__dot" />
    </span>
  ))
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__inner">
        <div className="marquee__row">{row}</div>
        <div className="marquee__row">{row}</div>
      </div>
    </div>
  )
}
