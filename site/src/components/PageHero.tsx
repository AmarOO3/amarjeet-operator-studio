import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

export default function PageHero({ crumbs, eyebrow, title, lede, meta, children }: {
  crumbs: { to?: string; label: string }[]
  eyebrow: string
  title: ReactNode
  lede?: ReactNode
  meta?: { k: string; v: ReactNode }[]
  children?: ReactNode
}) {
  return (
    <section className="page-hero">
      <div className="container">
        <nav className="crumbs" aria-label="Breadcrumb">
          {crumbs.map((c, i) => (
            <span key={c.label}>
              {c.to ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
              {i < crumbs.length - 1 && <span aria-hidden="true" className="crumbs__sep">/</span>}
            </span>
          ))}
        </nav>
        <div className="page-hero__body">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="h1-page">{title}</h1>
          {lede && <p className="lede">{lede}</p>}
          {children}
        </div>
        {meta && (
          <dl className="meta-row">
            {meta.map((m) => (
              <div key={m.k}><dt className="eyebrow eyebrow--muted">{m.k}</dt><dd>{m.v}</dd></div>
            ))}
          </dl>
        )}
      </div>
    </section>
  )
}
