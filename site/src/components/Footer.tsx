import { Link } from 'react-router-dom'
import { contact, nav } from '../data/site'

export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="container">
        <div className="footer-top grid">
          <div className="footer-pitch">
            <span className="eyebrow">Contact</span>
            <h2 className="h2">If the problem is unclear, <span className="em-accent">that is where I start.</span></h2>
            <p className="lede">Open to Founder’s Office, Strategy &amp; Operations and Business Operations roles. Email is the fastest route.</p>
          </div>
          <ul className="footer-contacts" aria-label="Contact details">
            <li><span className="eyebrow eyebrow--muted">Email</span><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            <li><span className="eyebrow eyebrow--muted">Phone</span><a href={contact.phoneHref}>{contact.phone}</a></li>
            <li><span className="eyebrow eyebrow--muted">LinkedIn</span><a href={contact.linkedin} target="_blank" rel="noopener noreferrer">linkedin.com/in/amarjeet-abdar<span className="visually-hidden"> (opens in a new tab)</span></a></li>
            <li><span className="eyebrow eyebrow--muted">Based in</span><span>{contact.location}</span></li>
          </ul>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {contact.name}</span>
          <nav aria-label="Footer">
            <Link to="/">Home</Link>
            {nav.map((n) => <Link key={n.to} to={n.to}>{n.label}</Link>)}
          </nav>
        </div>
      </div>
    </footer>
  )
}
