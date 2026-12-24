/**
 * Named stars and one nearby galaxy used by HalfSPACE’s “your half of the sky” and “light arriving now”
 * pages. Positions are J2000 right ascension and declination. Distances are approximate catalogue
 * values in light-years, good for looking up, not for precision work.
 */
export type NamedStar = {
  id: string
  ra: number
  dec: number
  ly: number
  names: { en: string; ar: string; es: string; zh: string }
}

const hours = (h: number, m: number, s: number) => (h + m / 60 + s / 3600) * 15
const deg = (sign: 1 | -1, d: number, m: number, s: number) => sign * (d + m / 60 + s / 3600)

export const NAMED_STARS: NamedStar[] = [
  { id: 'sirius', ra: hours(6, 45, 8.9), dec: deg(-1, 16, 42, 58), ly: 8.6, names: { en: 'Sirius', ar: 'الشعرى اليمانية', es: 'Sirio', zh: '天狼星' } },
  { id: 'canopus', ra: hours(6, 23, 57.1), dec: deg(-1, 52, 41, 44), ly: 310, names: { en: 'Canopus', ar: 'سهيل', es: 'Canopus', zh: '老人星' } },
  { id: 'arcturus', ra: hours(14, 15, 39.7), dec: deg(1, 19, 10, 57), ly: 37, names: { en: 'Arcturus', ar: 'السماك الرامح', es: 'Arturo', zh: '大角星' } },
  { id: 'vega', ra: hours(18, 36, 56.3), dec: deg(1, 38, 47, 1), ly: 25, names: { en: 'Vega', ar: 'النسر الواقع', es: 'Vega', zh: '织女星' } },
  { id: 'capella', ra: hours(5, 16, 41.4), dec: deg(1, 45, 59, 53), ly: 43, names: { en: 'Capella', ar: 'العيوق', es: 'Capella', zh: '五车二' } },
  { id: 'rigel', ra: hours(5, 14, 32.3), dec: deg(-1, 8, 12, 6), ly: 860, names: { en: 'Rigel', ar: 'رجل الجبار', es: 'Rigel', zh: '参宿七' } },
  { id: 'procyon', ra: hours(7, 39, 18.1), dec: deg(1, 5, 13, 30), ly: 11.5, names: { en: 'Procyon', ar: 'الشعرى الشامية', es: 'Proción', zh: '南河三' } },
  { id: 'betelgeuse', ra: hours(5, 55, 10.3), dec: deg(1, 7, 24, 25), ly: 550, names: { en: 'Betelgeuse', ar: 'منكب الجوزاء', es: 'Betelgeuse', zh: '参宿四' } },
  { id: 'achernar', ra: hours(1, 37, 42.8), dec: deg(-1, 57, 14, 12), ly: 139, names: { en: 'Achernar', ar: 'آخر النهر', es: 'Achernar', zh: '水委一' } },
  { id: 'hadar', ra: hours(14, 3, 49.4), dec: deg(-1, 60, 22, 23), ly: 390, names: { en: 'Hadar', ar: 'حضار', es: 'Hadar', zh: '马腹一' } },
  { id: 'altair', ra: hours(19, 50, 47.0), dec: deg(1, 8, 52, 6), ly: 16.7, names: { en: 'Altair', ar: 'النسر الطائر', es: 'Altair', zh: '牛郎星' } },
  { id: 'acrux', ra: hours(12, 26, 35.9), dec: deg(-1, 63, 5, 57), ly: 320, names: { en: 'Acrux', ar: 'الصليب الجنوبي', es: 'Ácrux', zh: '十字架二' } },
  { id: 'aldebaran', ra: hours(4, 35, 55.2), dec: deg(1, 16, 30, 33), ly: 65, names: { en: 'Aldebaran', ar: 'الدبران', es: 'Aldebarán', zh: '毕宿五' } },
  { id: 'antares', ra: hours(16, 29, 24.4), dec: deg(-1, 26, 25, 55), ly: 550, names: { en: 'Antares', ar: 'قلب العقرب', es: 'Antares', zh: '心宿二' } },
  { id: 'spica', ra: hours(13, 25, 11.6), dec: deg(-1, 11, 9, 41), ly: 250, names: { en: 'Spica', ar: 'السماك الأعزل', es: 'Espiga', zh: '角宿一' } },
  { id: 'pollux', ra: hours(7, 45, 18.9), dec: deg(1, 28, 1, 34), ly: 34, names: { en: 'Pollux', ar: 'رأس التوأم المؤخر', es: 'Pólux', zh: '北河三' } },
  { id: 'fomalhaut', ra: hours(22, 57, 39.0), dec: deg(-1, 29, 37, 20), ly: 25, names: { en: 'Fomalhaut', ar: 'فم الحوت', es: 'Fomalhaut', zh: '北落师门' } },
  { id: 'deneb', ra: hours(20, 41, 25.9), dec: deg(1, 45, 16, 49), ly: 2600, names: { en: 'Deneb', ar: 'ذنب الدجاجة', es: 'Deneb', zh: '天津四' } },
  { id: 'regulus', ra: hours(10, 8, 22.3), dec: deg(1, 11, 58, 2), ly: 79, names: { en: 'Regulus', ar: 'قلب الأسد', es: 'Régulo', zh: '轩辕十四' } },
  { id: 'polaris', ra: hours(2, 31, 49.1), dec: deg(1, 89, 15, 51), ly: 430, names: { en: 'Polaris', ar: 'الجدي', es: 'Polaris', zh: '北极星' } },
]

export const ANDROMEDA = {
  id: 'andromeda',
  ra: hours(0, 42, 44.3),
  dec: deg(1, 41, 16, 9),
  ly: 2_537_000,
  names: { en: 'Andromeda Galaxy', ar: 'مجرة المرأة المسلسلة', es: 'Galaxia de Andrómeda', zh: '仙女座星系' },
}
