/** A small rover on a made-up Jezero-like map. Distances are metres; the science sites are real names. */

export const SITES = [
  { id: 'lander', name: 'Lander', nameAr: 'مركبة الهبوط', x: 80, y: 220, fact: 'The rover starts beside its lander, as Perseverance did in Jezero Crater.', factAr: 'يبدأ الجوّال بجانب مركبة هبوطه، كما فعل برسفيرنس في فوهة يزيرو.' },
  { id: 'delta', name: 'River delta', nameAr: 'دلتا النهر', x: 260, y: 90, fact: 'Jezero once held a lake. A river built a delta of layered mud, a good place to look for ancient life.', factAr: 'كانت يزيرو بحيرة. بنى نهر دلتا من طين متطبق، وهو مكان جيد للبحث عن حياة قديمة.' },
  { id: 'rock', name: 'Layered rock', nameAr: 'صخر متطبق', x: 390, y: 200, fact: 'Layers can record changing water, wind and chemistry over time.', factAr: 'يمكن للطبقات أن تسجّل تغيّر الماء والرياح والكيمياء عبر الزمن.' },
  { id: 'sample', name: 'Sample cache', nameAr: 'مخبأ العينات', x: 180, y: 300, fact: 'Perseverance seals rock cores in tubes so a later mission could bring some to Earth.', factAr: 'يغلق برسفيرنس عيّنات الصخر في أنابيب حتى تعيدها مهمة لاحقة إلى الأرض.' },
] as const

export type SiteId = (typeof SITES)[number]['id']

export type Rover = {
  x: number
  y: number
  heading: number
  battery: number
  samples: SiteId[]
  day: number
  dust: boolean
  status: 'driving' | 'won' | 'stranded'
}

export const MAP = { w: 480, h: 360 }

export function startRover(): Rover {
  return { x: 80, y: 220, heading: 0, battery: 100, samples: [], day: 1, dust: false, status: 'driving' }
}

export function drive(rover: Rover, turn: number, throttle: number, dt: number): Rover {
  if (rover.status !== 'driving') return rover
  const heading = rover.heading + turn * 1.8 * dt
  const speed = throttle * (rover.dust ? 18 : 32)
  let x = rover.x + Math.cos(heading) * speed * dt
  let y = rover.y + Math.sin(heading) * speed * dt
  x = Math.max(16, Math.min(MAP.w - 16, x))
  y = Math.max(16, Math.min(MAP.h - 16, y))
  const drain = (Math.abs(throttle) * 7 + Math.abs(turn) * 2) * dt * (rover.dust ? 1.4 : 1)
  const sun = rover.dust ? 1.2 : 4.5
  const battery = Math.max(0, Math.min(100, rover.battery - drain + sun * dt * 0.15))
  const next: Rover = { ...rover, x, y, heading, battery }
  if (battery <= 0) next.status = 'stranded'
  return next
}

export function nearby(rover: Rover, radius = 22) {
  return SITES.find((site) => Math.hypot(site.x - rover.x, site.y - rover.y) <= radius) ?? null
}

export function collect(rover: Rover): Rover {
  const site = nearby(rover)
  if (!site || site.id === 'lander' || rover.samples.includes(site.id) || rover.status !== 'driving') return rover
  const samples = [...rover.samples, site.id]
  return { ...rover, samples, status: samples.length >= 3 ? 'won' : 'driving' }
}

export function nextDay(rover: Rover): Rover {
  if (rover.status === 'won') return rover
  return { ...rover, day: rover.day + 1, battery: Math.min(100, rover.battery + (rover.dust ? 18 : 55)), dust: rover.day % 4 === 0, status: rover.status === 'stranded' ? 'driving' : rover.status }
}
