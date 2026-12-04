import { Contact } from '../components/Contact'
import { Experience } from '../components/Experience'
import { Gallery } from '../components/Gallery'
import { Hero } from '../components/Hero'
import { Intro } from '../components/Intro'
import { Skills } from '../components/Skills'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export default function Home() {
  useDocumentTitle()
  return (
    <>
      <Hero />
      <Intro />
      <Gallery />
      <Experience />
      <Skills />
      <Contact />
    </>
  )
}
