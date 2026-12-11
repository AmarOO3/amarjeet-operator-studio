const phases = [
  { m: '0–6 months', t: 'Research and capability assessment', d: 'Market research and an honest read of what the factory can and cannot make today.' },
  { m: '6–12 months', t: 'Upgrades and pilot production', d: 'Equipment upgrades, then pilot production before committing to scale.' },
  { m: '12–18 months', t: 'Market entry and scaling', d: 'Full entry into the new segments, once the earlier phases have earned it.' },
]

const steps = [
  { t: 'Form project team', from: 1, to: 1, who: 'Leadership team' },
  { t: 'Detailed market research', from: 1, to: 3, who: 'Market research team' },
  { t: 'Assess equipment needs', from: 2, to: 4, who: 'Operations & Engineering' },
  { t: 'Partnership strategy', from: 3, to: 5, who: 'Business development' },
  { t: 'Budget proposal', from: 5, to: 5, who: 'Finance & leadership' },
]

export function Roadmap() {
  return (
    <ol className="roadmap" aria-label="18-month roadmap">
      {phases.map((p, i) => (
        <li key={p.m} className="roadmap__phase">
          <svg className="roadmap__rail" viewBox="0 0 100 14" preserveAspectRatio="none" aria-hidden="true">
            <line x1="0" x2="100" y1="7" y2="7" className="roadmap__line" />
            <circle cx="7" cy="7" r="5" className="roadmap__dot" />
          </svg>
          <span className="eyebrow">Phase {i + 1} · {p.m}</span>
          <h3 className="h3">{p.t}</h3>
          <p className="body-secondary">{p.d}</p>
        </li>
      ))}
    </ol>
  )
}

export function NextSteps() {
  return (
    <div className="gantt" role="table" aria-label="Immediate next steps over the first five months">
      <div className="gantt__head" role="row">
        <span role="columnheader" className="eyebrow eyebrow--muted">Immediate next steps</span>
        <div className="gantt__months" role="presentation">
          {[1, 2, 3, 4, 5].map((m) => <span key={m} role="columnheader" className="mono">M{m}</span>)}
        </div>
      </div>
      {steps.map((s) => (
        <div className="gantt__row" role="row" key={s.t}>
          <div role="rowheader" className="gantt__label">
            <strong>{s.t}</strong>
            <span>{s.who}</span>
          </div>
          <div className="gantt__track" role="cell" aria-label={`Month ${s.from}${s.to > s.from ? ` to ${s.to}` : ''}`}>
            <i style={{ gridColumn: `${s.from} / ${s.to + 1}` }} />
          </div>
        </div>
      ))}
    </div>
  )
}
