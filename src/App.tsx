import { lazy, Suspense, useEffect, useRef } from 'react'
import { BrowserRouter, MemoryRouter, Route, Routes, useLocation } from 'react-router'
import { Curtain } from './components/Curtain'
import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import { ScrollProgress } from './components/ScrollProgress'
import { gsap, prefersReducedMotion, scrollToTarget, ScrollTrigger, useSmoothScroll } from './lib/motion'
import Home from './pages/Home'

const NotFound = lazy(() => import('./pages/NotFound'))

function Shell() {
  useSmoothScroll()
  const location = useLocation()
  const main = useRef<HTMLElement>(null)

  // Route changes: fade the page in, restore scroll, re-measure ScrollTriggers.
  useEffect(() => {
    const target = (location.state as { scrollTo?: string } | null)?.scrollTo
    scrollToTarget(0, true)
    const el = main.current
    if (el && !prefersReducedMotion()) {
      gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: 'power2.out' })
    }
    const t = window.setTimeout(() => {
      ScrollTrigger.refresh()
      if (target) {
        scrollToTarget(`#${target}`, true)
        document.getElementById(target)?.focus({ preventScroll: true })
      } else if (location.pathname !== '/') {
        main.current?.querySelector<HTMLElement>('h1')?.setAttribute('tabindex', '-1')
        main.current?.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true })
      }
    }, 80)
    return () => window.clearTimeout(t)
  }, [location.pathname, location.state])

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Curtain />
      <ScrollProgress />
      <Nav />
      <main id="main" ref={main} tabIndex={-1}>
        <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  // VITE_ROUTER=memory is for embedded previews (sandboxed frames without real URLs).
  if (import.meta.env.VITE_ROUTER === 'memory') {
    return (
      <MemoryRouter>
        <Shell />
      </MemoryRouter>
    )
  }
  const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'
  return (
    <BrowserRouter basename={basename}>
      <Shell />
    </BrowserRouter>
  )
}
