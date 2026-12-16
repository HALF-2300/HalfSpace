import Link from 'next/link'
import { DISCOVERIES } from '@/lib/liveUniverse'

/** The latest real milestones, each linked to its source. */
export default function SpaceNews() {
  return (
    <section className="rounded-3xl border border-purple-500/30 bg-white/5 p-6">
      <h2 className="text-2xl font-bold text-white">Recent discoveries and milestones</h2>
      <ul className="mt-5 grid gap-4 md:grid-cols-3">
        {DISCOVERIES.slice(0, 3).map((item) => (
          <li key={item.id} className="rounded-xl border border-white/10 p-4">
            <span className="text-sm text-white/70">{item.date}</span>
            <h3 className="mt-1 font-bold text-white">{item.title}</h3>
            <p className="mt-2 text-sm text-gray-300">{item.description}</p>
            <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm text-purple-300 underline underline-offset-4">Source: {item.source}</a>
          </li>
        ))}
      </ul>
      <p className="mt-5"><Link href="/live" className="text-purple-300 underline underline-offset-4">More news and missions</Link></p>
    </section>
  )
}
