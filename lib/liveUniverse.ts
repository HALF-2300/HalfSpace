/** News and missions for /live and /missions. Every entry names a source; nothing here is predicted as if it had happened. */

/** When the entries below were last checked against their sources. */
export const CHECKED = '16 December 2026'

export interface Discovery {
  id: string
  date: string
  title: string
  description: string
  source: string
  sourceUrl: string
  icon: string
}

export interface Mission {
  id: string
  name: string
  agency: string
  status: 'planned' | 'active' | 'completed'
  launchYear: number
  /** The launch in words, e.g. "Planned for mid-2027". */
  launch: string
  destination: string
  description: string
  objectives: string[]
  icon: string
  sourceUrl: string
}

/** Newest first. */
export const DISCOVERIES: Discovery[] = [
  {
    id: 'roman-launch', date: '30 August 2026', icon: '🔭', source: 'NASA',
    title: 'The Roman Space Telescope leaves Earth',
    description: 'NASA’s Nancy Grace Roman Space Telescope was launched from Florida. It sees the sky with about 100 times the field of view of Hubble’s infrared camera, to study dark energy and find planets around other stars.',
    sourceUrl: 'https://science.nasa.gov/mission/roman-space-telescope/roman-launch/',
  },
  {
    id: 'artemis-2', date: 'April 2026', icon: '🌙', source: 'NASA',
    title: 'People fly around the Moon again',
    description: 'Artemis II carried four astronauts around the Moon and safely home. No crew had travelled there since Apollo 17 in 1972.',
    sourceUrl: 'https://www.nasa.gov/mission/artemis-ii/',
  },
  {
    id: 'sapphire-canyon', date: 'September 2025', icon: '🔴', source: 'NASA',
    title: 'A Mars rock with a possible sign of ancient life',
    description: 'A sample taken by the Perseverance rover has minerals and textures that microbes could have made. Chemistry without life could also explain them, so scientists call it a “potential biosignature”, not a discovery of life.',
    sourceUrl: 'https://www.nasa.gov/news-release/nasa-says-mars-rover-discovered-potential-biosignature-last-year/',
  },
  {
    id: 'gw231123', date: 'July 2025', icon: '⚫', source: 'LIGO',
    title: 'The heaviest black hole merger seen so far in gravitational waves',
    description: 'Two black holes joined to make one of about 225 times the Sun’s mass. The signal reached Earth in November 2023, and the result was announced in 2025.',
    sourceUrl: 'https://www.ligo.caltech.edu/news/ligo20250715',
  },
  {
    id: '3i-atlas', date: 'July 2025', icon: '☄️', source: 'NASA',
    title: 'A comet from another star system',
    description: 'Comet 3I/ATLAS is only the third object ever seen passing through the Solar System from outside it. It was no danger to Earth.',
    sourceUrl: 'https://science.nasa.gov/solar-system/comets/3i-atlas/',
  },
  {
    id: 'jades-gs-z14-0', date: 'May 2024', icon: '🌌', source: 'NASA',
    title: 'Webb finds a galaxy from 290 million years after the Big Bang',
    description: 'JADES-GS-z14-0 was the most distant galaxy known when it was announced. It is brighter than most astronomers expected for such an early time.',
    sourceUrl: 'https://science.nasa.gov/blogs/webb/2024/05/30/nasas-james-webb-space-telescope-finds-most-distant-known-galaxy/',
  },
]

