import { SHOW_PLACEHOLDER_MARKERS } from '../data/profile'

/** Visible "to confirm" flag for unverified content. Hidden once the flag is turned off. */
export function Marker({ children = 'To confirm' }: { children?: string }) {
  if (!SHOW_PLACEHOLDER_MARKERS) return null
  return <span className="marker">{children}</span>
}
