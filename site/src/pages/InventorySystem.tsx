import PageHero from '../components/PageHero'
import NextCase from '../components/NextCase'
import Tag from '../components/Tag'
import Reveal from '../components/Reveal'
import { usePageMeta } from '../hooks'

const workflows = ['Manufacturing', 'Inventory', 'Production', 'HR and payroll']

export default function InventorySystem() {
  usePageMeta('Internal Inventory Management System — Indo Metaforge | Amarjeet Abdar', 'Translating manufacturing, inventory, production and HR/payroll workflows into requirements for an AI-assisted internal system.')
  return (
    <>
      <PageHero
        crumbs={[{ to: '/', label: 'Home' }, { to: '/work/indo-metaforge', label: 'Indo Metaforge' }, { label: 'Internal Inventory Management System' }]}
        eyebrow="Indo Metaforge · Internal system"
        title={<>Understanding the workflow <span className="em-accent">before specifying the system.</span></>}
        lede="I contributed to an AI-assisted internal inventory and payroll management system, with ERP-style inventory and production components."
        meta={[{ k: 'Role', v: 'Business Systems Analyst' }, { k: 'Period', v: 'May 2025 – April 2026' }, { k: 'Contribution', v: 'Requirements and development support' }]}
      />

      <section className="section section--border">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Approach</span>
            <h2 className="h2">From how the factory actually works, to what the system must do.</h2>
          </div>
          <div className="flow">
            <Reveal className="flow__col">
              <span className="eyebrow eyebrow--muted">1 · Understand</span>
              <h3 className="h3">Workflows, with stakeholders</h3>
              <p className="body-secondary">I worked with management and other stakeholders to understand how the business really ran across four areas.</p>
              <ul className="chips">{workflows.map((w) => <li key={w}>{w}</li>)}</ul>
            </Reveal>
            <span className="flow__sep" aria-hidden="true" />
            <Reveal className="flow__col" delay={80}>
              <span className="eyebrow eyebrow--muted">2 · Structure</span>
              <h3 className="h3">Operational needs into requirements</h3>
              <p className="body-secondary">Each workflow was translated into system requirements, so that what got built followed the work and not the other way round.</p>
            </Reveal>
            <span className="flow__sep" aria-hidden="true" />
            <Reveal className="flow__col" delay={160}>
              <span className="eyebrow eyebrow--muted">3 · Execute</span>
              <h3 className="h3">An AI-assisted internal system</h3>
              <p className="body-secondary">I contributed to the system and to its ERP-style inventory and production components, supporting iterative development.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--raised section--border">
        <div className="container">
          <div className="grid two-col">
            <div>
              <span className="eyebrow">Intended improvement</span>
              <h2 className="h2">Operational visibility and control.</h2>
            </div>
            <div className="stack">
              <Tag kind="documented">Purpose</Tag>
              <p className="body-secondary measure">The ERP-style inventory and production components were meant to strengthen visibility and control over operations: what is in stock, what is being made, and who is on the payroll that makes it.</p>
              <p className="body-secondary measure">This was a contribution to a team effort, not a solo build. My part was the translation layer between how the business runs and what the system has to do.</p>
            </div>
          </div>
        </div>
      </section>
      <NextCase to="/work/webonacci" eyebrow="Next" title="Webonacci" note="Co-founding a venture and delivering client work." />
    </>
  )
}
