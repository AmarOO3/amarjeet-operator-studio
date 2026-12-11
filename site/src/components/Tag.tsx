type Kind = 'documented' | 'recommendation' | 'proposed' | 'progress' | 'target' | 'sim' | 'pending'
export default function Tag({ kind, children }: { kind: Kind; children: string }) {
  return <span className={`tag tag--${kind}`}>{children}</span>
}
