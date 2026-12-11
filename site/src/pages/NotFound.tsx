import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks'

export default function NotFound() {
  usePageMeta('Page not found — Amarjeet Abdar', 'This page does not exist.')
  return (
    <section className="page-hero">
      <div className="container">
        <span className="eyebrow">404</span>
        <h1 className="h1-page">That page isn’t here.</h1>
        <p className="lede" style={{ marginTop: 24 }}>Try the <Link className="link-arrow" to="/">home page</Link> or one of the three bodies of work in the menu.</p>
      </div>
    </section>
  )
}
