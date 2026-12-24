/** Night-sky targets for the telescope game. Positions come from the same sky code as Tonight. */

export const TARGETS = [
  { id: 'moon', kind: 'body' as const, name: 'The Moon', nameAr: 'القمر', hint: 'The brightest object after the Sun. Its phase changes night by night.', hintAr: 'ألمع جرم بعد الشمس. ويتغير طوره ليلة بعد ليلة.' },
  { id: 'jupiter', kind: 'body' as const, name: 'Jupiter', nameAr: 'المشتري', hint: 'A steady cream-white point. Binoculars show its four large moons.', hintAr: 'نقطة بيضاء كريمية ثابتة. تُظهر المناظير أقماره الأربعة الكبيرة.' },
  { id: 'saturn', kind: 'body' as const, name: 'Saturn', nameAr: 'زحل', hint: 'Yellowish and steady. A small telescope shows the rings.', hintAr: 'مائل إلى الصفرة وثابت. يُظهر تلسكوب صغير الحلقات.' },
  { id: 'mars', kind: 'body' as const, name: 'Mars', nameAr: 'المريخ', hint: 'A steady orange point, not a twinkling star.', hintAr: 'نقطة برتقالية ثابتة، لا نجم يتلألأ.' },
  { id: 'orion', kind: 'figure' as const, name: 'Orion', nameAr: 'الجبار', hint: 'Three stars in a short row: Orion’s belt.', hintAr: 'ثلاثة نجوم في صف قصير: حزام الجبار.' },
]

export function hitTarget(lookAz: number, lookAlt: number, targetAz: number, targetAlt: number, fov: number) {
  const dAz = Math.abs(((lookAz - targetAz + 540) % 360) - 180)
  const sep = Math.hypot(dAz * Math.cos((lookAlt * Math.PI) / 180), lookAlt - targetAlt)
  return sep <= Math.max(2.2, fov * 0.08)
}
