import PageHero from '../components/PageHero'
import { ChapterLayout, Chapter } from '../components/Chapters'
import Callout from '../components/Callout'
import Tag from '../components/Tag'
import NextCase from '../components/NextCase'
import DeckViewer from '../components/DeckViewer'
import Walkthrough from '../components/Walkthrough'
import OpportunityMap from '../diagrams/OpportunityMap'
import CapabilityGaps from '../diagrams/CapabilityGaps'
import CompetitiveLens from '../diagrams/CompetitiveLens'
import { Roadmap, NextSteps } from '../diagrams/Roadmap'
import { usePageMeta } from '../hooks'
import Arrow from '../components/Arrow'

const chapters = [
  { id: 'starting-point', title: 'Starting point' },
  { id: 'market-exposure', title: 'Market exposure' },
  { id: 'opportunity-map', title: 'Opportunity map' },
  { id: 'capability-fit', title: 'Capability-fit test' },
  { id: 'competitive-lens', title: 'Competitive lens' },
  { id: 'recommendation', title: 'Recommendation' },
  { id: 'roadmap', title: '18-month roadmap' },
  { id: 'targets-risks', title: 'Targets and risks' },
  { id: 'presentation', title: 'Original presentation' },
  { id: 'contribution', title: 'My contribution and scope' },
]

const risks = [
  { r: 'Market-entry challenges', d: 'Difficulty building brand presence and winning first contracts in established markets.', m: 'Offer bespoke solutions, lead on material science and durability, and follow the phased roadmap.' },
  { r: 'Competition', d: 'Strong incumbents and innovative challengers already serve these markets.', m: 'Focus on high-innovation niches and superior quality, and invest in targeted R&D.' },
  { r: 'Technology gaps', d: 'Materials, size capability, quality standards and testing may fall short.', m: 'Targeted R&D on forged alloys, machinery upgrades, workforce training and certification.' },
  { r: 'Financial investment', d: 'Significant upfront spend on R&D, machinery and training, with an extended ROI timeline.', m: 'Spread the outlay across the phased roadmap and monitor KPIs and projections strictly.' },
]

