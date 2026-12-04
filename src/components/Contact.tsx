import { ArrowUpRight, Send } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/profile'
import { useReveal } from '../lib/motion'
import { LIMITS, safeEndpoint, validateContact, type ContactErrors, type ContactInput } from '../lib/validate'
import { SectionHead } from './SectionHead'

const endpoint = safeEndpoint(import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined)
type Status = 'idle' | 'sending' | 'sent' | 'error'

export function Contact() {
  const ref = useRef<HTMLElement>(null)
  const startedAt = useRef(0)
  const [values, setValues] = useState<ContactInput>({ name: '', email: '', message: '', company: '' })
  const [errors, setErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  useReveal(ref)
  useEffect(() => {
    startedAt.current = Date.now()
  }, [])

  const set = (k: keyof ContactInput) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }))

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === 'sending') return
    const { data, errors: errs } = validateContact(values)
    setErrors(errs)
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0]
      ;(e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus()
      return
    }
    // Bot heuristics: honeypot filled or submitted implausibly fast → pretend success, send nothing.
    if (data.company || Date.now() - startedAt.current < 2500) {
      setStatus('sent')
      return
    }
    if (!endpoint) {
      // Static fallback: no data leaves the browser except via the visitor's own mail client.
      const subject = encodeURIComponent(`Portfolio enquiry from ${data.name}`)
      const body = encodeURIComponent(`${data.message}\n\n— ${data.name} <${data.email}>`)
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      setStatus('sent')
      return
    }
    setStatus('sending')
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: data.name, email: data.email, message: data.message }),
        credentials: 'omit',
        referrerPolicy: 'strict-origin-when-cross-origin',
      })
      setStatus(res.ok ? 'sent' : 'error')
      if (res.ok) setValues({ name: '', email: '', message: '', company: '' })
    } catch {
      setStatus('error')
    }
  }

  const field = (k: 'name' | 'email', label: string, type: string, auto: string) => (
    <div className="field">
      <label htmlFor={`f-${k}`} className="mono">{label}</label>
      <input
        id={`f-${k}`}
        name={k}
        type={type}
        autoComplete={auto}
        maxLength={LIMITS[k]}
        required
        value={values[k]}
        onChange={set(k)}
        aria-invalid={!!errors[k]}
        aria-describedby={`f-${k}-err`}
      />
      <span id={`f-${k}-err`} className="field__err" role="alert">{errors[k] ?? ''}</span>
    </div>
  )

  return (
    <section ref={ref} id="contact" tabIndex={-1} className="section wrap" aria-labelledby="contact-h">
      <SectionHead id="contact" title="Contact" aside={profile.availability} />
      <h2 id="contact-h" className="contact__big display" data-reveal>
        Let’s make<br /><em>something clear.</em>
      </h2>
      <a className="contact__mail link" href={`mailto:${profile.email}`} data-reveal>{profile.email}</a>

      <div className="grid contact__grid">
        <ul className="contact__links" aria-label="Profiles">
          {profile.links.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noopener noreferrer">
                <span>{l.label}</span>
                <ArrowUpRight size={18} aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>

        <form className="form" noValidate onSubmit={onSubmit} aria-describedby="form-note">
          {field('name', 'Your name', 'text', 'name')}
          {field('email', 'Email', 'email', 'email')}
          <div className="field field--full">
            <label htmlFor="f-message" className="mono">Project, role or question</label>
            <textarea
              id="f-message"
              name="message"
              rows={5}
              maxLength={LIMITS.message}
              required
              value={values.message}
              onChange={set('message')}
              aria-invalid={!!errors.message}
              aria-describedby="f-message-err"
            />
            <span id="f-message-err" className="field__err" role="alert">{errors.message ?? ''}</span>
          </div>
          <div className="hp" aria-hidden="true">
            <label htmlFor="f-company">Company (leave empty)</label>
            <input id="f-company" name="company" tabIndex={-1} autoComplete="off" value={values.company} onChange={set('company')} />
          </div>
          <div className="form__foot">
            <p id="form-note" className="mono muted">
              {endpoint ? 'Only your name, email and message are sent. No tracking.' : 'Opens your email app. Nothing is stored on this site.'}
            </p>
            <button className="pill pill--solid" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send message'} <Send size={15} aria-hidden="true" />
            </button>
            <output className="mono form__status" aria-live="polite">
              {status === 'sent' && (endpoint ? 'Thank you — I’ll reply soon.' : 'Your email app should now be open.')}
              {status === 'error' && `Something went wrong. Please email ${profile.email} directly.`}
            </output>
          </div>
        </form>
      </div>
    </section>
  )
}
