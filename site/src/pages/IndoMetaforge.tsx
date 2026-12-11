import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Tag from '../components/Tag'
import Arrow from '../components/Arrow'
import { usePageMeta } from '../hooks'

type Piece = { to: string; n: string; flag?: boolean; title: string; q: string; d: string; tag: JSX.Element; ev?: string }
const pieces: Piece[] = [
  {
    to: '/work/indo-metaforge/strategic-market-entry',
    n: '01',
    flag: true,
    title: 'Strategic Market-Entry Proposal',
    q: 'When the core market shifts, where should the factory go next?',
    d: 'Research and a diversification strategy for a gear manufacturer exposed to the EV transition: where to go, what the factory would need, and how to phase it. Now moving into implementation.',
    tag: <Tag kind="progress">Implementation in progress</Tag>,
    ev: 'Includes the full 14-slide presentation.',
  },
  {
    to: '/work/indo-metaforge/inventory-management',
    n: '02',
    title: 'Internal Inventory Management System',
    q: 'How should an AI-assisted system follow the way the factory really works?',
    d: 'Understanding manufacturing, inventory, production and HR/payroll workflows with stakeholders, and turning them into system requirements.',
    tag: <Tag kind="documented">Contribution</Tag>,
  },
  {
    to: '/work/indo-metaforge/manufacturing-website',
    n: '03',
    title: 'Manufacturing Website',
    q: 'What does a buyer need to see before asking for a quote?',
    d: 'A basic, banner-led, AI-assisted website prototype covering manufacturing processes, capabilities, products and a quote-request journey.',
    tag: <Tag kind="documented">Prototype</Tag>,
  },
]

export default function IndoMetaforge() {
  usePageMeta('Indo Metaforge — business systems and strategy | Amarjeet Abdar', 'Work at Indo Metaforge Pvt. Ltd.: a market-entry proposal, an internal inventory system and a manufacturing website prototype.')
  return (
    <>
      <PageHero
        crumbs={[{ to: '/', label: 'Home' }, { label: 'Indo Metaforge' }]}
        eyebrow="Business Systems Analyst · May 2025 – April 2026"
        title={<>Looking outward at the market, <span className="em-accent">and inward at how the factory runs.</span></>}
        lede="Indo Metaforge Pvt. Ltd. is an industrial manufacturer in Ahilyanagar, making precision gears and shafts. I worked on two sides of it: where the business should go next, and how it should run day to day. The three pieces below are kept separate because each stands on its own."
      />
      <section className="section section--border">
        <div className="container">
          <ul className="pieces">
            {pieces.map((p) => (
              <Reveal as="li" key={p.n}>
                <Link to={p.to} className={`piece spot ${p.flag ? 'piece--flag' : ''}`}>
                  <span className="piece__n mono">{p.n}{p.flag && <em>Flagship</em>}</span>
                  <span className="piece__main">
                    <span className="piece__title h3">{p.title}</span>
                    <span className="piece__q">{p.q}</span>
                    <span className="piece__d body-secondary">{p.d}</span>
                  </span>
                  <span className="piece__side">
                    {p.tag}
                    {p.ev && <span className="piece__ev">{p.ev}</span>}
                    <span className="piece__go"><Arrow /></span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <section className="section section--raised section--border">
        <div className="container grid two-col">
          <div><span className="eyebrow">How to read this</span><h2 className="h2">Four labels, used throughout.</h2></div>
          <dl className="legend">
            <div><dt><Tag kind="documented">Documented</Tag></dt><dd>Work I did, or analysis in the source material.</dd></div>
            <div><dt><Tag kind="recommendation">Recommendation</Tag></dt><dd>A conclusion I put forward on the research.</dd></div>
            <div><dt><Tag kind="progress">In implementation</Tag></dt><dd>Work that is under way. No results are reported until they exist.</dd></div>
            <div><dt><Tag kind="target">Target</Tag></dt><dd>A figure the plan aims for. Not an achieved result.</dd></div>
          </dl>
        </div>
      </section>
    </>
  )
}
