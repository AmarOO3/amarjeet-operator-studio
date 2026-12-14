import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import Arrow from '../components/Arrow'
import Tag from '../components/Tag'
import { GearArt } from '../diagrams/Gear'
import { sims } from '../data/simulations'
import { usePageMeta } from '../hooks'
import { divider } from '../data/site'

const capabilities = ['Founder’s Office', 'Strategy & Operations', 'Business Operations', 'Cross-functional execution']

const steps = [
  { k: 'Understand', v: 'Get to the actual problem before proposing a fix. Ask who is affected and what the evidence really says.' },
  { k: 'Structure', v: 'Break it into parts, separate fact from assumption, and write down what is still unknown.' },
  { k: 'Decide', v: 'Weigh the options, name the trade-off, and say what would change the call.' },
  { k: 'Execute', v: 'Give it an owner, sequence the work and keep it moving until it ships.' },
]

const supporting = [
  { n: 'Sales & Customer Insights Dashboard', t: 'Power BI', d: 'An interactive dashboard that organises sales data and surfaces insight for business decisions.' },
  { n: 'Resume It', t: 'Product', d: 'A resume builder with customisable templates and an ML-based analyser for formatting, keywords and clarity.' },
  { n: 'SmartLoanPredict', t: 'Python', d: 'A classification-based loan-eligibility predictor with a real-time interface and data visualisations.' },
]

const exposure = [
  { n: 'NASA Space Apps Challenge', d: 'Event logistics and participant coordination, 30+ participants.' },
  { n: 'Hack MIT-WPU', d: 'Event support, 100+ participants.' },
  { n: 'GITEX Global, Dubai, 2024', d: 'Technology and industry exposure.' },
  { n: 'National Legislators’ Conference India, 2023', d: 'Member of the technical team.' },
]

