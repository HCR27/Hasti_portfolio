/**
 * CASE STUDIES
 *
 * HONESTY RULES FOR THIS FILE
 * - `kind: 'concept'` = self-initiated brief. The client is fictional and is labelled as such
 *   on the site. Never change a concept to 'client' unless the work was really commissioned.
 * - `kind: 'real'` = actual work from Hasti's experience. Only facts from her résumé are stated;
 *   details still to be supplied are listed in `toConfirm`.
 * - `outcomes` must contain ONLY verified results. Leave `[]` until something is measured.
 * - Artwork is generated in code (src/visuals) as original placeholder art. Replace with real
 *   exports by setting `images` (files in /public/work/<slug>/).
 */

export type Discipline = 'brand' | 'social' | 'advertising' | 'typography' | 'motion' | 'product'
export type Kind = 'concept' | 'real' | 'experiment'

export interface ProcessStep {
  title: string
  body: string
}

export interface Project {
  slug: string
  index: string
  title: string
  client: string
  kind: Kind
  discipline: Discipline
  year: string
  tagline: string
  palette: [string, string, string]
  overview: string
  challenge: string
  audience: string[]
  strategy: string
  research: string[]
  process: ProcessStep[]
  execution: string[]
  tools: string[]
  deliverables: string[]
  outcomes: string[]
  toConfirm?: string[]
  /** True when the tools listed are assumptions that Hasti still has to confirm. */
  toolsUnverified?: boolean
  images?: { src: string; alt: string }[]
}

export const disciplineLabel: Record<Discipline, string> = {
  brand: 'Brand identity',
  social: 'Social campaign',
  advertising: 'Advertising',
  typography: 'Typography & editorial',
  motion: 'Motion & experiment',
  product: 'Product & systems',
}

export const kindLabel: Record<Kind, string> = {
  concept: 'Self-initiated concept',
  real: 'Professional work',
  experiment: 'Live experiment',
}

