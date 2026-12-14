import PageHero from '../components/PageHero'
import NextCase from '../components/NextCase'
import Callout from '../components/Callout'
import Arrow from '../components/Arrow'
import Reveal from '../components/Reveal'
import { divider } from '../data/site'
import { usePageMeta } from '../hooks'

const screens = [
  { src: '/assets/divider/Divider_Home.webp', label: 'Home', alt: 'Divider home screen: overall balance, what you get back and pay back, and balances by friend' },
  { src: '/assets/divider/Divider_Group.webp', label: 'Group', alt: 'A Goa Trip group: who owes whom, with simplify debts switched on' },
  { src: '/assets/divider/Divider_Add_Expense.webp', label: 'Add expense', alt: 'Adding an expense: who paid, and a choice of five ways to split' },
  { src: '/assets/divider/Divider_Settle.webp', label: 'Settle up', alt: 'Settling up: recording that Priya paid you, with suggested amounts' },
]

const decisions = [
  {
    k: 'A demo with no sign-up',
    v: 'Anyone can open the link and use a full copy of three sample groups. Each visitor gets a private copy that deletes itself after 24 hours, and demo sign-ins are rate-limited.',
    t: 'Lowest friction for a first look, at the cost of guest accounts that have to be cleaned up and protected from abuse.',
  },
  {
    k: 'Friends start as names',
    v: 'You can split with people before they have an account. When they join through the group’s invite link, they tap “That’s me” on their name and every expense under it becomes theirs.',
    t: 'Splitting starts on day one; claiming a name has to be safe, so only unclaimed names can be taken.',
  },
  {
    k: 'Simplify debts, as a choice',
    v: 'A per-group switch turns a web of IOUs into a short list of payments: never more than one fewer than the number of people.',
    t: 'Fewer transfers, but less obvious who originally owed whom, so each group decides.',
  },
  {
    k: 'No debt disappears',
    v: 'People can leave a group, or be removed, only once their balance in it is ₹0.',
    t: 'Slightly more friction when a group changes, in exchange for balances that always add up.',
  },
  {
    k: 'Clear roles',
    v: 'The group’s creator is its admin. Members add and edit their own entries; only the admin changes other people’s, removes people or deletes the group.',
    t: 'Simple enough to explain in one sentence, strict enough to stop accidental edits.',
  },
  {
    k: 'Money as whole paise',
    v: 'Every amount is stored as an integer number of paise, and splits are computed so the shares always add up to the total.',
    t: 'No floating-point rounding errors in anyone’s balance.',
  },
]

const splits = ['Equally', 'Exact amounts', 'Percentages', 'Shares (e.g. 2:1)', 'Itemised bills']

const stack = [
  { k: 'App', v: 'Next.js and React with TypeScript; server actions for every change.' },
  { k: 'Data', v: 'Postgres on Neon, with transactions around anything that touches more than one row.' },
  { k: 'Sign-in', v: 'Better Auth: Google sign-in and guest sessions for the demo.' },
  { k: 'Hosting', v: 'Vercel, with the app and database both in Singapore, close to users in India.' },
  { k: 'Quality', v: 'Automated tests for the split maths, permissions, group sharing and account clean-up.' },
]

