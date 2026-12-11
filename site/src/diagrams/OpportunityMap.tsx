import { useMediaQuery } from '../hooks'

const groups = [
  {
    label: 'Agriculture',
    nodes: [
      { t: 'Tractor gears', s: 'Transmissions · PTO drives · Differentials' },
      { t: 'Harvester components', s: 'Cutting · Threshing · Conveyor drives' },
      { t: 'Irrigation system parts', s: 'Pivot drives · Pumps · Valves' },
    ],
  },
  {
    label: 'Heavy equipment',
    nodes: [
      { t: 'Excavator gears', s: 'Hydraulics · Travel drives · Swing' },
      { t: 'Bulldozer components', s: 'Final drives · Transmissions · Steering' },
      { t: 'Crane mechanisms', s: 'Hoisting · Slewing · Trolley' },
    ],
  },
]

export default function OpportunityMap() {
  const compact = useMediaQuery('(max-width: 720px)')
  return compact ? <Vertical /> : <Wide />
}

function Wide() {
  const hub = { x: 500, y: 250 }
  const ys = [140, 232, 324]
  return (
    <svg className="diagram" viewBox="0 0 1000 480" role="img" aria-labelledby="opp-t opp-d">
      <title id="opp-t">Opportunity map</title>
      <desc id="opp-d">Precision gear capability at the centre, branching to three agriculture applications on the left and three heavy-equipment applications on the right.</desc>
      {groups.map((g, gi) => {
        const left = gi === 0
        const x = left ? 20 : 680
        const edge = left ? 320 : 680
        const hubEdge = left ? hub.x - 74 : hub.x + 74
        return (
          <g key={g.label}>
            <text className="svg-eyebrow" x={x} y="92">{g.label.toUpperCase()}</text>
            <line className="svg-rule" x1={x} x2={x + 300} y1="106" y2="106" />
            {g.nodes.map((n, i) => {
              const y = ys[i]
              const mid = (hubEdge + edge) / 2
              return (
                <g key={n.t}>
                  <path className="svg-link" d={`M${hubEdge} ${hub.y}C${mid} ${hub.y} ${mid} ${y + 32} ${edge} ${y + 32}`} />
                  <rect className="svg-node" x={x} y={y} width="300" height="64" rx="12" />
                  <rect className="svg-node-bar" x={x} y={y + 14} width="3" height="36" />
                  <text className="svg-node-t" x={x + 22} y={y + 28}>{n.t}</text>
                  <text className="svg-node-s" x={x + 22} y={y + 49}>{n.s}</text>
                </g>
              )
            })}
          </g>
        )
      })}
      <circle className="svg-hub-ring" cx={hub.x} cy={hub.y} r="88" />
      <circle className="svg-hub" cx={hub.x} cy={hub.y} r="74" />
      <text className="svg-hub-t" x={hub.x} y={hub.y - 8} textAnchor="middle">Precision gear</text>
      <text className="svg-hub-t" x={hub.x} y={hub.y + 14} textAnchor="middle">capability</text>
      <text className="svg-foot" x="500" y="452" textAnchor="middle">Segments explored in the proposal</text>
    </svg>
  )
}

function Vertical() {
  return (
    <svg className="diagram" viewBox="0 0 360 690" role="img" aria-labelledby="opp-t2 opp-d2">
      <title id="opp-t2">Opportunity map</title>
      <desc id="opp-d2">Precision gear capability leading to three agriculture applications and three heavy-equipment applications.</desc>
      <circle className="svg-hub" cx="180" cy="60" r="54" />
      <text className="svg-hub-t svg-hub-t--m" x="180" y="56" textAnchor="middle">Precision gear</text>
      <text className="svg-hub-t svg-hub-t--m" x="180" y="75" textAnchor="middle">capability</text>
      <path className="svg-link" d="M180 114V132" />
      {groups.map((g, gi) => {
        const y0 = 132 + gi * 258
        return (
          <g key={g.label}>
            <text className="svg-eyebrow" x="0" y={y0 + 14}>{g.label.toUpperCase()}</text>
            <line className="svg-rule" x1="0" x2="360" y1={y0 + 26} y2={y0 + 26} />
            {g.nodes.map((n, i) => {
              const y = y0 + 40 + i * 70
              return (
                <g key={n.t}>
                  <rect className="svg-node" x="0" y={y} width="360" height="60" rx="12" />
                  <rect className="svg-node-bar" x="0" y={y + 13} width="3" height="34" />
                  <text className="svg-node-t svg-node-t--m" x="18" y={y + 26}>{n.t}</text>
                  <text className="svg-node-s svg-node-s--m" x="18" y={y + 46}>{n.s}</text>
                </g>
              )
            })}
          </g>
        )
      })}
      <text className="svg-foot svg-foot--m" x="180" y="676" textAnchor="middle">Segments explored in the proposal</text>
    </svg>
  )
}
