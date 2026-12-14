type Kind = 'documented' | 'recommendation' | 'proposed' | 'progress' | 'target' | 'sim' | 'pending' | 'live'
export default function Tag({ kind, children }: { kind: Kind; children: string }) {
  return <span className={`tag tag--${kind}`}>{children}</span>
}
