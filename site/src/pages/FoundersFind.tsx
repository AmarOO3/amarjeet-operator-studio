import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Arrow from '../components/Arrow'
import { sims } from '../data/simulations'
import { usePageMeta } from '../hooks'

const develops = ['Strategic thinking', 'Financial acumen', 'Operational execution', 'Data-led decisions', 'Product & Growth thinking']

export default function FoundersFind() {
  usePageMeta("Founder's Find — Certified Business Simulations Cohort | Amarjeet Abdar", 'A certified, experiential cohort that builds business judgement through immersive, story-driven and scored business simulations.')
  return (
    <>
      <PageHero
        crumbs={[{ to: '/', label: 'Home' }, { label: "Founder's Find" }]}
        eyebrow="Founder’s Find · Certified Business Simulations Cohort"
        title={<>Business judgement, <span className="em-accent">learned by deciding.</span></>}
        lede="A certified, experiential cohort where business judgement is developed through immersive, story-driven and scored business simulations. Participants work through realistic challenges in strategy, financial acumen, growth and operations, making decisions with incomplete information and weighing the trade-offs."
        meta={[
          { k: 'Format', v: 'Certified cohort' },
          { k: 'Method', v: 'Immersive, story-driven, scored simulations' },
          { k: 'Setting', v: 'Realistic challenges, incomplete information' },
        ]}
      />

      <section className="section section--border ff-mark">
        <div className="container">
          <div className="ff-panel">
            <div className="ff-panel__copy">
              <span className="eyebrow eyebrow--muted">What it develops</span>
              <h2 className="h2">Practical and scenario&#8209;based, not a conventional online course.</h2>
              <p className="lede">You are put inside the problem and have to make the call. The learning comes from the decision and the trade-off you accept.</p>
              <ul className="chips" aria-label="Capabilities developed">
                {develops.map((d) => <li key={d}>{d}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--raised section--border">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Featured simulations</span>
            <h2 className="h2">Three examples, each a different judgement.</h2>
          </div>
          <ul className="sim-list">
            {sims.map((s) => (
              <Reveal as="li" key={s.slug}>
                <Link to={`/work/founders-find/${s.slug}`} className="sim-row spot">
                  <span className="sim-row__n mono">{s.n}</span>
                  <span className="sim-row__main">
                    <span className="eyebrow eyebrow--muted">{s.org}</span>
                    <span className="sim-row__t h3">{s.title}</span>
                    <span className="sim-row__q">{s.question}</span>
                  </span>
                  <span className="sim-row__figs">
                    {s.figures.slice(0, 1).map((f) => <span key={f.v}><strong>{f.v}</strong><em>{f.l}</em></span>)}
                  </span>
                  <span className="sim-row__go"><Arrow /></span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
