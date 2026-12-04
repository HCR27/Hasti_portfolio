import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { profile } from '../data/profile'
import { sections } from '../data/sections'
import { gsap, prefersReducedMotion, scrollToTarget, setScrollLocked } from '../lib/motion'
import { Clock } from './Clock'

export function Nav() {
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const location = useLocation()
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)

  // Hide the bar while reading downwards; bring it back on any upward scroll.
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 8)
      if (y <= 200) setHidden(false)
      else if (y > last + 4) setHidden(true)
      else if (y < last - 4) setHidden(false)
      else return // ignore tiny movements; keep `last` as the reference point
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Open / close animation
  useEffect(() => {
    const el = menuRef.current
    if (!el) return
    const reduced = prefersReducedMotion()
    const links = el.querySelectorAll('.menu__list li')
    if (open) {
      gsap.set(el, { visibility: 'visible' })
      gsap.to(el, { clipPath: 'inset(0 0 0% 0)', duration: reduced ? 0 : 0.8, ease: 'expo.inOut' })
      if (!reduced) gsap.fromTo(links, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.035, duration: 0.8, ease: 'expo.out', delay: 0.25 })
      setScrollLocked(true)
      el.querySelector<HTMLElement>('a, button')?.focus()
    } else {
      gsap.to(el, {
        clipPath: 'inset(0 0 100% 0)',
        duration: reduced ? 0 : 0.6,
        ease: 'expo.inOut',
        onComplete: () => { gsap.set(el, { visibility: 'hidden' }) },
      })
      setScrollLocked(false)
    }
  }, [open])

  // Escape + focus trap
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
      if (e.key === 'Tab' && menuRef.current) {
        const f = menuRef.current.querySelectorAll<HTMLElement>('a, button')
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const go = useCallback(
    (id: string) => (e: React.MouseEvent) => {
      e.preventDefault()
      setOpen(false)
      if (location.pathname !== '/') {
        navigate('/', { state: { scrollTo: id } })
      } else {
        window.setTimeout(() => {
          scrollToTarget(`#${id}`)
          document.getElementById(id)?.focus({ preventScroll: true })
        }, prefersReducedMotion() ? 0 : 450)
      }
    },
    [location.pathname, navigate],
  )

  return (
    <>
      <header className={`nav${scrolled ? ' nav--scrolled' : ''}${hidden ? ' nav--hidden' : ''}`} onFocusCapture={() => setHidden(false)}>
        <Link to="/" className="nav__brand" aria-label={`${profile.name} — home`}>
          Hasti <i>Dhameliya</i>
        </Link>
        <span className="nav__clock"><Clock tz={profile.timezone} label="Ahmedabad" /></span>
        <button
          ref={toggleRef}
          className="nav__toggle mono"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen(true)}
        >
          Index <span className="bars" aria-hidden="true" />
        </button>
      </header>

      {/* A div (not <dialog>) so the clip-path open/close animation can run; focus trap + Esc handled above. */}
      <div
        id="site-menu"
        ref={menuRef}
        className="menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site index"
        aria-hidden={!open}
        inert={!open}
      >
        <div className="menu__top">
          <span className="nav__brand">Hasti <i>Dhameliya</i></span>
          <button className="mono nav__toggle" onClick={() => { setOpen(false); toggleRef.current?.focus() }}>
            Close
          </button>
        </div>
        <nav aria-label="Sections">
          <ol className="menu__list">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} onClick={go(s.id)}>
                  <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                  {s.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="menu__foot mono">
          <a className="link" href={`mailto:${profile.email}`}>{profile.email}</a>
          <span>{profile.availability}</span>
        </div>
      </div>
    </>
  )
}
