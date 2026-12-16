// Builds public/data/stars/constellations.json: stick figures for the brighter constellations.
//
//   node scripts/build-constellations.mjs
//
// Each star below is an approximate position (RA in hours, Dec in degrees, J2000) and magnitude. It is
// matched to the Yale Bright Star Catalogue entry it describes, and the catalogue's position is used.
// A star without a clear match stops the build, so a typing mistake can't reach the sky.
import { readFile, writeFile } from 'node:fs/promises'

const FIGURES = {
  Orion: {
    stars: { Betelgeuse: [5.919, 7.41, 0.5], Rigel: [5.242, -8.2, 0.12], Bellatrix: [5.419, 6.35, 1.64], Mintaka: [5.533, -0.3, 2.23], Alnilam: [5.604, -1.2, 1.7], Alnitak: [5.679, -1.94, 2.05], Saiph: [5.796, -9.67, 2.06], Meissa: [5.585, 9.93, 3.54] },
    lines: 'Betelgeuse Alnitak Saiph Rigel Mintaka Bellatrix Meissa Betelgeuse Bellatrix|Mintaka Alnilam Alnitak',
  },
  Taurus: {
    stars: { Aldebaran: [4.599, 16.51, 0.85], Elnath: [5.438, 28.61, 1.65], zeta: [5.627, 21.14, 3.0], gamma: [4.33, 15.63, 3.65], epsilon: [4.477, 19.18, 3.53], lambda: [4.011, 12.49, 3.47], Alcyone: [3.791, 24.11, 2.87] },
    lines: 'zeta Aldebaran gamma epsilon Elnath|gamma lambda',
  },
  Gemini: {
    stars: { Castor: [7.577, 31.89, 1.98], Pollux: [7.755, 28.03, 1.14], Alhena: [6.629, 16.4, 1.93], Mebsuta: [6.732, 25.13, 2.98], Tejat: [6.383, 22.51, 2.88], Propus: [6.248, 22.51, 3.28], Wasat: [7.335, 21.98, 3.53], Mekbuda: [7.068, 20.57, 3.79] },
    lines: 'Castor Mebsuta Tejat Propus|Pollux Wasat Mekbuda Alhena|Castor Pollux',
  },
  'Canis Major': {
    stars: { Sirius: [6.752, -16.72, -1.46], Mirzam: [6.378, -17.96, 1.98], Wezen: [7.14, -26.39, 1.84], Adhara: [6.977, -28.97, 1.5], Aludra: [7.402, -29.3, 2.45] },
    lines: 'Mirzam Sirius Wezen Adhara|Wezen Aludra',
  },
  'Canis Minor': { stars: { Procyon: [7.655, 5.22, 0.38], Gomeisa: [7.453, 8.29, 2.9] }, lines: 'Procyon Gomeisa' },
  Auriga: {
    stars: { Capella: [5.278, 46.0, 0.08], Menkalinan: [5.992, 44.95, 1.9], theta: [5.995, 37.21, 2.62], Elnath: [5.438, 28.61, 1.65], iota: [4.95, 33.17, 2.69] },
    lines: 'Capella Menkalinan theta Elnath iota Capella',
  },
  Perseus: {
    stars: { Mirfak: [3.405, 49.86, 1.79], Algol: [3.136, 40.96, 2.12], gamma: [3.08, 53.51, 2.93], delta: [3.715, 47.79, 3.01], epsilon: [3.964, 40.01, 2.89], zeta: [3.902, 31.88, 2.85] },
    lines: 'gamma Mirfak delta epsilon zeta|Mirfak Algol',
  },
  Cassiopeia: {
    stars: { Caph: [0.153, 59.15, 2.27], Schedar: [0.675, 56.54, 2.23], gamma: [0.945, 60.72, 2.47], Ruchbah: [1.43, 60.24, 2.68], Segin: [1.907, 63.67, 3.38] },
    lines: 'Caph Schedar gamma Ruchbah Segin',
  },
  'Ursa Major': {
    stars: { Dubhe: [11.062, 61.75, 1.79], Merak: [11.031, 56.38, 2.37], Phecda: [11.897, 53.69, 2.44], Megrez: [12.257, 57.03, 3.31], Alioth: [12.9, 55.96, 1.77], Mizar: [13.399, 54.93, 2.27], Alkaid: [13.792, 49.31, 1.86] },
    lines: 'Alkaid Mizar Alioth Megrez Phecda Merak Dubhe Megrez',
  },
  'Ursa Minor': {
    stars: { Polaris: [2.53, 89.26, 2.02], delta: [17.537, 86.59, 4.36], epsilon: [16.766, 82.04, 4.23], zeta: [15.734, 77.79, 4.32], Kochab: [14.845, 74.16, 2.08], Pherkad: [15.345, 71.83, 3.05], eta: [16.292, 75.76, 4.95] },
    lines: 'Polaris delta epsilon zeta Kochab Pherkad eta zeta',
  },
  Leo: {
    stars: { Regulus: [10.139, 11.97, 1.35], Denebola: [11.818, 14.57, 2.14], Algieba: [10.333, 19.84, 2.61], Zosma: [11.235, 20.52, 2.56], theta: [11.237, 15.43, 3.34], eta: [10.122, 16.76, 3.52], zeta: [10.278, 23.42, 3.44], mu: [9.879, 26.01, 3.88], epsilon: [9.764, 23.77, 2.98] },
    lines: 'Regulus eta Algieba zeta mu epsilon|Algieba Zosma Denebola theta Regulus|Zosma theta',
  },
  Virgo: {
    stars: { Spica: [13.42, -11.16, 0.98], Porrima: [12.694, -1.45, 3.48], delta: [12.927, 3.4, 3.38], Vindemiatrix: [13.036, 10.96, 2.83], zeta: [13.578, -0.6, 3.37], beta: [11.845, 1.76, 3.61] },
    lines: 'Spica Porrima delta Vindemiatrix|Porrima beta|Spica zeta delta',
  },
  Bootes: {
    stars: { Arcturus: [14.261, 19.18, -0.04], Izar: [14.75, 27.07, 2.7], delta: [15.258, 33.31, 3.47], Nekkar: [15.032, 40.39, 3.5], Seginus: [14.535, 38.31, 3.03], rho: [14.531, 30.37, 3.58], eta: [13.911, 18.4, 2.68] },
    lines: 'eta Arcturus Izar delta Nekkar Seginus rho Arcturus',
  },
  Scorpius: {
    stars: { Antares: [16.49, -26.43, 0.96], Dschubba: [16.006, -22.62, 2.32], Graffias: [16.091, -19.81, 2.62], pi: [15.981, -26.11, 2.89], tau: [16.598, -28.22, 2.82], epsilon: [16.836, -34.29, 2.29], zeta: [16.91, -42.36, 3.62], eta: [17.203, -43.24, 3.33], Sargas: [17.622, -43.0, 1.87], kappa: [17.708, -39.03, 2.41], Shaula: [17.56, -37.1, 1.63], mu: [16.864, -38.05, 3.08] },
    lines: 'Graffias Dschubba pi|Dschubba Antares tau epsilon mu zeta eta Sargas kappa Shaula',
  },
  Sagittarius: {
    stars: { Kaus: [18.403, -34.38, 1.85], Nunki: [18.921, -26.3, 2.02], Ascella: [19.044, -29.88, 2.6], delta: [18.35, -29.83, 2.7], lambda: [18.466, -25.42, 2.81], phi: [18.761, -26.99, 3.17], tau: [19.116, -27.67, 3.32], Alnasl: [18.097, -30.42, 2.99] },
    lines: 'Alnasl delta Kaus Alnasl|delta lambda phi delta|phi Nunki tau Ascella phi|Ascella Kaus',
  },
  Lyra: {
    stars: { Vega: [18.616, 38.78, 0.03], Sheliak: [18.835, 33.36, 3.45], Sulafat: [18.982, 32.69, 3.24], delta: [18.908, 36.9, 4.3], zeta: [18.746, 37.6, 4.36] },
    lines: 'Vega zeta delta Sulafat Sheliak zeta',
  },
  Cygnus: {
    stars: { Deneb: [20.69, 45.28, 1.25], Sadr: [20.37, 40.26, 2.2], Albireo: [19.512, 27.96, 3.08], Gienah: [20.77, 33.97, 2.46], delta: [19.75, 45.13, 2.87] },
    lines: 'Deneb Sadr Albireo|Gienah Sadr delta',
  },
  Aquila: {
    stars: { Altair: [19.846, 8.87, 0.77], Tarazed: [19.771, 10.61, 2.72], Alshain: [19.922, 6.41, 3.71], delta: [19.425, 3.11, 3.36], zeta: [19.09, 13.86, 2.99], theta: [20.188, -0.82, 3.23], lambda: [19.104, -4.88, 3.44] },
    lines: 'Tarazed Altair Alshain theta|Altair delta lambda|delta zeta Tarazed',
  },
  Pegasus: {
    stars: { Markab: [23.079, 15.21, 2.49], Scheat: [23.063, 28.08, 2.42], Algenib: [0.221, 15.18, 2.83], Alpheratz: [0.14, 29.09, 2.06], Enif: [21.736, 9.88, 2.39], Homam: [22.691, 10.83, 3.4], theta: [22.17, 6.2, 3.53] },
    lines: 'Markab Scheat Alpheratz Algenib Markab Homam theta Enif',
  },
  Andromeda: {
    stars: { Alpheratz: [0.14, 29.09, 2.06], delta: [0.655, 30.86, 3.27], Mirach: [1.162, 35.62, 2.06], Almach: [2.065, 42.33, 2.26] },
    lines: 'Alpheratz delta Mirach Almach',
  },
  Aries: { stars: { Hamal: [2.12, 23.46, 2.0], Sheratan: [1.911, 20.81, 2.64], gamma: [1.892, 19.29, 4.6] }, lines: 'Hamal Sheratan gamma' },
  Crux: {
    stars: { Acrux: [12.443, -63.1, 1.3], Mimosa: [12.795, -59.69, 1.25], Gacrux: [12.519, -57.11, 1.63], delta: [12.252, -58.75, 2.8] },
    lines: 'Acrux Gacrux|Mimosa delta',
  },
  Centaurus: {
    stars: { 'Alpha Centauri': [14.66, -60.83, -0.01], Hadar: [14.064, -60.37, 0.61], epsilon: [13.665, -53.47, 2.3], zeta: [13.926, -47.29, 2.55], gamma: [12.692, -48.96, 2.17], Menkent: [14.111, -36.37, 2.06] },
    lines: 'Alpha Centauri,Hadar,epsilon,zeta,Menkent|epsilon,gamma',
  },
  Carina: { stars: { Canopus: [6.399, -52.7, -0.72], beta: [9.22, -69.72, 1.68], epsilon: [8.375, -59.51, 1.86], iota: [9.285, -59.28, 2.25] }, lines: 'Canopus epsilon iota beta' },
}

