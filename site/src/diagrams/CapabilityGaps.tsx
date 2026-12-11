const rows = [
  {
    k: 'Material specifications',
    now: 'Standard alloy steels suited to light-to-medium-duty diesel applications.',
    need: 'High-grade forged steel alloys (e.g. hardened chromoly, nickel-chromium) for extreme loads, impact resistance and harsh conditions.',
  },
  {
    k: 'Component size',
    now: 'Primarily 30–150 mm, for compact three-wheeler systems.',
    need: 'A wider, heavier range, with greater precision in machining and heat treatment.',
  },
  {
    k: 'Quality standards',
    now: 'ISO 9001 and general automotive standards for diesel engine components.',
    need: 'Agricultural (e.g. ASAE, ISO 16230) and heavy-equipment (e.g. SAE J-series, ISO 6162) standards, often with stricter tolerances.',
  },
  {
    k: 'Testing protocols',
    now: 'Basic functional, wear and fatigue tests.',
    need: 'Advanced destructive and non-destructive testing, long-term endurance, dynamic load, vibration and environmental-resilience tests.',
  },
]

export default function CapabilityGaps() {
  return (
    <div className="gaps" role="table" aria-label="Capability gaps between current manufacturing and new-market requirements">
      <div className="gaps__head" role="row">
        <span role="columnheader" className="eyebrow eyebrow--muted">Test</span>
        <span role="columnheader" className="eyebrow eyebrow--muted">Where the factory is</span>
        <span role="columnheader" className="gaps__spacer" aria-hidden="true" />
        <span role="columnheader" className="eyebrow eyebrow--coral">What the new markets ask for</span>
      </div>
      {rows.map((r) => (
        <div className="gaps__row" role="row" key={r.k}>
          <h3 role="rowheader" className="gaps__k">{r.k}</h3>
          <p role="cell" className="gaps__now">{r.now}</p>
          <svg role="presentation" className="gaps__bridge" viewBox="0 0 56 12" aria-hidden="true">
            <path d="M0 6h50M45 1.5 51 6l-6 4.5" fill="none" stroke="currentColor" strokeWidth="1.25" />
          </svg>
          <p role="cell" className="gaps__need">{r.need}</p>
        </div>
      ))}
    </div>
  )
}
