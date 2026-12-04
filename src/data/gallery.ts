/**
 * DESIGN GALLERY
 *
 * How to add a design:
 * 1. Export the image (WebP or JPG, ~1600–2000 px on the long side) into /public/gallery/
 * 2. Add an entry below, e.g.
 *      { file: 'cafe-logo.webp', title: 'Café logo', category: 'branding', year: '2026', alt: 'Round coffee-cup logo in brown and cream' }
 *
 * Only add work you made. While this list is empty the site shows labelled placeholder frames.
 */

export const categories = [
  { id: 'branding', label: 'Branding & logos' },
  { id: 'social', label: 'Social media' },
  { id: 'advertising', label: 'Posters & ads' },
  { id: 'typography', label: 'Typography' },
  { id: 'ui', label: 'UI design' },
] as const

export type Category = (typeof categories)[number]['id']

export interface Design {
  /** File name inside /public/gallery/ — use this for exported images. */
  file?: string
  /** Id of an SVG artwork drawn in src/visuals/Artwork.tsx. */
  art?: string
  title: string
  category: Category
  year?: string
  /** Describe what is in the image, for screen-reader users. */
  alt: string
}

export const designs: Design[] = []

export const imageUrl = (file: string) => `${import.meta.env.BASE_URL}gallery/${file}`
