import { designs } from './gallery'

const all = [
  { id: 'approach', label: 'Approach' },
  { id: 'services', label: 'What I do' },
  { id: 'process', label: 'Process' },
  { id: 'work', label: 'Designs' },
  { id: 'experience', label: 'Experience' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'contact', label: 'Contact' },
] as const

/** The Designs section only appears once real designs are listed in gallery.ts. */
export const sections = all.filter((s) => s.id !== 'work' || designs.length > 0)

export const sectionNo = (id: string) =>
  String(sections.findIndex((s) => s.id === id) + 1).padStart(2, '0')
