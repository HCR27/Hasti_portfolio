import { useId, useState } from 'react'

const axes = [
  { key: 'wght', label: 'Weight', min: 100, max: 900, step: 1, init: 380 },
  { key: 'opsz', label: 'Optical size', min: 9, max: 144, step: 1, init: 144 },
  { key: 'SOFT', label: 'Softness', min: 0, max: 100, step: 1, init: 0 },
  { key: 'WONK', label: 'Wonk', min: 0, max: 1, step: 1, init: 0 },
] as const

type AxisKey = (typeof axes)[number]['key']

/** Keyboard-accessible variable-font playground. */
export function TypePlayground() {
  const id = useId()
  const [text, setText] = useState('Variable')
  const [v, setV] = useState<Record<AxisKey, number>>(
    () => Object.fromEntries(axes.map((a) => [a.key, a.init])) as Record<AxisKey, number>,
  )
  const settings = axes.map((a) => `'${a.key}' ${v[a.key]}`).join(', ')

  return (
    <fieldset className="playground">
      <legend className="mono muted">Live experiment — Fraunces variable axes</legend>
      <label htmlFor={`${id}-stage`} className="sr-only">Sample text</label>
      <textarea
        id={`${id}-stage`}
        className="playground__stage"
        rows={1}
        maxLength={40}
        spellCheck={false}
        value={text}
        onChange={(e) => setText(e.target.value.replace(/\n/g, ''))}
        style={{ fontVariationSettings: settings, fontStyle: v.WONK ? 'italic' : 'normal' }}
      />
      <div className="playground__controls">
        {axes.map((a) => (
          <label key={a.key}>
            <span className="mono">
              {a.label} <span className="muted">{a.key} {v[a.key]}</span>
            </span>
            <input
              type="range"
              min={a.min}
              max={a.max}
              step={a.step}
              value={v[a.key]}
              onChange={(e) => setV((s) => ({ ...s, [a.key]: Number(e.target.value) }))}
            />
          </label>
        ))}
      </div>
      <p className="mono muted playground__code">
        <code>font-variation-settings: {settings}</code>
      </p>
    </fieldset>
  )
}
