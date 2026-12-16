import Link from 'next/link'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import Faq from '@/components/seo/Faq'
import { fullMoons, moonPhases } from '@/lib/sky/events'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/calendar/full-moons')

const year = new Date().getUTCFullYear()
const YEARS = [year, year + 1, year + 2].filter((y) => y > year || new Date().getUTCMonth() < 11).slice(0, 2)
const date = (t: number) => new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(t)
const time = (t: number) => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' }).format(t)

export default function FullMoonsPage() {
  return (
    <div className="relative z-10 mx-auto max-w-4xl px-4 pb-16 pt-28 text-gray-200 sm:px-6">
      <Breadcrumbs items={[['Astronomy calendar', '/calendar'], ['Full Moon dates', '/calendar/full-moons']]} />
      <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">Full Moon dates {YEARS.join(' and ')}</h1>
      <p className="mt-4 text-lg leading-relaxed text-gray-300">
        Dates and times are in Universal Time (UTC), so they can fall on the day before or after where you live. The Moon looks full for about a day either side.
      </p>
      {YEARS.map((y) => (
        <section key={y} aria-labelledby={`y${y}`} className="mt-10">
          <h2 id={`y${y}`} className="text-2xl font-bold text-white">{y}</h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[440px] text-left">
              <thead className="text-sm text-gray-400">
                <tr><th scope="col" className="py-2 pe-4 font-medium">Date</th><th scope="col" className="py-2 pe-4 font-medium">Time (UTC)</th><th scope="col" className="py-2 pe-4 font-medium">Traditional name</th><th scope="col" className="py-2 font-medium">Distance</th></tr>
              </thead>
              <tbody>
                {fullMoons(Date.UTC(y, 0, 1), Date.UTC(y + 1, 0, 1)).map((m) => (
                  <tr key={m.time} className="border-t border-white/10">
                    <td className="py-2.5 pe-4 font-semibold text-white">{date(m.time)}</td>
                    <td className="py-2.5 pe-4 tabular-nums">{time(m.time)}</td>
                    <td className="py-2.5 pe-4">{m.name}{m.close && <strong className="ms-2 whitespace-nowrap rounded-full bg-purple-600/50 px-2 py-0.5 text-xs text-white">Supermoon</strong>}</td>
                    <td className="py-2.5 tabular-nums">{(Math.round(m.km / 100) * 100).toLocaleString('en-US')} km</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-gray-300">
            New Moons in {y}, best for faint stars: {moonPhases(0, Date.UTC(y, 0, 1), Date.UTC(y + 1, 0, 1)).map((t) => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(t)).join(', ')}.
          </p>
        </section>
      ))}
      <div className="mt-12">
        <Faq
          items={[
            ['What is a supermoon?', 'A full Moon that happens while the Moon is near the closest point of its orbit. There is no official definition; here it means closer than 360,000 km. It looks up to about 14% wider than the most distant full Moon, which is hard to notice without comparing pictures.'],
            ['Why do full Moons have names?', 'The names come from farming and from Native American and European traditions in North America, where they marked the seasons. Other cultures use different ones. The Harvest Moon is the full Moon nearest the September equinox, so it can fall in September or October.'],
            ['How often is there a full Moon?', 'Every 29.5 days on average. That is slightly shorter than most months, so some years have 13 full Moons, and a month with two is said to have a “blue Moon”.'],
          ]}
        />
      </div>
      <p className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-purple-300">
        <Link href="/tonight" className="hover:text-purple-200">See tonight’s Moon</Link>
        <Link href="/moon-phases" className="hover:text-purple-200">Moon phases explained</Link>
        <Link href="/moon" className="hover:text-purple-200">All about the Moon</Link>
      </p>
    </div>
  )
}
