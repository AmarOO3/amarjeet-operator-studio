/** Original line-art spur gear, generated geometrically (no external imagery). */
export function gearPath(cx: number, cy: number, rOut: number, rIn: number, teeth: number, rot = 0) {
  const step = (Math.PI * 2) / teeth
  const pts: string[] = []
  for (let i = 0; i < teeth; i++) {
    const a = rot + i * step
    const f = [0.0, 0.18, 0.5, 0.68]
    const rs = [rIn, rOut, rOut, rIn]
    f.forEach((p, j) => {
      const ang = a + p * step
      pts.push(`${(cx + Math.cos(ang) * rs[j]).toFixed(1)} ${(cy + Math.sin(ang) * rs[j]).toFixed(1)}`)
    })
  }
  return `M${pts.join('L')}Z`
}

export function GearArt({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 640 480" role="img" aria-label="Line illustration of two meshing gears" preserveAspectRatio="xMidYMid slice">
      <g fill="none" stroke="currentColor" strokeLinejoin="round">
        <g className="gear gear--a"><path d={gearPath(250, 250, 190, 160, 28, 0.05)} strokeWidth="2" />
        <circle cx="250" cy="250" r="128" strokeWidth="1" />
        <circle cx="250" cy="250" r="96" strokeWidth="1" />
        <circle cx="250" cy="250" r="36" strokeWidth="2" />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const a = (i * Math.PI) / 3
          return <circle key={i} cx={250 + Math.cos(a) * 66} cy={250 + Math.sin(a) * 66} r="12" strokeWidth="1" />
        })}
        </g>
        <g className="gear gear--b"><path d={gearPath(536, 118, 92, 74, 14, 0.12)} strokeWidth="2" />
        <circle cx="536" cy="118" r="52" strokeWidth="1" />
        <circle cx="536" cy="118" r="18" strokeWidth="2" /></g>
        <path d="M60 250h380M250 60v380" strokeWidth="0.75" strokeDasharray="2 7" opacity=".6" />
      </g>
    </svg>
  )
}
