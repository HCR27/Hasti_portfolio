/**
 * PROFILE — single source of truth for personal information.
 *
 * Everything here was taken from Hasti's résumé (Dec 2026) or her public GitHub
 * profile. Anything that could NOT be verified is marked `verified: false` and is
 * rendered with a visible "To confirm" marker while `SHOW_PLACEHOLDER_MARKERS` is true.
 * Edit this file, then set the flag to false before sending the link to recruiters.
 */

export const SHOW_PLACEHOLDER_MARKERS = true

export const profile = {
  name: 'Hasti Dhameliya',
  firstName: 'Hasti',
  role: 'Visual & UI Designer',
  location: 'Ahmedabad, Gujarat, India',
  timezone: 'Asia/Kolkata',
  email: 'hastidhameliya0@gmail.com',
  availability: 'Open to design roles & internships',
  statement:
    'I design visual systems that make complicated things feel clear — and I build them with an engineer’s discipline.',
  links: [
    // From the résumé. GitHub's profile links a different slug
    // (in/hasti-dhameliya-8468482b6) — confirm which one is current.
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/hasti-dhameliya' },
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
      { name: 'Brand identity systems', verified: false },
      { name: 'Social content design', verified: false },
      { name: 'Editorial & typography', verified: false },
      { name: 'Campaign art direction', verified: false },
    ],
  },
  {
    group: 'Design tools',
    note: 'Confirm the tools you actually use and remove the rest.',
    items: [
      { name: 'Figma', verified: false },
      { name: 'Adobe Photoshop', verified: false },
      { name: 'Adobe Illustrator', verified: false },
      { name: 'Adobe InDesign', verified: false },
      { name: 'Adobe After Effects', verified: false },
      { name: 'Canva', verified: false },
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
    k: 'Clarity is a feature',
    v: 'Before anything is beautiful it has to be understood. I start with the message, the audience and the moment they meet it.',
  },
  {
    k: 'Systems over one-offs',
    v: 'A good brand is a set of rules that keeps working after the designer leaves. I design the grid, the voice and the edge cases — not just the hero image.',
  },
  {
    k: 'Built, not just drawn',
    v: 'My background is in IT. I think about how work is produced, handed off and maintained — the difference between a mock-up and something that ships.',
  },
  {
    k: 'Rooted, then global',
    v: 'Gujarat’s craft, colour and festivals shape how I see. I translate that specificity into work that travels.',
  },
]
