import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { SHOW_PLACEHOLDER_MARKERS } from '../data/profile'
import { categories, designs, imageUrl, type Category } from '../data/gallery'
import { useReveal } from '../lib/motion'
import { Marker } from './Marker'
import { SectionHead } from './SectionHead'

type Filter = Category | 'all'
const labelOf = (c: Category) => categories.find((x) => x.id === c)?.label ?? c

/** Shape variety for empty frames so the grid reads as a layout, not a list. */
const placeholderRatios = ['4 / 5', '1 / 1', '3 / 4', '16 / 10', '4 / 5', '1 / 1']

export function Gallery() {
  const ref = useRef<HTMLElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const [filter, setFilter] = useState<Filter>('all')
  const [open, setOpen] = useState<number | null>(null)
  useReveal(ref, [filter])

  const shown = filter === 'all' ? designs : designs.filter((d) => d.category === filter)
  const used = categories.filter((c) => designs.some((d) => d.category === c.id))

  // Lightbox (native <dialog>: focus trap, Escape and backdrop come for free).
  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (open !== null && !d.open) d.showModal()
    if (open === null && d.open) d.close()
  }, [open])

  const step = useCallback(
    (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + shown.length) % shown.length)),
    [shown.length],
  )

  // Arrow keys step through designs; clicking the dark backdrop closes.
  useEffect(() => {
    const d = dialog.current
    if (!d || open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    const onClick = (e: MouseEvent) => {
      if (e.target === d) setOpen(null)
    }
    d.addEventListener('keydown', onKey)
    d.addEventListener('click', onClick)
    return () => {
      d.removeEventListener('keydown', onKey)
      d.removeEventListener('click', onClick)
    }
  }, [open, step])

  const current = open !== null ? shown[open] : null

  return (
    <section ref={ref} id="work" tabIndex={-1} className="section wrap" aria-labelledby="work-h">
      <SectionHead id="work" title="Designs" aside={designs.length ? `${designs.length} pieces` : 'Selected work'} />
      <h2 id="work-h" className="display gallery__title" data-reveal>
        Selected <em>designs</em>.
      </h2>

      {used.length > 1 && (
        <fieldset className="filters">
          <legend className="sr-only">Filter designs</legend>
          {[{ id: 'all' as const, label: 'All' }, ...used].map((c) => (
            <button
              key={c.id}
              type="button"
              className="filter mono"
              aria-pressed={filter === c.id}
              onClick={() => setFilter(c.id)}
            >
              {c.label}
            </button>
          ))}
        </fieldset>
      )}

      {designs.length ? (
        <ul className="gallery">
          {shown.map((d, i) => (
            <li key={d.file} data-reveal>
              <button type="button" className="tile" onClick={() => setOpen(i)} aria-label={`View ${d.title} larger`}>
                <img src={imageUrl(d.file)} alt={d.alt} loading="lazy" decoding="async" />
              </button>
              <p className="tile__cap mono">
                <span>{d.title}</span>
                <span className="muted">{labelOf(d.category)}{d.year ? ` · ${d.year}` : ''}</span>
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="gallery">
          {placeholderRatios.map((r, i) => {
            const c = categories[i % categories.length]
            return (
              <li key={i} data-reveal>
                <div className="tile tile--empty" style={{ aspectRatio: r }}>
                  <span className="mono">{c.label}</span>
                  {SHOW_PLACEHOLDER_MARKERS && <Marker>Add your design</Marker>}
                </div>
              </li>
            )
          })}
        </ul>
      )}

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={current ? current.title : 'Design'}
        onClose={() => setOpen(null)}
      >
        {current && (
          <figure>
            <img src={imageUrl(current.file)} alt={current.alt} />
            <figcaption className="mono">
              {current.title} <span className="muted">— {labelOf(current.category)}{current.year ? ` · ${current.year}` : ''}</span>
            </figcaption>
          </figure>
        )}
        <div className="lightbox__bar">
          {shown.length > 1 && (
            <>
              <button type="button" className="icon-btn" onClick={() => step(-1)} aria-label="Previous design"><ChevronLeft aria-hidden="true" /></button>
              <button type="button" className="icon-btn" onClick={() => step(1)} aria-label="Next design"><ChevronRight aria-hidden="true" /></button>
            </>
          )}
          <button type="button" className="icon-btn" onClick={() => setOpen(null)} aria-label="Close"><X aria-hidden="true" /></button>
        </div>
      </dialog>
    </section>
  )
}
