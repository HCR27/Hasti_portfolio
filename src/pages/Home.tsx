import { Contact } from '../components/Contact'
import { Experience } from '../components/Experience'
import { Gallery } from '../components/Gallery'
import { designs } from '../data/gallery'
import { Hero } from '../components/Hero'
import { Intro } from '../components/Intro'
import { Marquee } from '../components/Marquee'
import { Process } from '../components/Process'
import { Services } from '../components/Services'
import { Skills } from '../components/Skills'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export default function Home() {
  useDocumentTitle()
  return (
    <>
      <Hero />
      <Intro />
      <Services />
      <Marquee />
      <Process />
      {designs.length > 0 && <Gallery />}
      <Experience />
      <Skills />
      <Contact />
    </>
  )
}