export const projects: Project[] = [
  {
    slug: 'monsoon-market',
    index: '01',
    title: 'Monsoon Market',
    client: 'Fictional — a weekly farmers’ market in Ahmedabad',
    kind: 'concept',
    discipline: 'brand',
    year: '2026',
    tagline: 'An identity system that changes with the weather — and with what’s in season.',
    palette: ['#1f4d3a', '#e9c46a', '#f2efe8'],
    overview:
      'A complete identity for a neighbourhood farmers’ market that runs through the monsoon. The brief: make a small, local market feel as considered as a national grocery brand without losing its warmth.',
    challenge:
      'Local markets compete with quick-commerce apps on convenience and lose. The market’s real advantage — freshness, seasonality, knowing the grower — is invisible in a generic “organic” look. The identity has to make seasonality the brand.',
    audience: [
      'Urban households, 25–45, who order groceries online but want better produce',
      'Growers and vendors who need simple, printable signage',
      'Volunteers producing weekly social posts with minimal design skills',
    ],
    strategy:
      'Turn the calendar into the brand. A fixed wordmark and grid hold the system together, while a “season slot” — a shape, colour and produce illustration — rotates every few weeks. Repeat visitors see the market change; first-time visitors see a confident, consistent brand.',
    research: [
      'Audit plan: photograph signage and packaging at 3–4 existing local markets to map what feels generic',
      'Reference study: seasonal produce calendars for Gujarat; vernacular hand-painted shop signage',
      'Competitive scan: the visual language of quick-commerce grocery apps, to deliberately sit apart from it',
    ],
    process: [
      { title: 'Positioning', body: 'One line to design against: “What’s good this week.” Every asset must answer that question.' },
      { title: 'Wordmark & grid', body: 'A soft, rounded serif wordmark set on a modular grid that scales from a 5 cm price tag to a 3 m banner.' },
      { title: 'Season slot', body: 'A swappable module — rain, mango, monsoon greens, winter roots — each with its own accent colour and pictogram.' },
      { title: 'Templates', body: 'Canva/Figma templates locked to the grid so volunteers can publish weekly without breaking the system.' },
    ],
    execution: [
      'Primary wordmark, monogram and season lockups',
      'Colour system: three fixed neutrals + one rotating seasonal accent',
      'Pictogram set for produce categories',
      'Signage, tote bag, price tags and stall banners',
    ],
    tools: ['Figma', 'Adobe Illustrator', 'Canva (templates)'],
    toolsUnverified: true,
    deliverables: ['Brand guidelines (24 pp.)', 'Logo suite', 'Signage system', 'Social templates', 'Merch mock-ups'],
    outcomes: [],
  },
  {
    slug: 'slow-scroll',
    index: '02',
    title: 'Slow Scroll',
    client: 'Fictional — a digital-wellbeing awareness campaign',
    kind: 'concept',
    discipline: 'social',
    year: '2026',
    tagline: 'A social campaign that asks you to stop scrolling — designed to be the post you stop on.',
    palette: ['#121110', '#ff4a1c', '#f2efe8'],
    overview:
      'A 4-week Instagram and Reels campaign encouraging students to take intentional breaks from their phones during exam season, using the platform’s own grammar against compulsive scrolling.',
    challenge:
      'Wellbeing messages on social media are usually ignored because they look like every other wellness post. The campaign has to win attention in the feed while modelling the calm behaviour it promotes.',
    audience: [
      'University students, 18–24, during exam season',
      'Student councils and placement cells who could reshare the content',
    ],
    strategy:
      'Pattern interruption. In a feed of saturated, busy content, the campaign uses near-empty frames, large type and long pauses. Each post contains one instruction that takes under 60 seconds to do offline. The profile grid itself forms a larger message when viewed as a whole.',
    research: [
      'Content audit plan: 50 top-performing wellbeing posts, tagged by format, hook and visual density',
      'Platform guidance: Instagram/Meta creative best practices for Reels — hook in the first seconds, sound-off legibility, safe zones',
      'Student pulse survey (to run): when and why they open apps during study sessions',
    ],
    process: [
      { title: 'Message architecture', body: 'One campaign line, four weekly themes (Breathe, Look up, Walk, Sleep) and twelve single-action prompts.' },
      { title: 'Format system', body: 'Static, carousel, Story and Reel templates sharing one type scale and a strict two-colour rule.' },
      { title: 'Grid choreography', body: 'Posts planned in sets of three so the profile grid spells out the campaign line.' },
      { title: 'Measurement plan', body: 'Saves and shares (not likes) as primary KPIs; a Story poll each week to gather self-reported behaviour.' },
    ],
    execution: [
      '12 feed posts, 8 Stories, 4 Reels storyboards',
      'Sound-off caption system and accessibility alt-text guide',
      'Partner toolkit for student bodies to reshare',
    ],
    tools: ['Figma', 'Adobe Photoshop', 'Adobe After Effects', 'Meta Business Suite (planning)'],
    toolsUnverified: true,
    deliverables: ['Content calendar', 'Template kit', 'Reels storyboards', 'KPI framework'],
    outcomes: [],
  },
  {
    slug: 'hold-the-line',
    index: '03',
    title: 'Hold the Line',
    client: 'Fictional — “Patang & Co.”, a kite-string maker',
    kind: 'concept',
    discipline: 'advertising',
    year: '2026',
    tagline: 'An Uttarayan campaign about the people on the other end of the string.',
    palette: ['#0f3b66', '#ff4a1c', '#f7d046'],
    overview:
      'A festival campaign for a fictional kite-string brand around Uttarayan, Gujarat’s kite festival — repositioning the product from “sharpest string” to “safest celebration”.',
    challenge:
      'Kite-string advertising traditionally celebrates cutting other kites. Sharp and glass-coated strings are a well-documented danger to birds and people. The brand needs to keep the thrill of the festival while owning responsibility.',
    audience: [
      'Families in Gujarat buying kites and string for Uttarayan',
      'Young adults who share festival content on social media',
    ],
    strategy:
      'Shift the hero from the kite to the hands. “Hold the line” is both a kite-flying instruction and a promise — to fly safely, and for the brand to stand by safer materials. Bold, sun-bleached colour and diagonal compositions capture the energy of the rooftops.',
    research: [
      'Cultural study: the rituals, food, music and rooftop culture of Uttarayan',
      'Public information on bird and road injuries during the festival, used to frame — not exaggerate — the message',
      'Visual references: Indian matchbox and kite-label graphics; Swiss poster diagonals',
    ],
    process: [
      { title: 'Insight', body: 'Everyone remembers who taught them to hold the string. The campaign celebrates that hand-to-hand moment.' },
      { title: 'Key visual', body: 'Diagonal string lines crossing the frame, cropped kites and hand-lettered Gujarati headlines paired with English.' },
      { title: 'Media mapping', body: 'OOH on flyover pillars, rooftop-facing hoardings, packaging, and a short-form video series.' },
      { title: 'Adaptation', body: 'One master layout adapted to 9:16, 1:1, 4:5 and landscape without losing the diagonal tension.' },
    ],
    execution: [
      'Three hero posters and a bilingual headline system',
      'Packaging refresh for string spools',
      'Social cut-downs and a 15-second video storyboard',
    ],
    tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Figma'],
    toolsUnverified: true,
    deliverables: ['Campaign key visual', 'OOH set', 'Packaging', 'Social adaptations'],
    outcomes: [],
  },
  {
    slug: 'two-scripts',
    index: '04',
    title: 'Two Scripts, One Voice',
    client: 'Self-initiated — bilingual type specimen',
    kind: 'concept',
    discipline: 'typography',
    year: '2026',
    tagline: 'An editorial specimen pairing Gujarati and Latin type so neither feels like a translation.',
    palette: ['#f2efe8', '#121110', '#ff4a1c'],
    overview:
      'A 32-page specimen zine exploring how Gujarati and Latin typefaces can share a page with equal authority — for brands, publishers and interfaces that work in both scripts.',
    challenge:
      'In bilingual layouts the second script is usually an afterthought: mismatched weights, colliding baselines and uneven colour. The specimen sets out practical pairing rules designers can reuse.',
    audience: [
      'Designers working on Indian bilingual brands and publications',
      'Product teams localising interfaces into Gujarati',
    ],
    strategy:
      'Treat pairing as a system, not a font choice. Compare x-height to headline height, stroke contrast and texture; then lock a shared baseline grid and a type scale both scripts can follow.',
    research: [
      'Study of open-source Gujarati families (e.g. Noto Serif/Sans Gujarati) and their Latin companions',
      'Reading: script-specific typography guidance from Google Fonts Knowledge',
      'Collection of bilingual signage photographed around Ahmedabad',
    ],
    process: [
      { title: 'Metrics', body: 'Measure and visualise each family’s proportions to find natural partners.' },
      { title: 'Grid', body: 'A 12-column grid with a shared 8 pt baseline; Gujarati set optically larger to match colour.' },
      { title: 'Editorial spreads', body: 'Poems, signage and UI strings set in both scripts to test real-world text.' },
      { title: 'Rules', body: 'Ten one-line pairing rules printed on the back cover as a reusable cheat sheet.' },
    ],
    execution: ['32-page zine', 'Pairing poster series', 'Web specimen with live type controls'],
    tools: ['Adobe InDesign', 'Figma', 'Google Fonts'],
    toolsUnverified: true,
    deliverables: ['Print zine', 'Poster set', 'Interactive web specimen'],
    outcomes: [],
  },
  {
    slug: 'ledger',
    index: '05',
    title: 'Ledger',
    client: 'Care Physiotherapy',
    kind: 'real',
    discipline: 'product',
    year: '2024—25',
    tagline: 'Redesigning a clinic’s payment-tracking system so the numbers could be trusted.',
    palette: ['#e6ecef', '#123a4a', '#ff4a1c'],
    overview:
      'While working as Administrative Executive at Care Physiotherapy, I redesigned how the clinic tracked payments — the system behind daily billing, cash handling and reconciliation.',
    challenge:
      'Payment information was handled daily alongside appointments and patient records. Reporting needed to be accurate and quick to produce, and records had to stay confidential.',
    audience: ['The clinic head, who relied on financial reports', 'Front-desk staff recording payments daily'],
    strategy:
      'Design the record structure around the questions the clinic head asks, and make the daily entry flow fast enough that it is always done the same way.',
    research: ['Hands-on: I ran billing, cash handling and reconciliation myself, every working day'],
    process: [
      { title: 'Understand', body: 'Mapped the daily flow from appointment to payment to report.' },
      { title: 'Restructure', body: 'Redesigned the payment-tracking structure. (Add the specifics: fields, categories, tools.)' },
      { title: 'Operate', body: 'Used the system daily and refined it alongside scheduling and records work.' },
    ],
    execution: ['Redesigned payment-tracking system', 'Daily reconciliation routine'],
    tools: ['Microsoft Excel', 'Google Forms'],
    toolsUnverified: true,
    deliverables: ['Payment-tracking system', 'Financial reporting'],
    outcomes: [
      'Improved the accuracy and efficiency of financial reporting (résumé)',
      '100% accuracy in reconciliations while managing daily transactions (résumé)',
    ],
    toConfirm: [
      'Which tools the system was built in (Excel / Google Forms / other)',
      'Before/after screenshots with patient and financial data removed',
      'Any measurable change (time per report, errors caught)',
    ],
  },
  {
    slug: 'variable-weather',
    index: '06',
    title: 'Variable Weather',
    client: 'Self-initiated — built for this portfolio',
    kind: 'experiment',
    discipline: 'motion',
    year: '2026',
    tagline: 'Type that responds to you. A study in variable fonts and interaction.',
    palette: ['#121110', '#f2efe8', '#ff4a1c'],
    overview:
      'A live experiment on this site: the name on the homepage and the playground below are set in a variable typeface whose weight, optical size and softness respond to pointer position.',
    challenge:
      'Motion should explain something, not decorate it. The experiment shows how one typeface can carry many voices — useful for brand systems that must stretch from loud campaign to quiet UI.',
    audience: ['Design teams evaluating motion and type sensitivity', 'Anyone curious about variable fonts'],
    strategy:
      'Expose the axes. Instead of hiding variation inside a transition, let the viewer drive it directly and see the full range of the face.',
    research: ['Variable font axes (wght, opsz, SOFT, WONK) of the open-source Fraunces family', 'Reduced-motion and accessibility guidance (WCAG 2.2)'],
    process: [
      { title: 'Axis mapping', body: 'Map pointer distance to weight, and horizontal position to softness.' },
      { title: 'Performance', body: 'Animate only font-variation settings on a single frame loop; no layout thrash.' },
      { title: 'Accessibility', body: 'Fully disabled for users who prefer reduced motion; keyboard sliders for the playground.' },
    ],
    execution: ['Pointer-reactive hero type', 'Keyboard-accessible type playground'],
    tools: ['React', 'TypeScript', 'GSAP', 'Variable fonts'],
    deliverables: ['Live interactive experiment'],
    outcomes: [],
  },
]

export const getProject = (slug: string | undefined) => projects.find((p) => p.slug === slug)