export default function Home() {
  usePageMeta('Amarjeet Abdar — Building systems for high-percentage decisions', 'Execution-oriented generalist in Pune, India. Business systems, strategic thinking and execution across Indo Metaforge, Webonacci and business simulations.')
  return (
    <>
      <section className="hero">
        <div className="container grid hero__grid">
          <div className="hero__copy">
            <span className="eyebrow hero-in" style={{ animationDelay: '.05s' }}>Amarjeet Abdar · Pune, India</span>
            <h1 className="h1-home" aria-label="Building systems for high-percentage decisions."><span className="line" aria-hidden="true"><span>Building systems for</span></span><span className="line" aria-hidden="true"><span className="em-accent">high-percentage</span></span><span className="line" aria-hidden="true"><span>decisions.</span></span></h1>
            <p className="hero__support hero-in" style={{ animationDelay: '.55s' }}>Business systems, strategic thinking and execution.</p>
            <p className="lede hero-in" style={{ animationDelay: '.7s' }}>I’m an execution-oriented generalist. I take an ambiguous business problem, structure it, weigh the options and trade-offs, and coordinate the people to move it forward.</p>
            <div className="hero__cta hero-in" style={{ animationDelay: '.85s' }}>
              <Link className="btn btn--primary" to="/work/indo-metaforge/strategic-market-entry">Read the flagship case <Arrow /></Link>
              <a className="btn" href="#contact">Get in touch</a>
            </div>
          </div>
          <div className="hero__portrait">
            <img src="/assets/Amarjeet_Portrait_Final.webp" width={1093} height={1438} alt="Amarjeet Abdar at night, arms crossed, looking to the side, with a lit city skyline and construction cranes behind him" {...{ fetchpriority: 'high' }} />
          </div>
        </div>
      </section>

      <section className="strip" aria-label="Capabilities">
        <div className="container"><ul>{capabilities.map((c) => <li key={c}>{c}</li>)}</ul></div>
      </section>

      <section className="section" id="work">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Selected work</span>
            <h2 className="h2">Evidence first, with the limits stated.</h2>
          </div>

          <div className="grid feature-grid">
            <Reveal className="feature feature--indo spot">
              <Link to="/work/indo-metaforge/strategic-market-entry" className="feature__link" aria-label="Read the flagship case: Strategic Market-Entry Proposal">
                <div className="feature__art" aria-hidden="true"><GearArt /></div>
                <div className="feature__body">
                  <div className="feature__tags"><span className="eyebrow eyebrow--muted">Flagship · Indo Metaforge</span><Tag kind="progress">Implementation in progress</Tag></div>
                  <h3 className="h3 feature__title">When the core market shifts, where should the factory go next?</h3>
                  <p className="body-secondary">A diversification and market-entry strategy for a gear manufacturer facing EV-driven decline in its three-wheeler diesel market. Researched and presented, and now moving into implementation.</p>
                  <span className="link-arrow">Read the case <Arrow /></span>
                </div>
              </Link>
              <div className="feature__sub">
                <Link to="/work/indo-metaforge/inventory-management">Internal Inventory Management System <Arrow /></Link>
                <Link to="/work/indo-metaforge/manufacturing-website">Manufacturing Website <Arrow /></Link>
              </div>
            </Reveal>

            <Reveal className="feature feature--wb spot" delay={90}>
              <Link to="/work/webonacci" className="feature__link" aria-label="Webonacci: co-founder story">
                <img className="feature__logo" src="/assets/Webonacci_Logo_Transparent.png" alt="" width={427} height={358} loading="lazy" />
                <div className="feature__body">
                  <span className="eyebrow eyebrow--muted">Co-founder · since July 2024</span>
                  <h3 className="h3 feature__title">Webonacci</h3>
                  <p className="body-secondary">Winning client work, scoping it, coordinating the team and delivering business and e-commerce websites.</p>
                  <span className="link-arrow">See how it ran <Arrow /></span>
                </div>
              </Link>
            </Reveal>

            <Reveal className="feature feature--ff spot" delay={120}>
              <Link to="/work/founders-find" className="feature__link" aria-label="Founder’s Find: certified business simulations cohort">
                <div className="feature__body">
                  <span className="eyebrow eyebrow--muted">Certified business simulations cohort</span>
                  <h3 className="h3 feature__title">Founder’s Find</h3>
                  <p className="body-secondary">Practical, scenario-based learning in strategy, finance, growth and operations: decisions made with incomplete information, and the trade-offs weighed.</p>
                  <span className="link-arrow">About the cohort <Arrow /></span>
                </div>
              </Link>
              <ul className="ff__sims" aria-label="Featured simulations">
                {sims.map((s) => (
                  <li key={s.slug}><Link to={`/work/founders-find/${s.slug}`}>{s.title}</Link></li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="feature feature--dv spot" delay={150}>
              <div className="dv-card__body feature__body">
                <div className="feature__tags"><span className="eyebrow eyebrow--muted">Product build · Personal project</span><Tag kind="live">Live</Tag></div>
                <h3 className="h3 feature__title"><Link to="/work/divider" className="dv-card__title">Divider</Link></h3>
                <p className="dv-card__hook">Split bills, not friendships.</p>
                <p className="body-secondary">A mobile-first app for splitting shared expenses in rupees, with no ads and no daily limits: shared groups with invite links, five ways to split a bill, and simplified settle-up.</p>
                <div className="dv-card__actions">
                  <Link className="link-arrow" to="/work/divider">Read the build <Arrow /></Link>
                  <a className="link-arrow" href={divider.live} target="_blank" rel="noopener noreferrer">Try the live demo <Arrow /><span className="visually-hidden"> (opens in a new tab)</span></a>
                </div>
              </div>
              <Link to="/work/divider" className="dv-card__art" tabIndex={-1} aria-hidden="true">
                <img src="/assets/divider/Divider_Group.webp" alt="" width={780} height={1688} loading="lazy" />
                <img src="/assets/divider/Divider_Home.webp" alt="" width={780} height={1688} loading="lazy" />
                <img src="/assets/divider/Divider_Add_Expense.webp" alt="" width={780} height={1688} loading="lazy" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--raised section--border" id="how-i-work">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">How I work</span>
            <h2 className="h2">Understand. Structure. Decide. Execute.</h2>
          </div>
          <ol className="steps">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.k} delay={i * 70}>
                <span className="mono steps__n">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="h3">{s.k}</h3>
                <p className="body-secondary">{s.v}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--border">
        <div className="container grid two-col two-col--wide">
          <div>
            <span className="eyebrow">Supporting technical projects</span>
            <h2 className="h2">Technical fluency, in service of the work.</h2>
            <ul className="plain-list">
              {supporting.map((p) => (
                <li key={p.n}><div><strong>{p.n}</strong><span className="mono">{p.t}</span></div><p className="body-secondary">{p.d}</p></li>
              ))}
            </ul>
          </div>
          <div>
            <span className="eyebrow">Leadership and industry exposure</span>
            <h2 className="h2">Beyond the desk.</h2>
            <ul className="plain-list">
              {exposure.map((p) => (
                <li key={p.n}><div><strong>{p.n}</strong></div><p className="body-secondary">{p.d}</p></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--deep section--border">
        <div className="container grid next">
          <div className="next__head">
            <span className="eyebrow">What I’m looking for next</span>
            <h2 className="h2">A role where the problem is unclear and the ownership is real.</h2>
          </div>
          <div className="next__body">
            <ul className="roles">
              <li>Founder’s Office</li><li>Founder’s Associate</li><li>Strategy &amp; Operations</li><li>Business Operations</li>
            </ul>
            <dl className="edu"><dt className="eyebrow eyebrow--muted">Education</dt><dd><strong>B.Tech, Computer Science</strong><span>MIT World Peace University, Pune</span><em className="mono">2025</em></dd></dl>
          </div>
        </div>
      </section>
    </>
  )
}
