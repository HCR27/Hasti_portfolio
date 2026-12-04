/**
 * PROFILE — single source of truth for personal information.
 *
 * Everything here was taken from Hasti's résumé (Dec 2026) or her public GitHub
 * profile. Anything that could NOT be verified is marked `verified: true` and is
 * rendered with a visible "To confirm" marker while `SHOW_PLACEHOLDER_MARKERS` is true.
 * Edit this file, then set the flag to false before sending the link to recruiters.
 */

export const SHOW_PLACEHOLDER_MARKERS = false

export const profile = {
  name: 'Hasti Dhameliya',
  firstName: 'Hasti',
  role: 'Visual & UI Designer',
  location: 'Ahmedabad, Gujarat, India',
  timezone: 'Asia/Kolkata',
  email: 'hastidhameliya0@gmail.com',
  statement:
    'I design visual systems that make complicated things feel clear — and I build them with an engineer’s discipline.',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/hasti-dhameliya-8468482b6' },
    { label: 'GitHub', href: 'https://github.com/hastiii0' },
    { label: 'LeetCode', href: 'https://leetcode.com/u/hastiii_0' },
    // Add when available:
    // { label: 'Behance', href: 'https://www.behance.net/…' },
    // { label: 'Dribbble', href: 'https://dribbble.com/…' },
    // { label: 'Instagram', href: 'https://instagram.com/…' },
  ],
} as const

export interface Role {
  title: string
  org: string
  period: string
  points: string[]
}

/** Verbatim from the résumé — do not embellish. */
export const experience: Role[] = [
  {
    title: 'IIPC Co-ordinator',
    org: 'LJ University — Innovation & Placement Cell',
    period: 'Feb 2026 — Present',
    points: [
      'Coordinate the Innovation and Placement Cell’s activities, supporting student engagement in innovation, entrepreneurship and placement initiatives.',
      'Liaise between university departments and students to plan and run career-readiness and placement events.',
    ],
  },
  {
    title: 'Administrative Executive & Personal Assistant',
    org: 'Care Physiotherapy',
    period: 'Apr 2024 — Jul 2025',
    points: [
      'Redesigned the clinic’s payment-tracking system, improving the accuracy and efficiency of financial reporting.',
      'Managed daily billing, cash handling and records with 100% accuracy in reconciliations.',
      'Coordinated appointment scheduling to improve clinic workflow and reduce waiting times.',
      'Maintained confidential medical and financial records in line with the clinic’s data-privacy standards.',
    ],
  },
]

export const education = [
  { degree: 'MSc Information Technology', org: 'LJ University', period: 'Aug 2025 — May 2027' },
  { degree: 'Bachelor of Computer Applications', org: 'Veer Narmad South Gujarat University', period: 'Jul 2022 — Mar 2025' },
]

export const certifications = [{ name: 'Git & GitHub', issuer: 'Packt' }]

export interface Skill {
  name: string
  verified: boolean
}
export interface SkillGroup {
  group: string
  note?: string
  items: Skill[]
}

export const skills: SkillGroup[] = [
  {
    group: 'Design practice',
    items: [
      { name: 'UI/UX design', verified: true },
      { name: 'Brand identity systems', verified: true },
      { name: 'Social content design', verified: true },
      { name: 'Editorial & typography', verified: true },
      { name: 'Campaign art direction', verified: true },
    ],
  },
  {
    group: 'Design tools',
    items: [
      { name: 'Figma', verified: true },
      { name: 'Adobe Photoshop', verified: true },
      { name: 'Adobe InDesign', verified: true },
      { name: 'Canva', verified: true },
    ],
  },
  {
    group: 'Build & web',
    items: [
      { name: 'WordPress', verified: true },
      { name: 'Python', verified: true },
      { name: 'Android Studio', verified: true },
      { name: 'Git & GitHub (certified)', verified: true },
    ],
  },
  {
    group: 'Operations',
    items: [
      { name: 'Process improvement', verified: true },
      { name: 'Data accuracy & records', verified: true },
      { name: 'Scheduling & coordination', verified: true },
      { name: 'Excel · Word · PowerPoint · Google Forms', verified: true },
    ],
  },
]

export const principles = [
  {
    k: 'Clarity first',
    v: 'A logo has about a second to be understood. I start with what the brand needs to say and who needs to hear it — then remove everything that gets in the way.',
  },
  {
    k: 'Meaning in every mark',
    v: 'Every shape should carry an idea. When a symbol tells the brand’s story on its own, people remember it without having to read a word.',
  },
  {
    k: 'Built, not just drawn',
    v: 'My background is in IT. I think about how a design is used, shared and maintained — so it works on a phone screen, a printout and a banner alike.',
  },
  {
    k: 'Rooted in Indian scripts',
    v: 'I enjoy designing names in Devanagari and Gujarati, so a brand feels at home in its own language.',
  },
]

export interface Service {
  title: string
  body: string
  tools: string[]
}

/** What Hasti offers — based on her confirmed skills and tools. */
export const services: Service[] = [
  {
    title: 'Logo & brand identity',
    body: 'Logos, colour palettes and simple brand guides that help a business look the same everywhere it appears.',
    tools: ['Figma', 'Canva'],
  },
  {
    title: 'Social media design',
    body: 'Posts, stories and carousels designed as a consistent set — easy to read on a phone and quick for a team to reuse.',
    tools: ['Photoshop', 'Canva'],
  },
  {
    title: 'UI/UX design',
    body: 'App and website screens, from user flow and wireframes to polished, clickable prototypes.',
    tools: ['Figma'],
  },
  {
    title: 'Print & editorial',
    body: 'Posters, brochures and layouts with clear hierarchy, balanced grids and careful typography.',
    tools: ['InDesign', 'Photoshop'],
  },
  {
    title: 'WordPress websites',
    body: 'Designing and building websites in WordPress, ready for the owner to update on their own.',
    tools: ['WordPress'],
  },
]

export const processSteps = [
  {
    title: 'Listen',
    body: 'Understand the brand, the people it speaks to and the one thing the design must achieve.',
  },
  {
    title: 'Explore',
    body: 'Collect references, sketch freely and test a few different directions before choosing one.',
  },
  {
    title: 'Design',
    body: 'Refine the chosen direction — typography, colour, spacing and every small detail.',
  },
  {
    title: 'Deliver',
    body: 'Export clean files for every use, with simple guidelines so the design stays consistent.',
  },
]

export const marqueeWords = ['Figma', 'Photoshop', 'InDesign', 'Canva', 'WordPress', 'Branding', 'Social media', 'UI/UX', 'Typography']