export default function MarketEntry() {
  usePageMeta('Strategic Market-Entry Proposal — Indo Metaforge | Amarjeet Abdar', 'A diversification and market-entry strategy for a gear manufacturer facing EV-driven decline in its three-wheeler diesel market, now in implementation.')
  return (
    <>
      <PageHero
        crumbs={[{ to: '/', label: 'Home' }, { to: '/work/indo-metaforge', label: 'Indo Metaforge' }, { label: 'Strategic Market-Entry Proposal' }]}
        eyebrow="Flagship case study · Indo Metaforge"
        title={<>When the core market shifts, <span className="em-accent">where should the factory go next?</span></>}
        lede="A strategic diversification and market-entry plan for a gear manufacturer whose main market is exposed to the EV transition. I researched it and presented it as a 14-slide deck. The work is now moving into implementation."
        meta={[
          { k: 'Role', v: 'Business Systems Analyst' },
          { k: 'Period', v: 'May 2025 – April 2026' },
          { k: 'Format', v: '14-slide presentation' },
          { k: 'Status', v: <Tag kind="progress">Implementation in progress</Tag> },
        ]}
      />

      <ChapterLayout chapters={chapters}>
        <Chapter id="starting-point" n={1} title="Starting point">
          <p className="lede">An established gear manufacturer with a long reputation for precision engineering, serving one market: three-wheeler diesel.</p>
          <div className="stats">
            <div><strong>70,000</strong><span>gears a year, stated annual capacity</span></div>
            <div><strong>30,000</strong><span>shafts a year, stated annual capacity</span></div>
            <div><strong>30–150 mm</strong><span>stated component size range</span></div>
            <div><strong>250 g–4 kg</strong><span>stated component weight range</span></div>
          </div>
          <p className="caption">Capacity and range figures are as stated in the source deck.</p>
          <p className="body-secondary">The question was never whether the factory was good at what it made. It was whether a business that depends on one market&rsquo;s direction can afford not to have a second one.</p>
        </Chapter>

        <Chapter id="market-exposure" n={2} title="Market exposure">
          <Tag kind="documented">Documented analysis</Tag>
          <p className="body-secondary">EV adoption in the three-wheeler market was rising while the traditional diesel market declined. That directly threatened the factory&rsquo;s core demand.</p>
          <div className="stats stats--3">
            <div><strong>80% → 30%</strong><span>diesel three-wheeler share, 2020 to an anticipated 2024</span></div>
            <div><strong>35%</strong><span>EV share projected for 2024</span></div>
          </div>
          <Callout label="Read with care" tone="coral">
            <p>These are the figures in the proposal-era analysis. They are not current, and I have not independently verified them as market data. They are here to show the reasoning behind the proposal, not as a market statement.</p>
          </Callout>
        </Chapter>

        <Chapter id="opportunity-map" n={3} title="Opportunity map">
          <Tag kind="recommendation">Recommendation</Tag>
          <p className="body-secondary">The proposal looked at two adjacent sectors where precision gears are needed, and where the deck argues demand is steadier and growing with infrastructure and food demand. The factory&rsquo;s precision engineering and capacity were presented as directly transferable.</p>
          <div className="diagram-wrap"><OpportunityMap /></div>
        </Chapter>

        <Chapter id="capability-fit" n={4} title="Capability-fit test">
          <Tag kind="documented">Documented analysis</Tag>
          <p className="body-secondary">An opportunity is only an opportunity if the factory can meet the standard. The proposal tested four dimensions and found a gap on each.</p>
          <CapabilityGaps />
          <p className="body-secondary">The deck&rsquo;s own conclusion: closing these gaps would involve targeted R&amp;D, potential machinery upgrades, workforce training and certification.</p>
        </Chapter>

        <Chapter id="competitive-lens" n={5} title="Competitive lens">
          <Tag kind="documented">Documented analysis</Tag>
          <p className="body-secondary">Competitors were placed on two axes: market dominance and innovation. The reading was that the factory could aim at high-innovation niches, or at superior quality where existing players leave a gap.</p>
          <CompetitiveLens />
        </Chapter>

        <Chapter id="recommendation" n={6} title="Recommendation">
          <Tag kind="recommendation">Recommendation</Tag>
          <p className="lede">Diversify into agricultural and heavy-equipment gears. This is the recommendation now being implemented.</p>
          <p className="body-secondary">The case rested on three points: more stable demand, growth potential, and capabilities that carry over. The decisions inside it, and what each one costs, as the deck frames them:</p>
          <div className="decisions" role="table" aria-label="Decisions and trade-offs">
            <div role="row" className="decisions__head">
              <span role="columnheader" className="eyebrow eyebrow--muted">Decision</span>
              <span role="columnheader" className="eyebrow eyebrow--muted">Choice</span>
              <span role="columnheader" className="eyebrow eyebrow--coral">Trade-off accepted</span>
            </div>
            <div role="row"><h3 role="rowheader">Where to go</h3><p role="cell">Agricultural and heavy-equipment gear markets.</p><p role="cell">New capabilities are needed, with significant upfront investment and an extended ROI timeline.</p></div>
            <div role="row"><h3 role="rowheader">How fast</h3><p role="cell">A phased roadmap instead of entering all at once.</p><p role="cell">Slower entry, in return for spreading the financial outlay and limiting risk.</p></div>
            <div role="row"><h3 role="rowheader">How to compete</h3><p role="cell">Target high-innovation niches and superior quality.</p><p role="cell">A narrower starting position, and continued R&amp;D spending to keep the edge.</p></div>
          </div>
        </Chapter>

        <Chapter id="roadmap" n={7} title="18-month roadmap">
          <Tag kind="progress">In implementation</Tag>
          <p className="body-secondary">Three phases, each one earning the next. This is the plan the work is now following. No phase results are reported here.</p>
          <Roadmap />
          <NextSteps />
        </Chapter>

        <Chapter id="targets-risks" n={8} title="Targets and risks">
          <Tag kind="target">Targets, not results</Tag>
          <div className="kpis">
            <div><strong>90%</strong><span>capacity utilisation, target</span></div>
            <div><strong>24 mo</strong><span>ROI timeline, expected</span></div>
            <div><strong>15%</strong><span>gross margin on new lines, target</span></div>
            <div><strong>60M</strong><span>projected year-five revenue from new segments</span></div>
          </div>
          <Callout label="Targets, not results" tone="coral">
            <p>Every figure above is a target or projection set out in the proposal. Implementation is under way and no results are reported against them. The deck does not state a currency for the 60M, so none is shown here.</p>
          </Callout>
          <h3 className="h3 sub">What could go wrong</h3>
          <div className="risks" role="table" aria-label="Risks and mitigations">
            {risks.map((x) => (
              <div role="row" key={x.r}>
                <h4 role="rowheader">{x.r}</h4>
                <p role="cell">{x.d}</p>
                <p role="cell" className="risks__m"><span className="eyebrow eyebrow--muted">Mitigation</span>{x.m}</p>
              </div>
            ))}
          </div>
        </Chapter>

        <Chapter id="presentation" n={9} title="Original presentation">
          <p className="body-secondary">The deck as I presented it, rendered from the original file. Nothing has been edited, re-saved or redrawn.</p>
          <DeckViewer />
          <div className="deck-actions">
            <a className="btn btn--primary" href="/evidence/Indo_Metaforge_Original_14_Slides.pptx" download>Download the original PPTX <Arrow /></a>
            <span className="caption">PowerPoint, 14 slides, about 23 MB</span>
          </div>
          <ul className="notes">
            <li>The title slide labels the presenter role as &ldquo;Business development Intern&rdquo;. My role at the company, as recorded elsewhere, was Business Systems Analyst. The file is left as it was.</li>
            <li>The deck spells the company &ldquo;Indometa Forge&rdquo;.</li>
            <li>The closing slide still carries the template&rsquo;s placeholder contact fields.</li>
          </ul>
          <Walkthrough title="Strategic proposal walkthrough" />
        </Chapter>

        <Chapter id="contribution" n={10} title="My contribution and scope">
          <div className="scope">
            <div>
              <Tag kind="documented">What I did</Tag>
              <ul className="bullets">
                <li>Conducted the market research and developed the diversification proposal.</li>
                <li>Assessed long-term demand risk to conventional two- and three-wheeler gear segments amid the shift to electric mobility.</li>
                <li>Presented the proposal as the 14-slide deck above.</li>
              </ul>
            </div>
            <div>
              <Tag kind="progress">Where it stands</Tag>
              <ul className="bullets">
                <li>Research and the proposal are complete and presented.</li>
                <li>The recommendation has moved into implementation, following the roadmap in chapter 07.</li>
                <li>No outcomes or impact figures are reported yet, and the market figures are proposal-era, not current data.</li>
              </ul>
            </div>
          </div>
          <Callout label="My read, looking back" tone="accent">
            <p>The strongest part of the work is the capability-fit test, because it turns an attractive market into specific things the factory would need to build. The weakest is the evidence base: the market figures are proposal-era and the competitor set is illustrative. As implementation continues, I would refresh the market data and replace the archetypes with named, verified competitors.</p>
          </Callout>
        </Chapter>
      </ChapterLayout>

      <NextCase to="/work/webonacci" eyebrow="Next" title="Webonacci" note="Co-founding a venture and delivering client work." />
    </>
  )
}
