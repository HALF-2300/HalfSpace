/** A short tour of an ISS-like station. Orbit numbers are the real station's typical values. */

export const ISS = {
  altitudeKm: 420,
  speedKmS: 7.66,
  periodMin: 92.9,
  crew: 7,
}

export const MODULES = [
  {
    id: 'cupola',
    name: 'Cupola',
    nameAr: 'القبة',
    task: 'Watch one sunrise. The station sees about 16 sunrises a day.',
    taskAr: 'راقب شروقًا واحدًا. ترى المحطة نحو 16 شروقًا في اليوم.',
    fact: 'From 420 km up, the horizon is about 2,300 km away. You are still well inside Earth’s gravity: that is why you keep falling around the planet.',
    factAr: 'من ارتفاع 420 كم يبعد الأفق نحو 2300 كم. وما زلت داخل جاذبية الأرض، ولهذا تظل تسقط حول الكوكب.',
  },
  {
    id: 'lab',
    name: 'Destiny lab',
    nameAr: 'مختبر دستني',
    task: 'Drop two balls. In free fall they float together.',
    taskAr: 'أسقط كرتين. في السقوط الحر تطفوان معًا.',
    fact: 'Astronauts are not beyond gravity. They, the air and the station all accelerate toward Earth together, so nothing presses them to a floor.',
    factAr: 'رواد الفضاء ليسوا خارج الجاذبية. هم والهواء والمحطة يتسارعون نحو الأرض معًا، فلا شيء يضغطهم إلى أرضية.',
  },
  {
    id: 'sleep',
    name: 'Crew quarters',
    nameAr: 'أماكن النوم',
    task: 'Strap into a sleep bag so you do not drift into a vent.',
    taskAr: 'اربط نفسك بكيس النوم حتى لا تنجرف إلى فتحة تهوية.',
    fact: 'Sleeping bags attach to the wall. Without a strap, a sleeper would float and bump into equipment.',
    factAr: 'تُثبَّت أكياس النوم على الجدار. ومن دون رباط يطفو النائم ويصطدم بالمعدات.',
  },
  {
    id: 'exercise',
    name: 'Exercise',
    nameAr: 'التمرين',
    task: 'Finish a 20-minute session. Bone and muscle fade without load.',
    taskAr: 'أنهِ حصة عشرين دقيقة. يضعف العظم والعضل من دون حمل.',
    fact: 'Crew exercise about two hours a day. Legs and spine lose bone when they no longer carry body weight.',
    factAr: 'يتمرن الطاقم نحو ساعتين يوميًا. تفقد الساقان والعمود الفقري بعض العظم حين لا يحملان وزن الجسم.',
  },
  {
    id: 'airlock',
    name: 'Airlock',
    nameAr: 'غرفة العزل',
    task: 'Check the suit: pressure, oxygen, then the tether.',
    taskAr: 'افحص البدلة: الضغط ثم الأكسجين ثم حبل الربط.',
    fact: 'A spacesuit is a tiny spacecraft. Outside, there is no air to breathe and the Sun’s ultraviolet is fierce.',
    factAr: 'بدلة الفضاء مركبة صغيرة. في الخارج لا هواء للتنفس، وأشعة الشمس فوق البنفسجية قاسية.',
  },
  {
    id: 'garden',
    name: 'Plant garden',
    nameAr: 'حديقة النباتات',
    task: 'Water a plant. In orbit, water forms blobs, not streams.',
    taskAr: 'اسقِ نبتة. في المدار يتكوّن الماء كتلًا لا جداول.',
    fact: 'Surface tension pulls water into floating beads. Roots still need water and air carried to them.',
    factAr: 'يسحب التوتر السطحي الماء إلى خرزات طافية. وما زالت الجذور تحتاج ماءً وهواءً يصلان إليها.',
  },
] as const

export type ModuleId = (typeof MODULES)[number]['id']

export type StationSave = { done: ModuleId[]; started: string }

export function readStation(raw: string | null): StationSave {
  try {
    const value = JSON.parse(raw ?? 'null') as Partial<StationSave> | null
    const done = Array.isArray(value?.done) ? MODULES.map((m) => m.id).filter((id) => value!.done!.includes(id)) : []
    return { done, started: typeof value?.started === 'string' ? value.started : new Date().toISOString() }
  } catch {
    return { done: [], started: new Date().toISOString() }
  }
}

export function completeModule(save: StationSave, id: ModuleId): StationSave {
  return save.done.includes(id) ? save : { ...save, done: [...save.done, id] }
}
