import { Contact } from '../components/Contact'
import { Experience } from '../components/Experience'
import { Feature } from '../components/Feature'
import { Hero } from '../components/Hero'
import { Intro } from '../components/Intro'
import { Skills } from '../components/Skills'
import { TypePlayground } from '../components/TypePlayground'
import { WorkIndex } from '../components/WorkIndex'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export default function Home() {
  useDocumentTitle()
  return (
    <>
      <Hero />
      <Intro />
      <WorkIndex />
      <Feature
        id="brand"
        title="Brand identity & systems"
        slug="monsoon-market"
        headline={<>Brands as <em>systems</em>, not logos.</>}
        copy="An identity has to survive a 5 cm price tag, a 3 m banner and a volunteer with a template. I design the rules — grid, colour logic, voice and edge cases — so the brand stays itself everywhere."
        capabilities={['Positioning & naming', 'Logo & wordmark systems', 'Colour and type architecture', 'Guidelines & templates']}
      />
      <Feature
        id="social"
        title="Social campaigns & content strategy"
        slug="slow-scroll"
        dark
        flip
        headline={<>Stop the thumb. <em>Earn</em> the save.</>}
        copy="Platform-native content built on a plan: one message architecture, a format system for every placement, and KPIs that measure value — saves and shares — rather than vanity."
        capabilities={['Campaign & content calendars', 'Reels and Stories storyboards', 'Template kits for teams', 'Accessibility: captions & alt text']}
      />
      <Feature
        id="advertising"
        title="Advertising & marketing creative"
        slug="hold-the-line"
        headline={<>One insight. <em>Every</em> format.</>}
        copy="Campaigns start with a single human truth. From there, one master layout adapts across out-of-home, packaging and social without losing its tension."
        capabilities={['Campaign concepts & key visuals', 'Bilingual headline systems', 'OOH, print & packaging', 'Multi-ratio adaptation']}
      />
      <Feature
        id="typography"
        title="Typography & editorial design"
        slug="two-scripts"
        flip
        headline={<>Type is the <em>voice</em> you see.</>}
        copy="Editorial thinking — hierarchy, rhythm and restraint — applied to zines, specimens and interfaces. I’m especially interested in setting Gujarati and Latin with equal authority."
        capabilities={['Editorial layout & grids', 'Type pairing & scales', 'Multi-script typography', 'Specimens & publications']}
      />
      <Feature
        id="motion"
        title="Motion graphics & digital experiments"
        slug="variable-weather"
        dark
        headline={<>Motion that <em>explains</em>.</>}
        copy="Every animation on this site has a job: reveal hierarchy, show cause and effect, or invite play. Try it — drag the sliders below. Everything here respects reduced-motion settings."
        capabilities={['Kinetic typography', 'Interaction prototypes', 'Scroll storytelling', 'Reduced-motion fallbacks']}
      >
        <div style={{ marginTop: 'var(--gut)' }}>
          <TypePlayground />
        </div>
      </Feature>
      <Experience />
      <Skills />
      <Contact />
    </>
  )
}
