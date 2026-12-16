import Link from 'next/link'
import { notFound } from 'next/navigation'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import ShareButton from '@/components/ShareButton'
import { DAY, moonPhaseName, moonState } from '@/lib/sky/astro'
import { ECLIPSES, eclipseTitle, SHOWERS, showerPeaks, type Eclipse, type Shower } from '@/lib/sky/events'
import { pageMetadata } from '@/utils/pageMetadata'

export const dynamicParams = false
export const generateStaticParams = () => [...SHOWERS, ...ECLIPSES].map(({ slug }) => ({ slug }))

const long = (t: number) => new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(t)
const clock = (t: number) => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' }).format(t)
const peaks = (shower: Shower) => showerPeaks(shower, Date.now() - DAY, Date.now() + 3 * 366 * DAY).slice(0, 3)

export function generateMetadata({ params }: { params: { slug: string } }) {
  const path = `/calendar/${params.slug}`
  const shower = SHOWERS.find((s) => s.slug === params.slug)
  if (shower) {
    const [next] = peaks(shower)
    return pageMetadata(path, {
      title: `${shower.name} Meteor Shower ${new Date(next).getUTCFullYear()}: Peak and Tips`,
      description: `The ${shower.name} next peak on ${long(next)}. When and where to look, how many meteors to expect, how bright the Moon will be, and where they come from.`,
    })
  }
  const eclipse = ECLIPSES.find((e) => e.slug === params.slug)
  if (!eclipse) return {}
  return pageMetadata(path, {
    title: `${eclipseTitle(eclipse)}, ${long(eclipse.time)}`,
    description: `Where and when to see the ${eclipseTitle(eclipse).toLowerCase()} of ${long(eclipse.time)}${eclipse.duration ? `, lasting up to ${eclipse.duration}` : ''}, and how to watch it safely.`,
  })
}

export default function EventPage({ params }: { params: { slug: string } }) {
  const shower = SHOWERS.find((s) => s.slug === params.slug)
  const eclipse = ECLIPSES.find((e) => e.slug === params.slug)
  if (!shower && !eclipse) notFound()
  const title = shower ? `${shower.name} meteor shower` : `${eclipseTitle(eclipse!)}, ${long(eclipse!.time)}`
  return (
    <article className="relative z-10 mx-auto max-w-3xl px-4 pb-16 pt-28 text-lg leading-relaxed text-gray-200 sm:px-6">
      <Breadcrumbs items={[['Astronomy calendar', '/calendar'], [shower ? shower.name : eclipseTitle(eclipse!), `/calendar/${params.slug}`]]} />
      <h1 className="mt-4 text-4xl font-bold leading-tight text-white sm:text-5xl">{title}</h1>
      {shower ? <ShowerBody shower={shower} /> : <EclipseBody eclipse={eclipse!} />}
      <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-base font-semibold text-purple-300">
        <ShareButton title={title} />
        <Link href="/calendar" className="hover:text-purple-200">All events</Link>
        <Link href="/tonight" className="hover:text-purple-200">Tonight’s sky</Link>
        <Link href={shower ? '/comets' : eclipse!.body === 'solar' ? '/sun' : '/moon'} className="hover:text-purple-200">
          {shower ? 'About comets' : eclipse!.body === 'solar' ? 'About the Sun' : 'About the Moon'}
        </Link>
      </div>
    </article>
  )
}