export default function Divider() {
  usePageMeta(
    'Divider — a Splitwise alternative with no daily limits | Amarjeet Abdar',
    'Divider is a live, mobile-first web app for splitting shared expenses in INR: groups, invite links, five ways to split and simplified settle-up. Try the demo, no sign-up needed.',
  )
  return (
    <>
      <PageHero
        crumbs={[{ to: '/', label: 'Home' }, { label: 'Divider' }]}
        eyebrow="Product build · Personal project"
        title={<>Split bills, <span className="em-accent">not friendships.</span></>}
        lede="Divider is a mobile-first web app for shared expenses: trips, flats and Friday lunches. Add who paid for what, and it works out who owes whom and the payments needed to settle up. It is live, in rupees, and anyone can try it without signing up."
        meta={[
          { k: 'Role', v: 'Product, design and AI-assisted build' },
          { k: 'Period', v: 'December 2026' },
          { k: 'Status', v: 'Live, with a public demo' },
          { k: 'Stack', v: 'Next.js · TypeScript · Postgres' },
        ]}
      >
        <div className="hero__cta dv-cta">
          <a className="btn btn--primary" href={divider.live} target="_blank" rel="noopener noreferrer">
            Try the live demo <Arrow /><span className="visually-hidden"> (opens in a new tab)</span>
          </a>
          <a className="btn" href={divider.code} target="_blank" rel="noopener noreferrer">
            View the code <Arrow /><span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </div>
      </PageHero>

      <section className="section section--border dv-screens-section" aria-labelledby="dv-screens-h">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">The product</span>
            <h2 id="dv-screens-h" className="h2">Four screens, from balance to settled.</h2>
          </div>
          <ul className="dv-screens">
            {screens.map((s, i) => (
              <Reveal as="li" key={s.src} delay={i * 70}>
                <figure>
                  <img src={s.src} alt={s.alt} width={780} height={1688} loading="lazy" />
                  <figcaption className="mono">{String(i + 1).padStart(2, '0')} · {s.label}</figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
          <p className="dv-note body-secondary">Screens from the live demo, on a phone-sized screen.</p>
        </div>
      </section>

      <section className="section section--raised section--border">
        <div className="container grid two-col">
          <div>
            <span className="eyebrow">The brief</span>
            <h2 className="h2">One rule: no ads and no daily limits.</h2>
          </div>
          <div className="stack">
            <p className="body-secondary measure">Splitting money between friends is a small problem that people meet every week. The product goal was a splitter that stays out of the way: as many expenses as you like, no ads, Indian rupees by default, and a screen that answers “who owes whom?” at a glance.</p>
            <p className="body-secondary measure">Real bills are rarely split evenly, so an expense can be split five ways, with each person’s share previewed while you type.</p>
            <ul className="chips" aria-label="Ways to split an expense">{splits.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="section section--border">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Decisions and trade-offs</span>
            <h2 className="h2">Every rule has a cost. Here is what each one buys.</h2>
          </div>
          <ol className="dv-decisions">
            {decisions.map((d, i) => (
              <Reveal as="li" key={d.k} delay={(i % 3) * 70}>
                <span className="mono steps__n">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="h3">{d.k}</h3>
                <p className="body-secondary">{d.v}</p>
                <p className="dv-decisions__t"><span className="eyebrow eyebrow--muted">Trade-off</span>{d.t}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--raised section--border">
        <div className="container grid two-col two-col--wide">
          <div>
            <span className="eyebrow">How it’s built</span>
            <h2 className="h2">A real app, not a mock-up.</h2>
            <p className="body-secondary measure">Shared groups update for everyone: open group and home screens refresh themselves every ten seconds, so a friend’s new expense appears without a reload.</p>
            <p className="body-secondary measure">Built with AI-assisted coding. I set the scope, made the product decisions above and directed each change; an AI coding assistant (Claude Code) wrote and tested the code to that direction.</p>
          </div>
          <div>
            <ul className="plain-list">
              {stack.map((s) => (
                <li key={s.k}><div><strong>{s.k}</strong></div><p className="body-secondary">{s.v}</p></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--border">
        <div className="container">
          <Callout label="Status, stated plainly">
            <p>Divider is live and the demo is open to everyone. Google sign-in is built and is being switched on for the live site. It is a personal project: there are no user numbers to report yet.</p>
          </Callout>
        </div>
      </section>

      <NextCase to="/work/indo-metaforge/strategic-market-entry" eyebrow="Next" title="Strategic Market-Entry Proposal" note="The flagship case: where a gear manufacturer should go next." />
    </>
  )
}
