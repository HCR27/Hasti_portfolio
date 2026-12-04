/** Input validation & sanitisation for the contact form. Pure functions — unit-testable. */

export interface ContactInput {
  name: string
  email: string
  message: string
  /** Honeypot — real people never see or fill this field. */
  company: string
}

export type ContactErrors = Partial<Record<keyof ContactInput, string>>

export const LIMITS = { name: 80, email: 254, message: 2000 } as const

// Strip ASCII control chars (except \n and \t) and zero-width/bidi override characters.
// eslint-disable-next-line no-control-regex
const CONTROL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F​-‏‪-‮⁦-⁩]/g

export const clean = (s: string, max: number) => s.replace(CONTROL, '').replace(/\r\n?/g, '\n').trim().slice(0, max)

// Pragmatic email check (RFC 5322 is not regex-checkable); no header-injection characters allowed.
const EMAIL = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[A-Za-z]{2,}$/

export function validateContact(raw: ContactInput): { data: ContactInput; errors: ContactErrors } {
  const data: ContactInput = {
    name: clean(raw.name, LIMITS.name).replace(/\n/g, ' '),
    email: clean(raw.email, LIMITS.email).replace(/\s/g, ''),
    message: clean(raw.message, LIMITS.message),
    company: raw.company,
  }
  const errors: ContactErrors = {}
  if (data.name.length < 2) errors.name = 'Please enter your name.'
  if (!EMAIL.test(data.email)) errors.email = 'Please enter a valid email address.'
  if (data.message.length < 10) errors.message = 'A few more words, please (10+ characters).'
  if (raw.message.length > LIMITS.message) errors.message = `Please keep it under ${LIMITS.message} characters.`
  return { data, errors }
}

/** Only allow an https endpoint on an allow-listed host, so a mis-set env var can't exfiltrate data. */
const ALLOWED_HOSTS = ['formspree.io']
export function safeEndpoint(url: string | undefined): string | null {
  if (!url) return null
  try {
    const u = new URL(url)
    return u.protocol === 'https:' && ALLOWED_HOSTS.includes(u.hostname) ? u.toString() : null
  } catch {
    return null
  }
}
