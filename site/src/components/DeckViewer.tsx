import { useCallback, useEffect, useRef, useState } from 'react'
import Arrow from './Arrow'

const titles = [
  'Title slide', 'Company snapshot', 'The challenge', 'Market trends: the EV revolution', 'Strategic recommendation',
  'Agricultural gear opportunities', 'Heavy equipment opportunities', 'Capability gap analysis', 'Competitive landscape',
  'Implementation roadmap', 'Projected business impact', 'Risk assessment & mitigation', 'Immediate next steps', 'Closing slide',
]
const OVERFLOW = new Set([11, 12, 13])
const pad = (n: number) => String(n).padStart(2, '0')

export default function DeckViewer() {
  const [i, setI] = useState(0)
  const stage = useRef<HTMLDivElement>(null)
  const go = useCallback((n: number) => setI(Math.max(0, Math.min(titles.length - 1, n))), [])

  useEffect(() => {
    const el = stage.current
    if (!el) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); setI((v) => Math.min(titles.length - 1, v + 1)) }
      if (e.key === 'ArrowLeft') { e.preventDefault(); setI((v) => Math.max(0, v - 1)) }
    }
    el.addEventListener('keydown', onKey)
    return () => el.removeEventListener('keydown', onKey)
  }, [])

  const n = i + 1
  return (
    <div className="deck">
      <div className="deck__stage" ref={stage} tabIndex={0} role="group" aria-roledescription="carousel" aria-label="Original presentation, 14 slides. Use left and right arrow keys.">
        <img key={n} src={`/evidence/slides/slide-${pad(n)}.jpg`} width={1600} height={900} loading={i === 0 ? 'eager' : 'lazy'} decoding="async"
          alt={`Slide ${n} of 14: ${titles[i]}. Rendered from the original file.`} />
      </div>
      <div className="deck__bar">
        <button className="btn" onClick={() => go(i - 1)} disabled={i === 0} aria-label="Previous slide"><span style={{ transform: 'scaleX(-1)', display: 'inline-flex' }}><Arrow /></span></button>
        <p className="deck__count" aria-live="polite"><span className="mono">{pad(n)} / 14</span> <span>{titles[i]}</span></p>
        <button className="btn" onClick={() => go(i + 1)} disabled={i === titles.length - 1} aria-label="Next slide"><Arrow /></button>
      </div>
      {OVERFLOW.has(n) && (
        <p className="deck__note">In the original file this slide’s content runs past the bottom edge of the slide frame, so the render is cropped. Nothing has been altered; the full text of the slide is covered in the chapters above.</p>
      )}
      <ul className="deck__thumbs" aria-label="Slide thumbnails">
        {titles.map((t, k) => (
          <li key={t}>
            <button onClick={() => go(k)} className={k === i ? 'is-active' : ''} aria-label={`Go to slide ${k + 1}: ${t}`} aria-current={k === i ? 'true' : undefined}>
              <img src={`/evidence/slides/thumb-${pad(k + 1)}.jpg`} width={320} height={180} loading="lazy" alt="" />
              <span className="mono">{pad(k + 1)}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
