export type Sim = {
  slug: string
  n: string
  title: string
  org: string
  question: string
  figures: { v: string; l: string }[]
  situation: string[]
  evidence: string[]
  decision: string
  decisionActions: string[]
  rationale: string[]
  tradeoff: string[]
  changes: string[]
  flag?: { label: string; body: string }
}

export const sims: Sim[] = [
  {
    slug: 'the-first-monday',
    n: '01',
    title: 'The First Monday',
    org: 'Lumen',
    question: 'Growth has stalled for four months. Do you spend ₹40L to restart it?',
    figures: [
      { v: '11 → 9', l: 'months of runway if the campaign fails to convert' },
      { v: '3×', l: 'churn among Dev customers versus other customers' },
    ],
    situation: [
      'Lumen’s growth has been flat for four months, although new employer accounts are still closing. A ₹40L paid campaign has been proposed to restart it.',
    ],
    evidence: [
      'Runway is 11 months.',
      'The campaign could cut runway to 9 months if it does not convert.',
      'Dev customers churn at three times the rate of other customers.',
      'New employer accounts are still closing.',
    ],
    decision: 'Hold the full campaign until retention and unit economics are understood.',
    decisionActions: [
      'Review matched customer cohorts before spending.',
      'Scale only against explicit retention and payback thresholds.',
    ],
    rationale: [
      'If accounts are still closing but growth is flat, the question is whether customers stay, not only whether more can be acquired. Dev customers churning at three times the rate suggests part of the problem sits after the sale.',
      'The downside is also asymmetric: two months of runway is hard to win back, while a short delay is recoverable.',
    ],
    tradeoff: [
      'Delaying has a cost too. Growth that could have been restarted stays flat while the analysis runs, and competitors do not wait. The decision accepts that opportunity cost in exchange for protecting runway.',
    ],
    changes: [
      'Matched cohorts show the Dev churn is explained by something isolated or fixable.',
      'Retention and payback clear thresholds that are agreed before any money is spent. The campaign can then scale in stages rather than all at once.',
    ],
  },
  {
    slug: 'the-fork',
    n: '02',
    title: 'The Fork',
    org: 'Meridian',
    question: 'Two customer segments, one sales team. Where should new selling effort go?',
    figures: [
      { v: '₹19,000', l: 'CAC per clinic, against ₹16,000 estimated lifetime revenue' },
      { v: '₹14L', l: 'annual hospital fee, with no hospital churn in three years' },
    ],
    situation: [
      'Meridian sells to clinics and to hospitals. It has 340 existing clinics and two existing hospitals, and has to decide where new sales effort goes.',
    ],
    evidence: [
      'Clinics: ₹8,000 annual fee, 4% monthly churn, estimated lifetime revenue ₹16,000 against a CAC of ₹19,000. That is an estimated ₹3,000 loss per clinic before servicing costs.',
      'Hospitals: ₹14L annual fee and a sales cycle of about seven months. No existing hospital customer has churned in three years, and both existing hospitals expanded in year two.',
      'The two hospitals together represent ₹28L ARR.',
    ],
    decision: 'Focus new sales on hospitals, while preserving commitments and support to the 340 existing clinics.',
    decisionActions: [
      'Redeploy sales capacity from new-clinic acquisition to hospitals.',
      'Keep serving the existing clinics.',
      'Review the call at 90-day checkpoints.',
    ],
    rationale: [
      'Every new clinic, on these numbers, costs more to win than it is expected to return, before any servicing cost. Hospitals show the opposite pattern on retention and expansion.',
    ],
    tradeoff: [
      'A seven-month cycle means hospital revenue arrives slowly, and two hospitals is a small base to lean on. Pulling effort from new clinics also narrows the top of the funnel while existing clinics must still be served.',
    ],
    changes: [
      'The 90-day checkpoints are where the call is revisited against how the hospital pipeline is actually moving.',
      'Resolving the ARR inconsistency below could change how much weight either segment deserves.',
    ],
    flag: {
      label: 'Inconsistency left open',
      body: '340 clinics × ₹8,000 is ₹27.2L annualised, but the reported ARR is ₹4.1Cr. The simulation does not explain the gap, and neither does this page. It is flagged for reconciliation by Finance before the segment economics are treated as settled.',
    },
  },
  {
    slug: 'the-monday-memo',
    n: '03',
    title: 'The Monday Memo',
    org: 'Halcyon Logistics',
    question: 'Costs are rising and a customer’s cargo is going out of temperature range. Which gets this week?',
    figures: [
      { v: '+31%', l: 'cost per run, with diesel up 14% and tolls adding ₹2,100 per run' },
      { v: '₹7Cr', l: 'Zenith Pharma’s revenue, 31% of the total, with three consignments outside the validated temperature window' },
    ],
    situation: [
      'Two problems land on the same Monday. Halcyon’s cost per run has risen sharply, and its customer Zenith Pharma has had temperature-controlled consignments go out of range.',
    ],
    evidence: [
      'Cost per run is up 31%. Diesel is up 14%, the toll structure adds ₹2,100 per run, drivers have fallen from 18 to 12, and quarterly overtime has risen from ₹1.1L to ₹6.4L.',
      'Zenith Pharma had three consignments outside the validated temperature window, one of them outside tolerance.',
      'Zenith represents ₹7Cr, or 31% of revenue.',
    ],
    decision: 'Prioritise containment and investigation of the Zenith incidents this week.',
    decisionActions: [
      'Raghav is the single accountable owner.',
      'Contact Priya the same day.',
      'Document temperature logs, route and handling handoffs, equipment checks, and what is known versus unknown.',
      'Pause affected movement if the validated temperature cannot be confirmed.',
    ],
    rationale: [
      'The cost problem is real but slow: it compounds over weeks. The Zenith problem can lose the largest customer, and a possible product-safety issue, in days.',
      'A single named owner keeps the response from being diffused across a team that is already stretched.',
    ],
    tradeoff: [
      'Route-optimisation work, which would address cost per run, is delayed that week. The cost pressure keeps building while attention is on Zenith.',
    ],
    changes: [
      'If the validated temperature can be confirmed for the affected movement, it can resume and attention can shift back toward cost.',
      'If the investigation shows the cause is systemic rather than isolated, the containment work grows and the delay to cost work is extended.',
    ],
  },
]
