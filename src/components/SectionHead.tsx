import { sectionNo } from '../data/sections'

export function SectionHead({ id, title, aside }: { id: string; title: string; aside?: string }) {
  return (
    <div className="section-head" data-reveal>
      <span className="mono">§{sectionNo(id)}</span>
      <h2 className="mono">{title}</h2>
      <span className="mono muted">{aside ?? ''}</span>
    </div>
  )
}
