import { Link } from 'react-router-dom'
import Arrow from './Arrow'

export default function NextCase({ to, eyebrow, title, note }: { to: string; eyebrow: string; title: string; note?: string }) {
  return (
    <section className="next-case section--deep">
      <div className="container">
        <Link to={to} className="next-case__link spot">
          <span className="eyebrow eyebrow--muted">{eyebrow}</span>
          <span className="next-case__title h2">{title}</span>
          {note && <span className="next-case__note">{note}</span>}
          <span className="next-case__go"><Arrow /></span>
        </Link>
      </div>
    </section>
  )
}
