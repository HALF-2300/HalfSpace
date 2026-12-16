'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const TOOLS = {
  landing: ['/journeys/earth-and-moon', 'Land on the Moon', 'A journey: fly it, then design it better'],
  tonight: ['/tonight', 'See what’s up tonight', 'Planets, Moon and stars from your city'],
  calendar: ['/calendar', 'Astronomy calendar', 'Eclipses, meteor showers and planets at their best'],
  moons: ['/calendar/full-moons', 'Full Moon dates', 'Every full and new Moon, with supermoons'],
  orbit: ['/tools/orbit-calculator', 'Orbit calculator', 'Try any distance and speed'],
  redshift: ['/tools/redshift-calculator', 'Redshift calculator', 'From redshift to distance and time'],
  dilation: ['/tools/time-dilation-calculator', 'Time dilation calculator', 'How time slows near light speed'],
  explorer: ['/universe', 'Explore in 3D', 'Fly there in your browser'],
  hole: ['/space/black-hole-lab', 'Black hole simulator', 'Change its mass and watch'],
  age: ['/tools/age-on-other-planets', 'Your age on other planets', 'And your next birthday on each'],
  weight: ['/tools/weight-on-other-planets', 'Your weight on other planets', 'And how high you could jump'],
  birthday: ['/tools/birthday-moon', 'The Moon on your birthday', 'How it looked the day you were born'],
  sim: ['/space/sim-lab', 'Astro Sim Lab', 'How mass decides a star’s life'],
  perseids: ['/calendar/perseids', 'Perseid meteor shower', 'Dust from a comet, every August'],
  eclipse: ['/calendar/total-solar-eclipse-august-2027', 'Total solar eclipse, August 2027', 'Where to see it and how to watch safely'],
} as const
type Tool = keyof typeof TOOLS

/** The tools that let a reader try what an article describes. */
const FOR: [RegExp, Tool[]][] = [
  [/^\/(mercury|venus|mars|jupiter|saturn|uranus|neptune|planets|planet-comparison)$/, ['age', 'weight', 'tonight']],
  [/^\/(moon|moon-phases)$/, ['landing', 'birthday', 'tonight']],
  [/^\/(sun|solar-flares|coronal-mass-ejections|solar-wind|space-weather)$/, ['eclipse', 'calendar', 'explorer']],
  [/^\/(earth|solar-system|pluto|asteroid-belt|kuiper-belt|oort-cloud|space-stations|space-debris|missions|future-missions)$/, ['landing', 'orbit', 'explorer']],
  [/^\/(comets|asteroids)$/, ['perseids', 'orbit', 'calendar']],
  [/^\/(stars|protostars|red-giants|white-dwarfs|brown-dwarfs|supernovae|star-clusters|nebulae|distant-stars)$/, ['sim', 'tonight', 'explorer']],
  [/^\/(black-holes|neutron-stars|pulsars|wormholes|gravitational-waves)$/, ['hole', 'dilation', 'orbit']],
  [/^\/(relativity|time-dilation)$/, ['dilation', 'hole', 'orbit']],
  [/^\/(galaxies|quasars|big-bang|cosmology|dark-energy|dark-matter|universe-structure|cosmic-microwave-background|galaxy-map)$/, ['redshift', 'explorer', 'dilation']],
  [/^\/(exoplanets|exomoons|habitable-zone|rogue-planets|astrobiology)$/, ['orbit', 'explorer', 'tonight']],
  [/^\/telescopes$/, ['tonight', 'calendar', 'redshift']],
]

export default function RelatedTools() {
  const pathname = usePathname() ?? ''
  const tools = FOR.find(([pattern]) => pattern.test(pathname))?.[1]
  if (!tools) return null
  return (
    <aside aria-label="Try it yourself" className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h2 className="text-2xl font-bold text-white">Try it yourself</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-3">
        {tools.map((tool) => {
          const [href, name, text] = TOOLS[tool]
          return (
            <li key={tool}>
              <Link href={href} className="block h-full rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors hover:border-purple-400/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400">
                <span className="block text-lg font-semibold text-white">{name}</span>
                <span className="mt-1 block text-sm text-gray-300">{text}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </aside>
  )
}
