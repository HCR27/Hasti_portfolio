export const sections = [
  { id: 'approach', label: 'Approach' },
  { id: 'work', label: 'Designs' },
  { id: 'experience', label: 'Experience' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'contact', label: 'Contact' },
] as const

export const sectionNo = (id: string) =>
  String(sections.findIndex((s) => s.id === id) + 1).padStart(2, '0')
