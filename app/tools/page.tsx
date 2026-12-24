import Link from 'next/link'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/tools')

const GROUPS: [string, [href: string, icon: string, name: string, text: string][]][] = [
  [
    'Look up',
    [
      ['/half', '◐', 'Your half of the sky', 'What is above your horizon now, and what Earth is hiding.'],
      ['/light-now', '💫', 'The light arriving now', 'How old the light is from the Moon, the planets and the stars.'],
      ['/you-are-here', '📍', 'You are here', 'Your address in the universe, starting from your city.'],
      ['/tonight', '🔭', 'Tonight’s sky', 'Which planets are up from your city, when, and where to look.'],
      ['/calendar', '🗓️', 'Astronomy calendar', 'Eclipses, meteor showers, Moon phases and planets at their best.'],
      ['/calendar/full-moons', '🌕', 'Full Moon dates', 'Every full and new Moon, with supermoons marked.'],
    ],
  ],
  [
    'About you',
    [
      ['/tools/birthday-moon', '🌙', 'The Moon on your birthday', 'How it looked the day you were born, as a picture to keep.'],
      ['/tools/age-on-other-planets', '🎂', 'Your age on other planets', 'And when your next birthday is on each of them.'],
      ['/tools/weight-on-other-planets', '🏋️', 'Your weight on other planets', 'And how high you could jump.'],
    ],
  ],
  [
    'Calculate',
    [
      ['/tools/orbit-calculator', '🪐', 'Orbit calculator', 'Period, shape and escape speed for any distance and speed.'],
      ['/tools/redshift-calculator', '🌌', 'Redshift calculator', 'From a galaxy’s redshift to its distance and the age of its light.'],
      ['/tools/time-dilation-calculator', '⏱️', 'Time dilation calculator', 'How much time slows down close to light speed.'],
      ['/planet-comparison', '⚖️', 'Compare the planets', 'Size, gravity, temperature, day and year, side by side.'],
    ],
  ],
  [
    'Simulate',
    [
      ['/universe', '✨', 'The universe in 3D', 'Fly from Earth to the edge of the observable universe.'],
      ['/space/sim-lab', '⭐', 'Astro Sim Lab', 'Simple orbits, star lifetimes and bent light.'],
      ['/space/black-hole-lab', '🕳️', 'Black hole simulator', 'Change a black hole’s mass and watch what happens around it.'],
      ['/space/os', '🖥️', 'HalfSpace OS', 'Run these tools side by side and save your work.'],
    ],
  ],
]

export default function ToolsPage() {
  return (
    <div className="relative z-10 mx-auto max-w-6xl px-4 pb-16 pt-28 text-gray-200 sm:px-6">
      <Breadcrumbs items={[['Tools', '/tools']]} />
      <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">Astronomy tools</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-gray-300">
        Free calculators and simulators that run in your browser. Each one explains the science behind it and says what it leaves out.
      </p>
      {GROUPS.map(([group, tools]) => (
        <section key={group} aria-label={group} className="mt-12">
          <h2 className="text-2xl font-bold text-white">{group}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map(([href, icon, name, text]) => (
              <li key={href}>
                <Link href={href} className="flex h-full gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors hover:border-purple-400/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400">
                  <span aria-hidden="true" className="text-3xl">{icon}</span>
                  <span>
                    <span className="block text-lg font-semibold text-white">{name}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-gray-300">{text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