export const MISSIONS: Mission[] = [
  {
    id: 'juice', name: 'Juice', agency: 'ESA', status: 'active', launchYear: 2023, launch: 'Launched April 2023, arrives 2031', destination: 'Jupiter’s icy moons', icon: '🪐',
    description: 'On its way to study Ganymede, Callisto and Europa, and then to orbit Ganymede.',
    objectives: ['Study three icy moons', 'Look for oceans under the ice', 'Orbit Ganymede'],
    sourceUrl: 'https://www.esa.int/Science_Exploration/Space_Science/Juice_factsheet',
  },
  {
    id: 'psyche', name: 'Psyche', agency: 'NASA', status: 'active', launchYear: 2023, launch: 'Launched October 2023, arrives 2029', destination: 'Asteroid Psyche', icon: '⚙️',
    description: 'Travelling to an asteroid rich in metal, which may be part of the core of a small early planet.',
    objectives: ['Find out what the asteroid is made of', 'Map its surface', 'Learn how planets’ cores form'],
    sourceUrl: 'https://science.nasa.gov/mission/psyche/',
  },
  {
    id: 'europa-clipper', name: 'Europa Clipper', agency: 'NASA', status: 'active', launchYear: 2024, launch: 'Launched October 2024, arrives 2030', destination: 'Europa, a moon of Jupiter', icon: '🧊',
    description: 'Will fly past Europa dozens of times to learn whether the ocean under its ice could support life.',
    objectives: ['Measure the ice shell', 'Study what the ocean is made of', 'Map the surface'],
    sourceUrl: 'https://science.nasa.gov/mission/europa-clipper/',
  },
  {
    id: 'artemis-2', name: 'Artemis II', agency: 'NASA', status: 'completed', launchYear: 2026, launch: 'Flown in April 2026', destination: 'Around the Moon', icon: '🌙',
    description: 'Took four astronauts around the Moon and home again.',
    objectives: ['Test the Orion spacecraft with a crew', 'Fly past the Moon'],
    sourceUrl: 'https://www.nasa.gov/mission/artemis-ii/',
  },
  {
    id: 'roman', name: 'Nancy Grace Roman Space Telescope', agency: 'NASA', status: 'active', launchYear: 2026, launch: 'Launched August 2026', destination: 'L2, 1.5 million km from Earth', icon: '🔭',
    description: 'Takes wide, sharp infrared pictures of the sky.',
    objectives: ['Study dark energy', 'Find planets around other stars', 'Survey billions of galaxies'],
    sourceUrl: 'https://science.nasa.gov/mission/roman-space-telescope/roman-launch/',
  },
  {
    id: 'artemis-3', name: 'Artemis III', agency: 'NASA', status: 'planned', launchYear: 2027, launch: 'Planned for 2027', destination: 'Orbit around Earth', icon: '👨‍🚀',
    description: 'A crew will practise docking with the new Moon landers while still close to home. It is no longer planned to land.',
    objectives: ['Dock Orion with a lander', 'Prepare for a landing'],
    sourceUrl: 'https://www.nasa.gov/mission/artemis-iii/',
  },
  {
    id: 'artemis-4', name: 'Artemis IV', agency: 'NASA', status: 'planned', launchYear: 2028, launch: 'Planned for 2028', destination: 'The Moon’s surface', icon: '🌕',
    description: 'Planned as the first landing of people on the Moon since 1972.',
    objectives: ['Land astronauts on the Moon', 'Explore near the south pole'],
    sourceUrl: 'https://www.nasa.gov/mission/artemis-iv/',
  },
  {
    id: 'dragonfly', name: 'Dragonfly', agency: 'NASA', status: 'planned', launchYear: 2028, launch: 'Planned for July 2028, arrives 2034', destination: 'Titan, a moon of Saturn', icon: '🚁',
    description: 'A car-sized drone with eight rotors that will fly from place to place in Titan’s thick air.',
    objectives: ['Study chemistry like that before life began', 'Visit many different places'],
    sourceUrl: 'https://science.nasa.gov/mission/dragonfly/',
  },
  {
    id: 'tianwen-3', name: 'Tianwen-3', agency: 'China', status: 'planned', launchYear: 2028, launch: 'Planned for 2028', destination: 'Mars and back', icon: '🔴',
    description: 'Aims to bring the first samples from Mars to Earth, around 2031.',
    objectives: ['Collect rock and soil', 'Bring them home to study'],
    sourceUrl: 'https://www.planetary.org/space-missions/mars-sample-return',
  },
]

export const getUpcomingMissions = () => MISSIONS.filter((mission) => mission.status === 'planned')

export const STATUS_COLOR: Record<Mission['status'], string> = { planned: '#60a5fa', active: '#4ade80', completed: '#9ca3af' }
