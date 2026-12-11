import { useEffect, useRef, useState, type ReactNode } from 'react'

export type Chapter = { id: string; title: string }

function ReadProgress() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const d = document.documentElement
      const p = d.scrollTop / Math.max(1, d.scrollHeight - d.clientHeight)
      if (ref.current) ref.current.style.transform = `scaleX(${Math.min(1, Math.max(0, p))})`
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', on, { passive: true })
    return () => { window.removeEventListener('scroll', on); if (raf) cancelAnimationFrame(raf) }
  }, [])
  return <div className="read-progress" aria-hidden="true"><div ref={ref} /></div>
}

export function ChapterLayout({ chapters, children }: { chapters: Chapter[]; children: ReactNode }) {
  const [active, setActive] = useState(chapters[0].id)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      let cur = chapters[0].id
      for (const c of chapters) {
        const el = document.getElementById(c.id)
        if (el && el.getBoundingClientRect().top <= (parseFloat(getComputedStyle(el).scrollMarginTop) || 100) + 90) cur = c.id
      }
      setActive(cur)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (raf) cancelAnimationFrame(raf) }
  }, [chapters])

  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }

  return (
    <div className="container">
      <ReadProgress />
      <div className="case">
        <aside className="case__rail">
          <nav aria-label="Chapters">
            <span className="eyebrow eyebrow--muted">Chapters</span>
            <ol>
              {chapters.map((c, i) => (
                <li key={c.id}>
                  <a href={`#${c.id}`} className={active === c.id ? 'is-active' : ''} aria-current={active === c.id ? 'true' : undefined}>
                    <span className="mono">{String(i + 1).padStart(2, '0')}</span>{c.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>
        <div className="case__select">
          <label htmlFor="chapter-select" className="eyebrow eyebrow--muted">Jump to chapter</label>
          <select id="chapter-select" value={active} onChange={(e) => jump(e.target.value)}>
            {chapters.map((c, i) => <option key={c.id} value={c.id}>{String(i + 1).padStart(2, '0')} — {c.title}</option>)}
          </select>
        </div>
        <article className="case__article">{children}</article>
      </div>
    </div>
  )
}

export function Chapter({ id, n, title, children }: { id: string; n: number; title: string; children: ReactNode }) {
  return (
    <section id={id} className="chapter" aria-labelledby={`${id}-h`}>
      <span className="eyebrow">Chapter {String(n).padStart(2, '0')}</span>
      <h2 id={`${id}-h`} className="h2">{title}</h2>
      <div className="chapter__body">{children}</div>
    </section>
  )
}
