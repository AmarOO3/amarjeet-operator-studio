import { Link, useParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Callout from '../components/Callout'
import Tag from '../components/Tag'
import NextCase from '../components/NextCase'
import NotFound from './NotFound'
import { sims } from '../data/simulations'
import { usePageMeta } from '../hooks'

export default function Simulation() {
  const { slug } = useParams()
  const i = sims.findIndex((s) => s.slug === slug)
  const s = sims[i]
  usePageMeta(s ? `${s.title} — business simulation | Amarjeet Abdar` : 'Not found', s ? s.question : '')
  if (!s) return <NotFound />
  const next = sims[(i + 1) % sims.length]

  return (
    <>
      <PageHero
        crumbs={[{ to: '/', label: 'Home' }, { to: '/work/founders-find', label: "Founder's Find" }, { label: s.title }]}
        eyebrow={`Business simulation ${s.n} · ${s.org}`}
        title={s.title}
        lede={s.question}
      >
        <div className="hero-tags"><Tag kind="sim">Business simulation</Tag><span className="hero-tags__note">Not a client engagement.</span></div>
      </PageHero>

      <section className="section section--border sim-figs">
        <div className="container">
          <div className="figs">
            {s.figures.map((f) => (
              <div key={f.v} className="figs__item"><strong>{f.v}</strong><span>{f.l}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--raised">
        <div className="container">
          <div className="case-simple">
            <Block n="01" t="Situation">{s.situation.map((p) => <p key={p}>{p}</p>)}</Block>
            <Block n="02" t="Evidence"><ul className="bullets">{s.evidence.map((p) => <li key={p}>{p}</li>)}</ul></Block>
            <Block n="03" t="Decision" accent>
              <p className="decision">{s.decision}</p>
              <ul className="bullets">{s.decisionActions.map((p) => <li key={p}>{p}</li>)}</ul>
            </Block>
            <Block n="04" t="Rationale">{s.rationale.map((p) => <p key={p}>{p}</p>)}</Block>
            <Block n="05" t="Trade-off">{s.tradeoff.map((p) => <p key={p}>{p}</p>)}</Block>
            <Block n="06" t="What would change the decision"><ul className="bullets">{s.changes.map((p) => <li key={p}>{p}</li>)}</ul></Block>
            {s.flag && <div className="case-simple__flag"><Callout label={s.flag.label} tone="coral"><p>{s.flag.body}</p></Callout></div>}
          </div>
          <p className="sim-foot"><Link className="link-arrow" to="/work/founders-find">All three simulations</Link></p>
        </div>
      </section>

      <NextCase to={`/work/founders-find/${next.slug}`} eyebrow={`Next simulation · ${next.n}`} title={next.title} note={next.question} />
    </>
  )
}

function Block({ n, t, children, accent }: { n: string; t: string; children: React.ReactNode; accent?: boolean }) {
  return (
    <section className={`block ${accent ? 'block--accent' : ''}`} aria-label={t}>
      <header><span className="mono">{n}</span><h2 className="h3">{t}</h2></header>
      <div className="block__body">{children}</div>
    </section>
  )
}
