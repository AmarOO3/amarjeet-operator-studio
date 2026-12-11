import type { ReactNode } from 'react'
export default function Callout({ label, children, tone = 'accent' }: { label: string; children: ReactNode; tone?: 'accent' | 'coral' | 'muted' }) {
  return (
    <aside className={`callout callout--${tone}`}>
      <span className="eyebrow">{label}</span>
      <div>{children}</div>
    </aside>
  )
}