/** Proper names worth printing on the sky. */
const isName = (name) => /^[A-Z]/.test(name)
const catalogue = JSON.parse(await readFile('public/data/stars/bsc5.json', 'utf8')).stars

const separation = (ra1, dec1, ra2, dec2) => {
  const r = Math.PI / 180
  const c = Math.sin(dec1 * r) * Math.sin(dec2 * r) + Math.cos(dec1 * r) * Math.cos(dec2 * r) * Math.cos((ra1 - ra2) * r)
  return Math.acos(Math.min(1, c)) / r
}

const names = new Map()
const problems = []
const constellations = Object.entries(FIGURES).map(([name, { stars, lines }]) => {
  const found = {}
  for (const [id, [hours, dec, mag]] of Object.entries(stars)) {
    const near = catalogue
      .filter((s) => separation(hours * 15, dec, s[0], s[1]) < 0.35 && Math.abs(s[2] - mag) < 0.75)
      .sort((a, b) => Math.abs(a[2] - mag) - Math.abs(b[2] - mag))[0]
    if (!near) problems.push(`${name}: ${id}`)
    else {
      found[id] = [near[0], near[1]]
      if (isName(id) && near[2] < 2.1) names.set(id === 'Kaus' ? 'Kaus Australis' : id, [near[0], near[1], near[2]])
    }
  }
  const paths = lines.split('|').map((line) => (line.includes(',') ? line.split(',') : line.split(' ')))
  for (const id of paths.flat()) if (!(id in stars)) problems.push(`${name}: line uses unknown star ${id}`)
  return { name: name === 'Bootes' ? 'Boötes' : name, lines: paths.map((path) => path.map((id) => found[id])) }
})
if (problems.length) {
  console.error(`No catalogue match:\n  ${problems.join('\n  ')}`)
  process.exit(1)
}
await writeFile(
  'public/data/stars/constellations.json',
  JSON.stringify({
    source: 'Star positions: Yale Bright Star Catalogue, 5th revised edition. Figures drawn for HalfSPACE.',
    names: [...names].map(([name, [ra, dec, mag]]) => [name, ra, dec, mag]),
    constellations,
  }),
)
console.log(`${constellations.length} constellations, ${names.size} named stars`)
