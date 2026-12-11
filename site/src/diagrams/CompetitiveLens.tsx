export default function CompetitiveLens() {
  const q = [
    { pos: 'tl', t: 'Innovative challenger', s: 'Low dominance · high innovation' },
    { pos: 'tr', t: 'Market leader', s: 'High dominance · high innovation' },
    { pos: 'bl', t: 'Established competitor', s: 'Low dominance · low innovation' },
    { pos: 'br', t: 'Cost-focused player', s: 'High dominance · low innovation' },
  ]
  return (
    <figure className="lens">
      <div className="lens__frame" role="img" aria-label="Two-by-two matrix of market dominance against innovation with four competitor archetypes">
        <span className="lens__axis lens__axis--top">High innovation</span>
        <span className="lens__axis lens__axis--bottom">Low innovation</span>
        <span className="lens__axis lens__axis--left">Low dominance</span>
        <span className="lens__axis lens__axis--right">High dominance</span>
        <div className="lens__grid">
          {q.map((x) => (
            <div key={x.pos} className={`lens__q lens__q--${x.pos}`}>
              <strong>{x.t}</strong>
              <span>{x.s}</span>
            </div>
          ))}
        </div>
      </div>
      <figcaption>The source deck labels each quadrant with an illustrative company name. Those names are placeholders for archetypes, not verified competitors, so they are not reproduced here.</figcaption>
    </figure>
  )
}
