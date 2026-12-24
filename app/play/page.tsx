import Link from 'next/link'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/play')

const MORE: [href: string, icon: string, name: string, text: string][] = [
  ['/journeys/earth-and-moon', '🌕', 'Land on the Moon', 'Fly a lander down by hand, then design a better landing.'],
  ['/play/gravity', '🛰️', 'Gravity Shot', 'One launch, no engines. Bend your path around planets, moons and a black hole.'],
  ['/play/light-speed', '⚡', 'Ride a beam of light', 'Leave the Sun at light speed and find out how big the Solar System really is.'],
  ['/tools/birthday-moon', '🌙', 'The Moon on your birthday', 'See it as it was the day you were born, and keep the picture.'],
  ['/tools/age-on-other-planets', '🎂', 'Your age on other planets', 'Over a hundred on Mercury, perhaps. Not yet one on Neptune.'],
  ['/universe', '🌌', 'Fly the universe in 3D', 'From Earth past every planet, out to the edge of what can be seen.'],
  ['/half', '◐', 'Your half of the sky', 'See which half of the universe is above you right now.'],
  ['/light-now', '💫', 'The light arriving now', 'Find out how old the light is from the Moon, the planets and the stars.'],
  ['/day-on-another-world', '🌅', 'A day on another world', 'Watch the Sun cross the sky of Mars, Titan or Pluto, and see what you would weigh.'],
  ['/what-if', '❓', 'What if?', 'Move Earth, move the Moon, or squeeze the Sun into a black hole, and watch the numbers change.'],
  ['/you-are-here', '📍', 'You are here', 'Read your address in the universe, starting from your city.'],
  ['/tonight', '🔭', 'Tonight’s sky', 'Turn around under the real stars above your city.'],
  ['/space/black-hole-lab', '🕳️', 'Black hole simulator', 'Change its mass and see what happens nearby.'],
  ['/space/sim-lab', '⭐', 'Astro Sim Lab', 'Build orbits and find out how long a star will live.'],
  ['/space/galaxy-swim', '🌀', 'Galaxy Swim', 'Drift through a galaxy. Nothing to win, just look around.'],
  ['/space/os', '🖥️', 'HalfSpace OS', 'Run the tools side by side and keep your results.'],
  ['/play/rocket', '🚀', 'Rocket yard', 'Build a rocket and fly it into orbit. After the burn, gravity decides.'],
  ['/play/planet', '🪐', 'Planet forge', 'Make a world, judge its climate, and try to keep a settlement alive.'],
  ['/play/mars', '🛞', 'Mars drive', 'Collect three samples with a rover, and watch the battery.'],
  ['/play/station', '🛰️', 'Space station', 'Walk the modules and finish a task in each one.'],
  ['/play/telescope', '🔭', 'Telescope night', 'Find tonight’s Moon, planets and Orion from your city.'],
  ['/play/echo', '📡', 'Moon echo', 'Time a ping to the Moon and turn the delay into kilometres.'],
  ['/play/spectrum', '🌈', 'Starlight detective', 'Read the dark lines in starlight to find what a star is made of.'],
  ['/passport', '🛂', 'Space passport', 'See the stamps from the experiences you have finished.'],
]

export default function PlayPage() {
  return (
    <div className="relative z-10 mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6">
      <Breadcrumbs items={[['Play', '/play']]} />
      <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">Play with space</h1>
      <p className="mt-4 max-w-2xl text-lg text-gray-300">Games and simulations with real science in them. Free, in your browser, with no account.</p>
      <Link href="/play/daily" className="mt-8 flex flex-col gap-6 rounded-3xl border border-purple-300/40 bg-gradient-to-br from-purple-700/60 to-blue-800/60 p-6 transition-colors hover:border-purple-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:flex-row sm:items-center sm:p-10">
        <span aria-hidden="true" className="text-6xl">🪐</span>
        <span className="flex-1">
          <span className="block text-3xl font-bold text-white">Cosmic Order</span>
          <span className="mt-2 block text-lg text-purple-100">Today’s challenge: put five things in the right order. Four tries, one new puzzle a day, the same for everyone.</span>
        </span>
        <span className="self-start rounded-xl bg-white px-6 py-3 font-bold text-purple-900 sm:self-center">Play today’s puzzle</span>
      </Link>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {MORE.map(([href, icon, name, text]) => (
          <li key={href}>
            <Link href={href} className="flex h-full gap-5 rounded-3xl border border-white/10 bg-white/[0.05] p-6 transition-colors hover:border-purple-400/60 hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400">
              <span aria-hidden="true" className="text-4xl">{icon}</span>
              <span>
                <span className="block text-xl font-bold text-white">{name}</span>
                <span className="mt-1 block leading-relaxed text-gray-300">{text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
