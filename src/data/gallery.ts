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

export const designs: Design[] = [
  { file: 'adhyay-logo.webp', title: 'Adhyay — logo', category: 'branding', alt: 'Logo for “अध्याय” (Adhyay): a circular emblem with a graduation cap, city buildings, a rising sun and a path turning into an upward arrow, beside the Devanagari wordmark in a blue-to-green gradient' },
  { file: 'anantaveyar-logo.webp', title: 'Anantaveyar — logo', category: 'branding', alt: 'Logo for “अनंतावेयर” (Anantaveyar): a blue infinity loop with two teal inner arcs, above the hand-lettered Devanagari wordmark in green' },
  { art: 'monsoon-market', title: 'Monsoon Market — identity', category: 'branding', year: '2026', alt: 'Green brand board with the rounded wordmark “monsoon market”, a mango-yellow sun and four seasonal colour pills' },
  { art: 'chai-ghar', title: 'Chai Ghar — logo', category: 'branding', year: '2026', alt: 'Terracotta poster with a cream circular chai-cup logo and the wordmark “chai ghar”' },
  { art: 'slow-scroll', title: 'Slow Scroll — Instagram set', category: 'social', year: '2026', alt: 'Three phone screens showing minimal posts: “Put it down.”, an orange post with a white circle, and a grid of squares' },
  { art: 'hold-the-line', title: 'Hold the Line — Uttarayan campaign', category: 'advertising', year: '2026', alt: 'Blue sky poster with diagonal kite strings, red and yellow kites, the headline “Hold the line.” and Gujarati text Uttarayan' },
  { art: 'navratri', title: 'Navratri — event poster', category: 'advertising', year: '2026', alt: 'Indigo poster with concentric dashed circles in red, yellow and pink and the headline “Navratri, nine nights.”' },
  { art: 'two-scripts', title: 'Two Scripts — type specimen', category: 'typography', year: '2026', alt: 'Type specimen pairing the Gujarati letter “અ” with Latin “Aa” on a shared baseline grid' },
  { art: 'variable-weather', title: 'Variable — weight study', category: 'typography', year: '2026', alt: 'Five lowercase “a” letters on black, growing from thin to heavy weight, the last in orange' },
  { art: 'ledger', title: 'Payments dashboard — UI', category: 'ui', year: '2026', alt: 'Clean web dashboard table titled “Payments — daily ledger” with green matched and orange check status tags' },
]

export const imageUrl = (file: string) => `${import.meta.env.BASE_URL}gallery/${file}`
