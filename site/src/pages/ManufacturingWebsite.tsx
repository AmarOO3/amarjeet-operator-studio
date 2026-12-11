import PageHero from '../components/PageHero'
import Walkthrough from '../components/Walkthrough'
import NextCase from '../components/NextCase'
import { usePageMeta } from '../hooks'

const journey = [
  { t: 'Banner', d: 'Sets the context in one view.' },
  { t: 'Gear manufacturing', d: 'What is made.' },
  { t: 'Forging', d: 'How it is shaped.' },
  { t: 'Casting', d: 'Another way parts are made.' },
  { t: 'Capabilities', d: 'What the factory can take on.' },
  { t: 'Products', d: 'What a buyer can specify.' },
  { t: 'Request a quote', d: 'The point of the visit.' },
]

export default function ManufacturingWebsite() {
  usePageMeta('Manufacturing Website prototype — Indo Metaforge | Amarjeet Abdar', 'A banner-led, AI-assisted prototype of a manufacturer’s website, built as part of work at Indo Metaforge.')
  return (
    <>
      <PageHero
        crumbs={[{ to: '/', label: 'Home' }, { to: '/work/indo-metaforge', label: 'Indo Metaforge' }, { label: 'Manufacturing Website' }]}
        eyebrow="Indo Metaforge · Prototype"
        title={<>A manufacturer’s web presence, <span className="em-accent">built around the quote request.</span></>}
        lede="A banner-led, AI-assisted website prototype. It is organised around the order a buyer asks their questions in: what is made, how, what the factory can take on, and how to ask for a price."
        meta={[{ k: 'Type', v: 'Prototype website' }, { k: 'Built with', v: 'AI assistance' }, { k: 'Part of', v: 'Indo Metaforge work' }]}
      />
      <section className="section section--border">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Structure</span>
            <h2 className="h2">One path, from first impression to request a quote.</h2>
          </div>
          <ol className="journey" aria-label="Prototype page sequence">
            {journey.map((j, i) => (
              <li key={j.t} className={i === journey.length - 1 ? 'is-end' : ''}>
                <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                <strong>{j.t}</strong>
                <em>{j.d}</em>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Walkthrough title="Manufacturing Website prototype walkthrough" />
      <NextCase to="/work/indo-metaforge/inventory-management" eyebrow="Next at Indo Metaforge" title="Internal Inventory Management System" />
    </>
  )
}
