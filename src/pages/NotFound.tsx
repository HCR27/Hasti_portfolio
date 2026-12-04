import { Link } from 'react-router'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export default function NotFound() {
  useDocumentTitle('Not found')
  return (
    <section className="case-hero wrap" style={{ minHeight: '80vh' }}>
      <p className="mono muted">Error 404</p>
      <h1 className="case-hero__title display">This page is <em>off the grid.</em></h1>
      <Link className="pill" to="/">Back to the index</Link>
    </section>
  )
}
