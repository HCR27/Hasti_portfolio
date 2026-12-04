import { profile } from '../data/profile'

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap mono muted">
        <span>© {YEAR} {profile.name}</span>
        <span>Built with React, TypeScript &amp; GSAP</span>
        <span>{profile.location}</span>
      </div>
    </footer>
  )
}
