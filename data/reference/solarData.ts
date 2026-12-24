/**
 * The measured values for the worlds of the Solar System, once, for every page and tool that needs them.
 * From NASA's Planetary Fact Sheet (https://nssdc.gsfc.nasa.gov/planetary/factsheet/), rounded as published.
 * Moon counts: NASA’s moon pages for each planet (https://science.nasa.gov/solar-system/moons/), August 2026. They go up every year or two: check them.
 */
export type WorldId = 'sun' | 'mercury' | 'venus' | 'earth' | 'moon' | 'mars' | 'jupiter' | 'saturn' | 'uranus' | 'neptune' | 'pluto'

export type World = {
  en: string
  ar: string
  es: string
  zh: string
  /** Equatorial. */
  diameterKm: number
  /** 10²⁴ kg */
  mass: number
  /** m/s², at the surface or at the 1 bar level. */
  gravity: number
  /** Sunrise to sunrise (the Sun: one turn). */
  dayHours: number
  /** One orbit (the Moon: around Earth). */
  orbitDays: number
  /** Million km from the Sun (the Moon: from Earth). */
  distance: number
  eccentricity: number
  tilt: number
  /** Mean, °C. */
  temperature: number
  moons: number
  color: string
  /** No solid surface. */
  gas?: true
}

export const WORLDS: Record<WorldId, World> = {
  sun: { en: 'The Sun', ar: 'الشمس', es: 'El Sol', zh: '太阳', diameterKm: 1_391_400, mass: 1_988_400, gravity: 274, dayHours: 609.1, orbitDays: 0, distance: 0, eccentricity: 0, tilt: 7.25, temperature: 5_499, moons: 0, color: '#ffd27a', gas: true },
  mercury: { en: 'Mercury', ar: 'عطارد', es: 'Mercurio', zh: '水星', diameterKm: 4_879, mass: 0.33, gravity: 3.7, dayHours: 4_222.6, orbitDays: 88, distance: 57.9, eccentricity: 0.206, tilt: 0.034, temperature: 167, moons: 0, color: '#a8a29a' },
  venus: { en: 'Venus', ar: 'الزهرة', es: 'Venus', zh: '金星', diameterKm: 12_104, mass: 4.87, gravity: 8.9, dayHours: 2_802, orbitDays: 224.7, distance: 108.2, eccentricity: 0.007, tilt: 177.4, temperature: 464, moons: 0, color: '#e8cf96' },
  earth: { en: 'Earth', ar: 'الأرض', es: 'La Tierra', zh: '地球', diameterKm: 12_756, mass: 5.97, gravity: 9.8, dayHours: 24, orbitDays: 365.2, distance: 149.6, eccentricity: 0.017, tilt: 23.4, temperature: 15, moons: 1, color: '#4f8fe6' },
  moon: { en: 'The Moon', ar: 'القمر', es: 'La Luna', zh: '月球', diameterKm: 3_475, mass: 0.073, gravity: 1.6, dayHours: 708.7, orbitDays: 27.3, distance: 0.384, eccentricity: 0.055, tilt: 6.7, temperature: -20, moons: 0, color: '#c9c5bd' },
  mars: { en: 'Mars', ar: 'المريخ', es: 'Marte', zh: '火星', diameterKm: 6_792, mass: 0.642, gravity: 3.7, dayHours: 24.7, orbitDays: 687, distance: 228, eccentricity: 0.094, tilt: 25.2, temperature: -65, moons: 2, color: '#d0693f' },
  jupiter: { en: 'Jupiter', ar: 'المشتري', es: 'Júpiter', zh: '木星', diameterKm: 142_984, mass: 1_898, gravity: 23.1, dayHours: 9.9, orbitDays: 4_331, distance: 778.5, eccentricity: 0.049, tilt: 3.1, temperature: -110, moons: 115, color: '#d8b48a', gas: true },
  saturn: { en: 'Saturn', ar: 'زحل', es: 'Saturno', zh: '土星', diameterKm: 120_536, mass: 568, gravity: 9, dayHours: 10.7, orbitDays: 10_747, distance: 1_432, eccentricity: 0.052, tilt: 26.7, temperature: -140, moons: 293, color: '#e3c27f', gas: true },
  uranus: { en: 'Uranus', ar: 'أورانوس', es: 'Urano', zh: '天王星', diameterKm: 51_118, mass: 86.8, gravity: 8.7, dayHours: 17.2, orbitDays: 30_589, distance: 2_867, eccentricity: 0.047, tilt: 97.8, temperature: -195, moons: 29, color: '#9ad7e0', gas: true },
  neptune: { en: 'Neptune', ar: 'نبتون', es: 'Neptuno', zh: '海王星', diameterKm: 49_528, mass: 102, gravity: 11, dayHours: 16.1, orbitDays: 59_800, distance: 4_515, eccentricity: 0.01, tilt: 28.3, temperature: -200, moons: 16, color: '#5b7fe0', gas: true },
  pluto: { en: 'Pluto', ar: 'بلوتو', es: 'Plutón', zh: '冥王星', diameterKm: 2_376, mass: 0.013, gravity: 0.62, dayHours: 153.3, orbitDays: 90_560, distance: 5_906.4, eccentricity: 0.244, tilt: 119.5, temperature: -225, moons: 5, color: '#cbb39a' },
}