function Facts({ items }: { items: [string, string][] }) {
  return (
    <dl className="mt-8 grid gap-3 sm:grid-cols-2">
      {items.map(([label, value]) => (
        <div key={label} className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
          <dt className="text-sm text-gray-400">{label}</dt>
          <dd className="mt-1 text-base font-semibold text-white">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

const Heading = ({ children }: { children: React.ReactNode }) => <h2 className="mt-10 text-2xl font-bold text-white">{children}</h2>

function ShowerBody({ shower }: { shower: Shower }) {
  const next = peaks(shower)
  const moon = moonState(next[0])
  const lit = Math.round(moon.illuminated * 100)
  // The radiant never climbs above the horizon beyond these latitudes.
  const limit = Math.round(shower.dec > 0 ? shower.dec - 90 : shower.dec + 90)
  const where =
    Math.abs(shower.dec) < 25
      ? 'Both hemispheres'
      : `${shower.dec > 0 ? 'Best in the northern' : 'Best in the southern'} hemisphere; not visible ${shower.dec > 0 ? 'south' : 'north'} of about ${Math.abs(limit)}° ${limit < 0 ? 'south' : 'north'}`
  return (
    <>
      <p className="mt-5 text-xl text-white">
        The {shower.name} next peak on <strong>{long(next[0])}</strong>, around {clock(next[0])} UTC.{' '}
        {lit < 30 ? `The Moon will be only ${lit}% lit, so the sky should be dark.` : lit > 70 ? `The Moon will be ${lit}% lit, and its light will hide the fainter meteors.` : `The Moon will be ${lit}% lit, so try to look while it is down.`}
      </p>
      <Facts
        items={[
          ['Active', shower.active],
          ['Meteors an hour, in perfect conditions', `Up to ${shower.zhr}`],
          ['Speed', `${shower.kmPerS} km per second`],
          ['Comes from', shower.parent],
          ['Appears to spread from', shower.constellation],
          ['Where it is seen', where],
        ]}
      />
      {shower.text.map((paragraph) => <p key={paragraph} className="mt-5">{paragraph}</p>)}
      <Heading>How many will you really see?</Heading>
      <p className="mt-3">
        The hourly figure assumes a perfectly dark sky with the meteors’ starting point directly overhead, so real counts are lower. From the countryside, expect perhaps a third to a half of it; from a city, only the brightest few.
      </p>
      <Heading>How to watch</Heading>
      <p className="mt-3">
        Find the darkest place you can, lie back, and look at as much sky as possible rather than straight at {shower.constellation}. Give your eyes 20 minutes to adjust and avoid looking at your phone. No telescope or binoculars are needed. Most showers
        are best between midnight and dawn, when your side of Earth faces forward into the stream.
      </p>
      <Heading>Next peaks</Heading>
      <ul className="mt-3 space-y-2">
        {next.map((t) => {
          const m = moonState(t)
          return <li key={t}><strong className="text-white">{long(t)}</strong>, about {clock(t)} UTC. {moonPhaseName(m.elongation)}, {Math.round(m.illuminated * 100)}% lit.</li>
        })}
      </ul>
      <p className="mt-8 text-base text-gray-400">
        Peak times are computed from Earth’s position in its orbit; a shower can peak an hour or more early or late. Rates and other data: International Meteor Organization working list.
      </p>
    </>
  )
}

function EclipseBody({ eclipse }: { eclipse: Eclipse }) {
  const solar = eclipse.body === 'solar'
  return (
    <>
      <p className="mt-5 text-xl text-white">{eclipse.text[0]}</p>
      <Facts
        items={[
          ['Date', long(eclipse.time)],
          ['Greatest eclipse', `${clock(eclipse.time)} UTC`],
          ...(eclipse.duration ? ([[solar ? `Longest ${eclipse.type === 'total' ? 'totality' : 'ring'} anywhere` : 'Total phase lasts', eclipse.duration]] as [string, string][]) : []),
          ['Type', eclipseTitle(eclipse)],
        ]}
      />
      <Heading>Where it can be seen</Heading>
      <p className="mt-3">{eclipse.where}</p>
      {eclipse.text.slice(1).map((paragraph) => <p key={paragraph} className="mt-5">{paragraph}</p>)}
      <Heading>{solar ? 'Watching safely' : 'How to watch'}</Heading>
      {solar ? (
        <p className="mt-3">
          Never look at the Sun without proper protection: it can damage your eyes permanently, and you feel no pain while it happens. Use eclipse glasses or a handheld viewer that meets the ISO 12312-2 standard. Sunglasses, smoked glass and camera
          filters are not safe. Do not look through binoculars, a telescope or a camera while wearing eclipse glasses.
          {eclipse.type === 'total' ? ' Only during totality itself, when the Sun is completely covered, is it safe to look without them, and only from inside the path of totality.' : ' There is no safe moment to look without them in this eclipse, because part of the Sun is always uncovered.'}
        </p>
      ) : (
        <p className="mt-3">A lunar eclipse is safe to watch with your eyes alone, for as long as you like. Binoculars make the colour and the edge of the shadow easier to see. Everyone who can see the Moon at the time sees the same thing.</p>
      )}
      <p className="mt-8 text-base text-gray-400">
        Times and visibility follow NASA’s eclipse catalogues. Exact times for a solar eclipse depend on where you are: check a local source before you travel.
      </p>
    </>
  )
}
