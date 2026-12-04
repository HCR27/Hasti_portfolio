export const sections = [
  { id: 'approach', label: 'Approach' },
  { id: 'work', label: 'Selected work' },
  { id: 'brand', label: 'Brand identity' },
  { id: 'social', label: 'Social campaigns' },
  { id: 'advertising', label: 'Advertising' },
  { id: 'typography', label: 'Typography & editorial' },
  { id: 'motion', label: 'Motion & experiments' },
  { id: 'experience', label: 'Experience' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'contact', label: 'Contact' },
] as const

export const sectionNo = (id: string) =>
  String(sections.findIndex((s) => s.id === id) + 1).padStart(2, '0')
