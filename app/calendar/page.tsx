import Link from 'next/link'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import CalendarList from '@/components/sky/CalendarList'
import { calendar, ECLIPSES, eclipseTitle, SHOWERS } from '@/lib/sky/events'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/calendar')

// Worked out when the site is built; the list hides events that have passed since.
const from = Date.now()
const events = calendar(from - 86_400_000, Date.UTC(new Date(from).getUTCFullYear() + 2, 0, 1))
const link = 'inline-block py-1 text-purple-300 underline-offset-4 hover:underline'

export default function CalendarPage() {
  return (
    <div className="relative z-10 mx-auto max-w-4xl px-4 pb-16 pt-28 sm:px-6">
      <Breadcrumbs items={[['Astronomy calendar', '/calendar']]} />
      <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">Astronomy calendar</h1>
      <p className="mt-4 text-lg leading-relaxed text-gray-300">
        Eclipses, meteor showers, Moon phases and the best times to see each planet, from now to the end of {new Date(from).getUTCFullYear() + 1}. For what is up from your city right now, see{' '}
        <Link href="/tonight" className="text-purple-300 underline underline-offset-4">tonight’s sky</Link>.
      </p>
      <CalendarList events={events} />

      <div className="mt-16 grid gap-10 sm:grid-cols-2">
        <section aria-labelledby="eclipses">
          <h2 id="eclipses" className="text-2xl font-bold text-white">Coming eclipses</h2>
          <ul className="mt-3">
            {ECLIPSES.filter((e) => e.time > from).map((e) => (
              <li key={e.slug}><Link href={`/calendar/${e.slug}`} className={link}>{eclipseTitle(e)}, {new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(e.time)}</Link></li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="showers">
          <h2 id="showers" className="text-2xl font-bold text-white">Meteor showers</h2>
          <ul className="mt-3">
            {SHOWERS.map((s) => <li key={s.slug}><Link href={`/calendar/${s.slug}`} className={link}>{s.name}</Link></li>)}
            <li><Link href="/calendar/full-moons" className={link}>Full Moon dates</Link></li>
          </ul>
        </section>
      </div>
      <p className="mt-12 text-sm leading-relaxed text-gray-400">
        Moon phases, seasons and planet events are computed from NASA JPL orbital elements and a lunar theory, usually to within about 15 minutes. Eclipse times and paths follow NASA’s eclipse catalogues, and meteor shower data
        the International Meteor Organization’s working list.
      </p>
    </div>
  )
}
