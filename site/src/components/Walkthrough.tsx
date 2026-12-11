import { walkthrough } from '../data/site'

/** Renders nothing until a real recording is supplied in data/site.ts. */
export default function Walkthrough({ title }: { title: string }) {
  if (!walkthrough) return null
  return (
    <figure className="walkthrough">
      <video controls preload="metadata" poster={walkthrough.poster} aria-label={title}>
        <source src={walkthrough.src} />
      </video>
      {walkthrough.caption && <figcaption>{walkthrough.caption}</figcaption>}
    </figure>
  )
}
