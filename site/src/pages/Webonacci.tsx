import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Callout from '../components/Callout'
import NextCase from '../components/NextCase'
import { contact } from '../data/site'
import { usePageMeta } from '../hooks'

const stages = [
  { k: 'Clarify', v: 'Client communication and requirement clarification, so scope is agreed before work starts.' },
  { k: 'Direct', v: 'Project direction: deciding what gets built, in what order, and what is left out.' },
  { k: 'Coordinate', v: 'The line between the client and the team: briefs in, questions answered, feedback routed.' },
  { k: 'Deliver', v: 'Taking part in development and carrying the project through to delivery.' },
]

const clients = [
  { n: 'Sowaka', t: 'Multi-business account', d: 'Dryfruits, Quick Commerce and Cosmetics / Beauty Products. An estimated three to four websites.', tag: 'Anchor account' },
  { n: 'Vaastu', t: 'Corporate website', d: 'A corporate website for a construction-sector client.', tag: 'Corporate' },
  { n: 'Spoilt Brrat', t: 'Storefront', d: 'An online storefront.', tag: 'E-commerce' },
  { n: 'Sport Beat', t: 'E-commerce project', d: 'One of Webonacci’s e-commerce projects.', tag: 'E-commerce' },
  { n: 'Clothing website', t: 'Separate client project', d: 'A clothing website with a stated project cost of ₹28,000. The client is not named here.', tag: 'E-commerce' },
]

export default function Webonacci() {
  usePageMeta('Webonacci — co-founder, client delivery | Amarjeet Abdar', 'Co-founding Webonacci: client communication, scoping, coordination and delivery of business and e-commerce websites.')
  return (
    <>
      <PageHero
        crumbs={[{ to: '/', label: 'Home' }, { label: 'Webonacci' }]}
        eyebrow="Co-founder · July 2024 – present"
        title={<>Winning the client, <span className="em-accent">then owning the delivery.</span></>}
        lede="Webonacci is a digital-services venture I co-founded. I worked the commercial side of each engagement: what the client needed, what we would build, who would do it, and whether it shipped."
        meta={[
          { k: 'Company founded', v: '9 August 2024' },
          { k: 'My role', v: 'Co-founder' },
          { k: 'Delivery', v: 'Collaborative, with a team' },
          { k: 'Company site', v: <a className="link-arrow" href={contact.webonacci} target="_blank" rel="noopener noreferrer">webonacci.in<span className="visually-hidden"> (opens in a new tab)</span></a> },
        ]}
      />

      <section className="section section--border wb-mark">
        <div className="container">
          <div className="wb-panel">
            <img src="/assets/Webonacci_Logo_Transparent.png" alt="" className="wb-panel__logo" width={427} height={358} loading="lazy" />
            <div className="wb-panel__copy">
              <span className="eyebrow eyebrow--muted">How an engagement ran</span>
              <h2 className="h2">The job was the whole engagement, not the code.</h2>
              <p className="lede">Delivery was collaborative. My contribution ran across the stages below. I do not claim to have independently built every website.</p>
            </div>
          </div>
          <ol className="stages">
            {stages.map((s, i) => (
              <Reveal as="li" key={s.k} delay={i * 60}>
                <span className="mono stages__n">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="h3">{s.k}</h3>
                <p className="body-secondary">{s.v}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--raised section--border">
        <div className="container">
          <div className="section-head"><span className="eyebrow">Client work</span><h2 className="h2">Five engagements on record.</h2></div>
          <ul className="clients">
            {clients.map((c) => (
              <Reveal as="li" key={c.n} className="clients__row">
                <span className="clients__n h3">{c.n}</span>
                <span className="clients__t">{c.t}</span>
                <span className="clients__d body-secondary">{c.d}</span>
                <span className="clients__tag mono">{c.tag}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--border">
        <div className="container">
          <div className="grid commercial">
            <div className="commercial__head">
              <span className="eyebrow">Commercial ownership</span>
              <h2 className="h2">The numbers, with their limits attached.</h2>
            </div>
            <div className="commercial__figs">
              <div className="fig">
                <strong>₹2.8–3.0 lakh</strong>
                <span>Approximate project value across the Sowaka multi-business account.</span>
              </div>
              <div className="fig">
                <strong>₹28,000</strong>
                <span>Stated project cost of the separate clothing website.</span>
              </div>
            </div>
            <div className="commercial__note">
              <Callout label="Read these carefully" tone="coral">
                <p>The Sowaka figure is my approximate recollection of project value. It is not audited revenue, verified invoicing or cash collected. The ₹28,000 figure is a stated project cost, not confirmed payment received.</p>
              </Callout>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--deep section--border">
        <div className="container">
          <div className="section-head"><span className="eyebrow">Historical record</span><h2 className="h2">What two of the sites looked like.</h2></div>
          <figure className="shots">
            <img src="/assets/Webonacci_Vaastu_and_Sowaka_Historical_Screenshots.webp" width={981} height={853} loading="lazy"
              alt="Two historical screenshots on a purple background: the Vaastu corporate website with a crane hero image above, and the Sowaka skincare storefront with a face-wash product banner below." />
            <figcaption>
              <strong>Historical screenshots, not live sites.</strong> Top: the Vaastu corporate website. Bottom: the Sowaka skincare storefront. Some client sites may no longer be online, because their platform subscriptions were not maintained.
            </figcaption>
          </figure>
        </div>
      </section>

      <NextCase to="/work/founders-find" eyebrow="Next" title="Founder’s Find" note="A certified business simulations cohort." />
    </>
  )
}
