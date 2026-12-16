// Downloads the catalogues behind the explorer's views beyond the Solar System (/universe)
// into public/data/cosmos and public/textures/cmb. Re-run to refresh: npm run fetch:cosmos
//
// Sources (all public; see the "sources" field written into each file):
// - SIMBAD (CDS): stars within ~106 light-years and every star brighter than V = 6.5
// - IAU Working Group on Star Names: official proper names
// - NASA Exoplanet Archive: confirmed planets
// - VizieR (CDS): Reid et al. 2019 maser parallaxes (J/ApJ/885/131), McConnachie 2012 Local
//   Group (J/AJ/144/4), 2MASS Redshift Survey (Huchra et al. 2012, J/ApJS/199/26)
// - NASA LAMBDA: WMAP nine-year ILC map of the cosmic microwave background (public domain)
import { mkdir, writeFile, readFile, stat } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(root, 'public', 'data', 'cosmos')
const cmbDir = path.join(root, 'public', 'textures', 'cmb')
const generated = new Date().toISOString().slice(0, 10)

const LY_PER_PC = 3.261563777
const DEG = Math.PI / 180
/** 100 light-years expressed as a parallax limit (mas). */
const NEAR_PLX = 1000 / (106 / LY_PER_PC)
const H0 = 70 // km/s/Mpc, for distances from redshift

// ------------------------------------------------------------------ network

async function fetchText(url, init = {}) {
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(url, { ...init, signal: AbortSignal.timeout(300_000) })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      return await response.text()
    } catch (error) {
      if (attempt >= 3) throw new Error(`${url}: ${error.message}`)
      await new Promise((resolve) => setTimeout(resolve, 2000 * attempt))
    }
  }
}

function parseCsv(text) {
  const rows = []
  let row = [], field = '', quoted = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++ }
      else if (c === '"') quoted = false
      else field += c
    } else if (c === '"') quoted = true
    else if (c === ',') { row.push(field); field = '' }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++
      row.push(field); field = ''
      if (row.length > 1 || row[0] !== '') rows.push(row)
      row = []
    } else field += c
  }
  if (field !== '' || row.length) { row.push(field); rows.push(row) }
  const [header, ...data] = rows
  return data.map((r) => Object.fromEntries(header.map((h, i) => [h, r[i] ?? ''])))
}

async function tap(endpoint, query) {
  const body = new URLSearchParams({ REQUEST: 'doQuery', LANG: 'ADQL', FORMAT: 'csv', QUERY: query })
  const text = await fetchText(endpoint, { method: 'POST', body })
  if (text.startsWith('<?xml')) throw new Error(`TAP error: ${text.match(/QUERY_STATUS[^>]*>([^<]*)/)?.[1] ?? text.slice(0, 300)}`)
  return parseCsv(text)
}

const simbad = (query) => tap('https://simbad.cds.unistra.fr/simbad/sim-tap/sync', query)

/** Position and radial velocity of one object by any of its SIMBAD identifiers. */
async function resolve(id) {
  const [row] = await simbad(
    `SELECT b.ra AS ra, b.dec AS dec, b.rvz_radvel AS cz FROM ident AS i JOIN basic AS b ON b.oid = i.oidref WHERE i.id = '${id.replace(/'/g, "''")}'`,
  )
  if (!row || !num(row.ra)) throw new Error(`SIMBAD could not resolve ${id}`)
  return row
}

/** The first table of a VizieR ASU tab-separated response as objects (comment and unit lines dropped). */
async function vizier(source, columns) {
  const url = `https://vizier.cds.unistra.fr/viz-bin/asu-tsv?-source=${source}&-out=${columns.join(',')}&-out.max=unlimited`
  const lines = (await fetchText(url)).split(/\r?\n/).filter((line) => !line.startsWith('#'))
  const start = lines.findIndex((line) => line.trim() !== '')
  const end = lines.findIndex((line, i) => i > start + 2 && line.trim() === '')
  const block = lines.slice(start, end < 0 ? undefined : end)
  const header = block[0].split('\t').map((h) => h.trim())
  if (!columns.every((c) => header.includes(c))) throw new Error(`${source}: missing columns (got ${header.join(', ')})`)
  // Header, units, dashes, then data.
  return block.slice(3).map((line) => {
    const cells = line.split('\t')
    return Object.fromEntries(header.map((h, i) => [h, (cells[i] ?? '').trim()]))
  })
}

const num = (value) => (value === '' || value == null || Number.isNaN(Number(value)) ? null : Number(value))

// ------------------------------------------------------------------ coordinates

/** ICRS -> Galactic rotation (Hipparcos catalogue, vol. 1, sect. 1.5.3). */
const A_G = [
  [-0.0548755604162154, -0.873437090234885, -0.4838350155487132],
  [0.4941094278755837, -0.4448296299600112, 0.7469822444972189],
  [-0.8676661490190047, -0.1980763734312015, 0.4559837761750669],
]

/** Heliocentric Galactic Cartesian position (x to the Galactic centre, z to the north Galactic pole). */
function galactic(raDeg, decDeg, distance) {
  const ra = raDeg * DEG, dec = decDeg * DEG
  const v = [Math.cos(dec) * Math.cos(ra), Math.cos(dec) * Math.sin(ra), Math.sin(dec)]
  return A_G.map((row) => distance * (row[0] * v[0] + row[1] * v[1] + row[2] * v[2]))
}

function fromLonLat(lDeg, bDeg, distance) {
  const l = lDeg * DEG, b = bDeg * DEG
  return [distance * Math.cos(b) * Math.cos(l), distance * Math.cos(b) * Math.sin(l), distance * Math.sin(b)]
}

function sexagesimal(text, hours) {
  const parts = text.trim().split(/[\s:]+/).map(Number)
  const sign = text.trim().startsWith('-') ? -1 : 1
  const value = Math.abs(parts[0]) + (parts[1] ?? 0) / 60 + (parts[2] ?? 0) / 3600
  return sign * value * (hours ? 15 : 1)
}

function angularSeparationDeg(ra1, dec1, ra2, dec2) {
  const a = Math.sin(((dec2 - dec1) * DEG) / 2) ** 2 + Math.cos(dec1 * DEG) * Math.cos(dec2 * DEG) * Math.sin(((ra2 - ra1) * DEG) / 2) ** 2
  return (2 * Math.asin(Math.min(1, Math.sqrt(a)))) / DEG
}

const round = (x, digits) => (x === null ? null : Number(x.toFixed(digits)))

{
  // The Galactic centre and north Galactic pole must land on +x and +z.
  const gc = galactic(266.40499, -28.93617, 1)
  const ngp = galactic(192.85948, 27.12825, 1)
  if (gc[0] < 0.99999 || ngp[2] < 0.99999) throw new Error('Galactic rotation check failed')
}

// ------------------------------------------------------------------ star names

const GREEK = {
  alf: 'Alpha', bet: 'Beta', gam: 'Gamma', del: 'Delta', eps: 'Epsilon', zet: 'Zeta', eta: 'Eta', tet: 'Theta',
  iot: 'Iota', kap: 'Kappa', lam: 'Lambda', mu: 'Mu', nu: 'Nu', ksi: 'Xi', omi: 'Omicron', pi: 'Pi', rho: 'Rho',
  sig: 'Sigma', tau: 'Tau', ups: 'Upsilon', phi: 'Phi', chi: 'Chi', psi: 'Psi', ome: 'Omega',
}
const GENITIVE = {
  And: 'Andromedae', Ant: 'Antliae', Aps: 'Apodis', Aqr: 'Aquarii', Aql: 'Aquilae', Ara: 'Arae', Ari: 'Arietis',
  Aur: 'Aurigae', Boo: 'Boötis', Cae: 'Caeli', Cam: 'Camelopardalis', Cnc: 'Cancri', CVn: 'Canum Venaticorum',
  CMa: 'Canis Majoris', CMi: 'Canis Minoris', Cap: 'Capricorni', Car: 'Carinae', Cas: 'Cassiopeiae', Cen: 'Centauri',
  Cep: 'Cephei', Cet: 'Ceti', Cha: 'Chamaeleontis', Cir: 'Circini', Col: 'Columbae', Com: 'Comae Berenices',
  CrA: 'Coronae Australis', CrB: 'Coronae Borealis', Crv: 'Corvi', Crt: 'Crateris', Cru: 'Crucis', Cyg: 'Cygni',
  Del: 'Delphini', Dor: 'Doradus', Dra: 'Draconis', Equ: 'Equulei', Eri: 'Eridani', For: 'Fornacis', Gem: 'Geminorum',
  Gru: 'Gruis', Her: 'Herculis', Hor: 'Horologii', Hya: 'Hydrae', Hyi: 'Hydri', Ind: 'Indi', Lac: 'Lacertae',
  Leo: 'Leonis', LMi: 'Leonis Minoris', Lep: 'Leporis', Lib: 'Librae', Lup: 'Lupi', Lyn: 'Lyncis', Lyr: 'Lyrae',
  Men: 'Mensae', Mic: 'Microscopii', Mon: 'Monocerotis', Mus: 'Muscae', Nor: 'Normae', Oct: 'Octantis', Oph: 'Ophiuchi',
  Ori: 'Orionis', Pav: 'Pavonis', Peg: 'Pegasi', Per: 'Persei', Phe: 'Phoenicis', Pic: 'Pictoris', Psc: 'Piscium',
  PsA: 'Piscis Austrini', Pup: 'Puppis', Pyx: 'Pyxidis', Ret: 'Reticuli', Sge: 'Sagittae', Sgr: 'Sagittarii',
  Sco: 'Scorpii', Scl: 'Sculptoris', Sct: 'Scuti', Ser: 'Serpentis', Sex: 'Sextantis', Tau: 'Tauri', Tel: 'Telescopii',
  Tri: 'Trianguli', TrA: 'Trianguli Australis', Tuc: 'Tucanae', UMa: 'Ursae Majoris', UMi: 'Ursae Minoris',
  Vel: 'Velorum', Vir: 'Virginis', Vol: 'Volantis', Vul: 'Vulpeculae',
}
const SUPERSCRIPT = { 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' }

/** "* alf CMa B" -> "Alpha Canis Majoris B"; "* 61 Cyg A" -> "61 Cygni A"; other identifiers tidied. */
function displayDesignation(id) {
  const tidy = id.replace(/\s+/g, ' ').trim()
  const m = tidy.match(/^\* (?:([a-z]{2,3})\.?(0?\d)?|(\d+)) ([A-Z][A-Za-z]{2})(?: (.*))?$/)
  if (m && GENITIVE[m[4]] && (m[3] || GREEK[m[1]])) {
    const first = m[3] ?? `${GREEK[m[1]]}${m[2] ? SUPERSCRIPT[Number(m[2])] ?? '' : ''}`
    return [first, GENITIVE[m[4]], m[5]].filter(Boolean).join(' ')
  }
  return tidy.replace(/^(V\*|\*\*|\*|NAME) /, '')
}

/** Names that read better than the IAU proper name or SIMBAD's identifier for these well-known neighbours. */
const PREFERRED = {
  '* alf Cen A': 'Alpha Centauri A',
  '* alf Cen B': 'Alpha Centauri B',
  'NAME Proxima Centauri': 'Proxima Centauri',
  'NAME Barnard\'s star': 'Barnard’s Star',
  'NAME Luhman 16': 'Luhman 16',
  'Wolf  359': 'Wolf 359',
  'HD  95735': 'Lalande 21185',
  'CD-23 14742': 'Ross 154',
  'Ross  248': 'Ross 248',
  'Ross  128': 'Ross 128',
  'HD 217987': 'Lacaille 9352',
  '* eps Eri': 'Epsilon Eridani',
  '* eps Ind A': 'Epsilon Indi A',
  '* tau Cet': 'Tau Ceti',
  '*  61 Cyg A': '61 Cygni A',
  '*  61 Cyg B': '61 Cygni B',
  'G 272-61A': 'Luyten 726-8 A',
  'G 272-61B': 'Luyten 726-8 B',
  'WISEA J085510.74-071442.5': 'WISE 0855−0714',
  'V* EZ Aqr': 'EZ Aquarii',
  'HD 173739': 'Struve 2398 A',
  'HD 173740': 'Struve 2398 B',
  'V* GX And': 'Groombridge 34 A',
  'V* GQ And': 'Groombridge 34 B',
  '* alf CMa': 'Sirius A',
  '* alf CMa B': 'Sirius B',
  '* alf CMi': 'Procyon A',
  '* alf CMi B': 'Procyon B',
  'NAME Teegarden\'s Star': 'Teegarden’s Star',
  'NAME Kapteyn\'s star': 'Kapteyn’s Star',
  'NAME Luyten\'s star': 'Luyten’s Star',
  'NAME van Maanen\'s Star': 'van Maanen’s Star',
}

// ------------------------------------------------------------------ colours

/** Main-sequence B−V by spectral class (O, B, A, F, G, K, M at subclass 0 and 5). */
const BV_TABLE = { O: [-0.33, -0.32], B: [-0.3, -0.17], A: [0.0, 0.15], F: [0.3, 0.44], G: [0.58, 0.68], K: [0.81, 1.15], M: [1.4, 1.64] }
const NEXT_CLASS = { O: 'B', B: 'A', A: 'F', F: 'G', G: 'K', K: 'M', M: null }

/** Approximate B−V colour from a spectral type, for drawing; null if the type is unknown. */
function colourIndex(sp) {
  if (!sp) return null
  const s = sp.trim()
  if (/^(D|sd?D|wd)/i.test(s)) return 0.0 // white dwarfs
  if (/^[LTY]/.test(s)) return 2.0 // brown dwarfs: very red
  if (/^[CNS]/.test(s)) return 2.2 // carbon and S-type giants
  const m = s.match(/([OBAFGKM])(\d(?:\.\d)?)?/)
  if (!m) return null
  const cls = m[1]
  const sub = m[2] ? Number(m[2]) : 5
  const [at0, at5] = BV_TABLE[cls]
  if (sub <= 5) return at0 + ((at5 - at0) * sub) / 5
  const next = NEXT_CLASS[cls]
  const at10 = next ? BV_TABLE[next][0] : 2.0
  return at5 + ((at10 - at5) * (sub - 5)) / 5
}

// ------------------------------------------------------------------ stars

const STAR_TYPES_EXCLUDED = new Set(['Pl', 'Pl?', 'err', 'MGr', 'IR', 'Sy?', 'Cl*', 'OpC', 'GlC', 'As*', 'G', 'GiG', 'GiP', 'PN', 'HII', 'SNR', 'RNe', 'ISM', 'MoC', 'DNe', 'Cld', 'EmO', 'Rad', 'X', 'mm', 'smm', 'cm', 'UV', 'gam', 'QSO', 'AGN', 'LIN', 'SBG', 'H2G', 'EmG', 'BiC', 'GrG', 'CGG', 'ClG', 'PaG', 'IG', 'LSB', 'bCG', 'rG', 'Sy1', 'Sy2', 'Bla', 'BLL', 'OVV', 'LeI', 'LeG', 'LeQ', 'Lev', 'Unknown'])
const CONTAINER_TYPES = new Set(['**', 'SB*', 'EB*', 'EB?', 'El*'])

/** White dwarf, brown dwarf or ordinary star: the spectral type decides, then SIMBAD's object type. */
function starKind(star) {
  const sp = (star.sp ?? '').trim()
  if (/^(D|sdD)/.test(sp)) return 'white dwarf'
  if (/^[LTY]/.test(sp)) return 'brown dwarf'
  if (/^[OBAFGKM]/.test(sp.replace(/^(sd|d|esd|usd)/, ''))) return 'star'
  if (/^WD/.test(star.ot)) return 'white dwarf'
  if (/^BD/.test(star.ot)) return 'brown dwarf'
  return 'star'
}

async function buildStars() {
  console.log('stars: querying SIMBAD…')
  const near = await simbad(
    `SELECT b.oid AS oid, b.main_id AS id, b.ra AS ra, b.dec AS dec, b.plx_value AS plx, b.plx_err AS eplx, b.sp_type AS sp, b.otype AS ot, f.V AS v, f.G AS g
     FROM basic AS b LEFT JOIN allfluxes AS f ON f.oidref = b.oid
     WHERE b.plx_value > ${NEAR_PLX.toFixed(3)} AND b.ra IS NOT NULL`,
  )
  const bright = await simbad(
    `SELECT b.oid AS oid, b.main_id AS id, b.ra AS ra, b.dec AS dec, b.plx_value AS plx, b.plx_err AS eplx, b.sp_type AS sp, b.otype AS ot, f.V AS v, f.G AS g
     FROM basic AS b JOIN allfluxes AS f ON f.oidref = b.oid
     WHERE f.V < 6.5 AND b.ra IS NOT NULL AND (b.plx_value IS NULL OR b.plx_value <= ${NEAR_PLX.toFixed(3)})`,
  )
  const hipRows = await simbad(
    `SELECT h.oidref AS oid, h.id AS hip FROM ident AS h JOIN basic AS b ON b.oid = h.oidref LEFT JOIN allfluxes AS f ON f.oidref = b.oid
     WHERE h.id LIKE 'HIP %' AND (b.plx_value > ${NEAR_PLX.toFixed(3)} OR f.V < 6.5)`,
  )
  const nameRows = await simbad(
    `SELECT n.oidref AS oid, n.id AS name FROM ident AS n JOIN basic AS b ON b.oid = n.oidref LEFT JOIN allfluxes AS f ON f.oidref = b.oid
     WHERE n.id LIKE 'NAME %' AND (b.plx_value > ${NEAR_PLX.toFixed(3)} OR f.V < 6.5)`,
  )
  console.log(`stars: ${near.length} near, ${bright.length} bright beyond, ${hipRows.length} HIP ids, ${nameRows.length} names`)

  const wgsnText = await fetchText('https://www.pas.rochester.edu/~emamajek/WGSN/IAU-CSN.txt')
  const wgsn = wgsnText
    .split('\n')
    .filter((line) => line && !/^[#$]/.test(line))
    .map((line) => {
      const name = line.slice(0, 18).trim()
      // … HIP, HD, RA(J2000), Dec(J2000), date (YYYY-MM-DD), optional notes
      const cols = line.slice(18).trim().split(/\s+/)
      const date = cols.findIndex((c) => /^\d{4}-\d{2}-\d{2}$/.test(c))
      if (date < 4) return { name: '', ra: NaN }
      const hip = cols[date - 4]
      return { name, hip: /^\d+$/.test(hip) ? Number(hip) : null, ra: Number(cols[date - 2]), dec: Number(cols[date - 1]) }
    })
    .filter((row) => row.name && Number.isFinite(row.ra))

  const hipByOid = new Map(hipRows.map((r) => [r.oid, Number(r.hip.replace(/\D/g, ''))]))
  const simbadNames = new Map()
  for (const r of nameRows) {
    const list = simbadNames.get(r.oid) ?? []
    list.push(r.name)
    simbadNames.set(r.oid, list)
  }
  const wgsnByHip = new Map(wgsn.filter((w) => w.hip).map((w) => [w.hip, w.name]))

  const all = [...near.map((r) => ({ ...r, near: true })), ...bright.map((r) => ({ ...r, near: false }))]
    .filter((r) => !STAR_TYPES_EXCLUDED.has(r.ot))
    .map((r) => ({
      oid: r.oid,
      id: r.id,
      ra: num(r.ra),
      dec: num(r.dec),
      plx: num(r.plx),
      eplx: num(r.eplx),
      sp: r.sp || null,
      ot: r.ot,
      v: num(r.v),
      g: num(r.g),
      near: r.near,
      hip: hipByOid.get(r.oid) ?? null,
    }))

  // A binary's combined entry is dropped when both components have their own entries.
  const kept = all.filter((star) => {
    if (!CONTAINER_TYPES.has(star.ot)) return true
    const parts = all.filter(
      (other) =>
        other !== star &&
        !CONTAINER_TYPES.has(other.ot) &&
        angularSeparationDeg(star.ra, star.dec, other.ra, other.dec) < 40 / 3600 &&
        (!star.plx || !other.plx || Math.abs(other.plx - star.plx) / star.plx < 0.15),
    )
    return parts.length < 2
  })

  // Companions within 1′ of a brighter star with a parallax within 5% belong to the same system;
  // their separate parallaxes (often from different missions) would otherwise pull a pair
  // thousands of AU apart along the line of sight, so they adopt the primary's.
  const byBrightness = [...kept].filter((s) => s.plx).sort((a, b) => (a.v ?? a.g ?? 99) - (b.v ?? b.g ?? 99))
  for (const [i, star] of byBrightness.entries()) {
    for (const primary of byBrightness.slice(0, i)) {
      if (primary.companionOf) continue
      if (Math.abs(primary.plx - star.plx) / primary.plx > 0.05) continue
      if (angularSeparationDeg(primary.ra, primary.dec, star.ra, star.dec) > 1 / 60) continue
      star.companionOf = primary.id
      star.plx = primary.plx
      star.eplx = primary.eplx
      break
    }
  }

  const stars = []
  const sky = []
  for (const star of kept) {
    const mag = star.v ?? star.g
    const bv = colourIndex(star.sp)
    let name = PREFERRED[star.id] ?? (star.hip && wgsnByHip.get(star.hip)) ?? null
    if (!name) {
      const w = wgsn.find((w) => !w.hip && angularSeparationDeg(w.ra, w.dec, star.ra, star.dec) < 1 / 60)
      if (w) name = w.name
    }
    if (!name) {
      const simbadName = simbadNames.get(star.oid)?.sort((a, b) => b.length - a.length)[0]
      if (simbadName && star.near) name = PREFERRED[simbadName] ?? simbadName.replace(/^NAME /, '')
    }
    const designation = displayDesignation(star.id)
    const reliable = star.plx && star.plx > 0.2 && (!star.eplx || star.eplx / star.plx < 0.25)
    const record = {
      name: name && name !== designation ? name : null,
      designation,
      sp: star.sp,
      ra: star.ra,
      dec: star.dec,
      v: mag,
      bv,
      kind: starKind(star),
      hip: star.hip,
    }
    if (reliable) {
      const pc = 1000 / star.plx
      record.distanceLy = pc * LY_PER_PC
      record.absMag = mag === null ? null : mag - 5 * Math.log10(pc) + 5
      record.position = galactic(star.ra, star.dec, record.distanceLy)
      record.distanceError = star.eplx ? star.eplx / star.plx : null
      stars.push(record)
    } else if (mag !== null && mag < 6.5) {
      sky.push(record)
    }
  }

  // Confirmed planets (NASA Exoplanet Archive), attached to their host stars.
  console.log('stars: querying the NASA Exoplanet Archive…')
  const planetText = await fetchText(
    'https://exoplanetarchive.ipac.caltech.edu/TAP/sync?format=csv&query=' +
      encodeURIComponent('select pl_name,hostname,ra,dec,sy_dist,pl_orbper,pl_rade,pl_bmasse,disc_year,discoverymethod from pscomppars where sy_dist < 33'),
  )
  const planets = parseCsv(planetText)
  const hosts = new Map()
  for (const p of planets) {
    const list = hosts.get(p.hostname) ?? []
    list.push(p)
    hosts.set(p.hostname, list)
  }
  let matched = 0
  for (const [host, list] of hosts) {
    const p = list[0]
    const ra = Number(p.ra), dec = Number(p.dec), dist = Number(p.sy_dist) * LY_PER_PC
    // Archive positions are at a later epoch than SIMBAD's J2000 ones, and a few of its system
    // distances disagree with the host's parallax, so match on position first: a host within
    // 1′ is accepted whatever the distance; otherwise within 4′ (fast-moving neighbours) and 12%
    // in distance. For a pair, the component letter in the host name decides.
    const component = host.match(/\s([A-C])$/)?.[1]
    let best = null
    for (const star of stars) {
      if (star.distanceLy > 130) continue
      const sep = angularSeparationDeg(ra, dec, star.ra, star.dec)
      const closeInDistance = Math.abs(star.distanceLy - dist) / dist < 0.12
      if (!(sep < 1 / 60 || (sep < 4 / 60 && closeInDistance))) continue
      const letter = star.designation.match(/\s([A-C])$/)?.[1] ?? star.name?.match(/\s([A-C])$/)?.[1]
      const score = sep + (component && letter && letter !== component ? 1 : 0) + (closeInDistance ? 0 : 0.05)
      if (!best || score < best.score) best = { star, score }
    }
    if (!best) {
      console.warn(`  no star found for planet host ${host}`)
      continue
    }
    matched++
    best.star.planetHost = host
    best.star.planets = list
      .sort((a, b) => Number(a.pl_orbper || 1e9) - Number(b.pl_orbper || 1e9))
      .map((q) => [q.pl_name, num(q.pl_orbper), num(q.pl_rade), num(q.pl_bmasse), num(q.disc_year), q.discoverymethod])
      .map(([n, period, radius, mass, year, method]) => [n, round(period, 2), round(radius, 2), round(mass, 2), year, method])
  }
  console.log(`stars: ${stars.length} placed in 3D, ${sky.length} bright stars without a reliable distance, ${matched}/${hosts.size} planet hosts matched`)

  const fields = ['x', 'y', 'z', 'absMag', 'bv', 'name', 'designation', 'sp', 'v', 'distanceLy', 'kind', 'planets', 'planetHost']
  const encode = (s) => [
    round(s.position[0], s.distanceLy < 300 ? 3 : 1),
    round(s.position[1], s.distanceLy < 300 ? 3 : 1),
    round(s.position[2], s.distanceLy < 300 ? 3 : 1),
    round(s.absMag, 2),
    round(s.bv, 2),
    s.name,
    s.designation,
    s.sp,
    round(s.v, 2),
    round(s.distanceLy, s.distanceLy < 100 ? 2 : 0),
    s.kind === 'star' ? 0 : s.kind === 'white dwarf' ? 1 : 2,
    s.planets ?? null,
    s.planetHost ?? null,
  ]
  stars.sort((a, b) => a.distanceLy - b.distanceLy)
  const file = {
    sources: [
      { label: 'SIMBAD astronomical database (CDS, Strasbourg)', url: 'https://simbad.cds.unistra.fr/' },
      { label: 'IAU Catalog of Star Names (WGSN)', url: 'https://www.iau.org/public/themes/naming_stars/' },
      { label: 'NASA Exoplanet Archive (Planetary Systems Composite)', url: 'https://exoplanetarchive.ipac.caltech.edu/' },
    ],
    generated,
    note: 'Stars with parallax above 30.77 mas (within about 106 light-years) and all stars brighter than V = 6.5 with a parallax better than 25%. Positions are heliocentric Galactic (x towards the Galactic centre, z towards the north Galactic pole), in light-years. Colours are approximate, from spectral types.',
    fields,
    planetFields: ['name', 'periodDays', 'radiusEarth', 'massEarth', 'discovered', 'method'],
    stars: stars.map(encode),
    sky: sky.map((s) => [round(s.ra, 4), round(s.dec, 4), round(s.v, 2), round(s.bv, 2), s.name, s.designation, s.sp]),
    skyFields: ['ra', 'dec', 'v', 'bv', 'name', 'designation', 'sp'],
  }
  await writeFile(path.join(outDir, 'stars.json'), JSON.stringify(file))
  return stars
}

// ------------------------------------------------------------------ Milky Way

const ARM_GROUPS = {
  Nor: 'norma-outer', Out: 'norma-outer', '3kN': 'three-kpc', '3kF': 'three-kpc',
  ScN: 'scutum-centaurus', ScF: 'scutum-centaurus', CtN: 'scutum-centaurus', OSC: 'scutum-centaurus',
  SgN: 'sagittarius-carina', SgF: 'sagittarius-carina', CrN: 'sagittarius-carina',
  Loc: 'local', LoS: 'local', Per: 'perseus',
}

/** Landmarks in the Galaxy: SIMBAD identifier, label, distance (pc) and its reference. */
const LANDMARKS = [
  ['M 42', 'Orion Nebula', 414, 'Menten et al. 2007, A&A 474, 515 (VLBA parallax)'],
  ['M 45', 'Pleiades', 136.2, 'Melis et al. 2014, Science 345, 1029 (VLBI parallax)'],
  ['M 1', 'Crab Nebula', 2000, 'Trimble 1973, PASP 85, 579'],
  ['NGC 3372', 'Carina Nebula', 2300, 'Smith 2006, MNRAS 367, 763'],
  ['NGC 5139', 'Omega Centauri', 5430, 'Baumgardt & Vasiliev 2021, MNRAS 505, 5957'],
  ['Cyg X-1', 'Cygnus X-1 (black hole)', 2220, 'Miller-Jones et al. 2021, Science 371, 1046'],
]

async function buildMilkyWay() {
  console.log('milky way: masers and landmarks…')
  const masers = (await vizier('J/ApJ/885/131/table1', ['Name', 'OName', 'RAJ2000', 'DEJ2000', 'plx', 'e_plx', 'Arm']))
    .filter((r) => r.Name && num(r.plx))
    .map((r) => {
      const ra = sexagesimal(r.RAJ2000, true)
      const dec = sexagesimal(r.DEJ2000, false)
      const plx = num(r.plx)
      const ly = (1000 / plx) * LY_PER_PC
      const p = galactic(ra, dec, ly)
      return [round(p[0], 0), round(p[1], 0), round(p[2], 0), ARM_GROUPS[r.Arm] ?? 'other', r.OName || r.Name, round(ly, 0), round(num(r.e_plx) / plx, 3)]
    })
  const landmarks = []
  for (const [id, label, pc, reference] of LANDMARKS) {
    const row = await resolve(id)
    const ly = pc * LY_PER_PC
    const p = galactic(Number(row.ra), Number(row.dec), ly)
    landmarks.push({ label, x: round(p[0], 1), y: round(p[1], 1), z: round(p[2], 1), distanceLy: Math.round(ly), reference })
  }
  console.log(`milky way: ${masers.length} masers, ${landmarks.length} landmarks`)
  await writeFile(
    path.join(outDir, 'milky-way.json'),
    JSON.stringify({
      sources: [
        { label: 'Reid et al. 2019, ApJ 885, 131: trigonometric parallaxes of high-mass star-forming regions (VizieR J/ApJ/885/131)', url: 'https://doi.org/10.3847/1538-4357/ab4a11' },
        { label: 'SIMBAD (positions of landmarks)', url: 'https://simbad.cds.unistra.fr/' },
      ],
      generated,
      maserFields: ['x', 'y', 'z', 'arm', 'name', 'distanceLy', 'parallaxError'],
      masers,
      landmarks,
    }),
  )
}

// ------------------------------------------------------------------ Local Group

async function buildLocalGroup() {
  console.log('local group: McConnachie 2012…')
  const rows = await vizier('J/AJ/144/4', ['SubG', 'Name', 'MType', 'RAJ2000', 'DEJ2000', 'D', 'VMag', 'R1', 'PA', 'Ell', 'Mass'])
  const galaxies = rows
    .filter((r) => r.Name && num(r.D))
    .map((r) => {
      const ra = sexagesimal(r.RAJ2000, true)
      const dec = sexagesimal(r.DEJ2000, false)
      const ly = num(r.D) * 1000 * LY_PER_PC
      const p = galactic(ra, dec, ly)
      // Half-light radius: arcmin on the sky -> light-years at the galaxy's distance.
      const radiusLy = num(r.R1) ? Math.tan((num(r.R1) / 60) * DEG) * ly : null
      return {
        name: r.Name.replace(/\s+/g, ' '),
        group: r.SubG,
        type: r.MType.replace(/\?+/g, '').trim() || null,
        x: round(p[0], 0), y: round(p[1], 0), z: round(p[2], 0),
        ra: round(ra, 4), dec: round(dec, 4),
        distanceLy: Math.round(ly),
        absMag: num(r.VMag),
        radiusLy: radiusLy && round(radiusLy, 0),
        pa: num(r.PA),
        ell: num(r.Ell),
        massMsun: num(r.Mass) ? num(r.Mass) * 1e6 : null,
      }
    })
  console.log(`local group: ${galaxies.length} galaxies`)
  await writeFile(
    path.join(outDir, 'local-group.json'),
    JSON.stringify({
      sources: [{ label: 'McConnachie 2012, AJ 144, 4: nearby dwarf galaxies in and around the Local Group (VizieR J/AJ/144/4)', url: 'https://doi.org/10.1088/0004-6256/144/1/4' }],
      generated,
      galaxies,
    }),
  )
}

// ------------------------------------------------------------------ cosmic web

const CLUSTERS = [
  ['NAME Virgo Cluster', 'Virgo Cluster'],
  ['NAME Fornax Cluster', 'Fornax Cluster'],
  ['ACO 1656', 'Coma Cluster'],
  ['ACO 426', 'Perseus Cluster'],
  ['ACO 3627', 'Norma Cluster (near the Great Attractor)'],
  ['ACO 3526', 'Centaurus Cluster'],
  ['ACO 1060', 'Hydra Cluster'],
  ['ACO 1367', 'Leo Cluster'],
  ['ACO 2151', 'Hercules Cluster'],
  ['ACO 3558', 'Shapley Supercluster (core)'],
]

async function buildCosmicWeb() {
  console.log('cosmic web: 2MASS Redshift Survey (large download)…')
  const rows = await vizier('J/ApJS/199/26/table3', ['GLON', 'GLAT', 'Kcmag', 'cz'])
  const galaxies = []
  for (const r of rows) {
    const cz = num(r.cz), l = num(r.GLON), b = num(r.GLAT), k = num(r.Kcmag)
    // Below ~1,000 km/s, motions within the Local Volume swamp the expansion.
    if (cz === null || l === null || b === null || cz < 1000) continue
    const mly = (cz / H0) * LY_PER_PC
    const p = fromLonLat(l, b, mly)
    galaxies.push(Math.round(p[0] * 10), Math.round(p[1] * 10), Math.round(p[2] * 10), k === null ? 120 : Math.round(k * 10))
  }
  const clusters = []
  for (const [id, label] of CLUSTERS) {
    const row = await resolve(id)
    if (!num(row.cz)) throw new Error(`cluster ${id} has no redshift`)
    const mly = (Number(row.cz) / H0) * LY_PER_PC
    const p = galactic(Number(row.ra), Number(row.dec), mly)
    clusters.push({ label, x: round(p[0], 1), y: round(p[1], 1), z: round(p[2], 1), distanceMly: Math.round(mly), cz: Math.round(Number(row.cz)) })
  }
  console.log(`cosmic web: ${galaxies.length / 4} galaxies, ${clusters.length} clusters`)
  await writeFile(
    path.join(outDir, 'cosmic-web.json'),
    JSON.stringify({
      sources: [
        { label: 'Huchra et al. 2012, ApJS 199, 26: the 2MASS Redshift Survey (VizieR J/ApJS/199/26)', url: 'https://doi.org/10.1088/0067-0049/199/2/26' },
        { label: 'SIMBAD (cluster positions and redshifts)', url: 'https://simbad.cds.unistra.fr/' },
      ],
      generated,
      note: `Distances from redshift, d = cz / H0 with H0 = ${H0} km/s/Mpc; galaxies with cz below 1,000 km/s are omitted. Positions in units of 0.1 million light-years, Galactic frame; the fourth value is the K-band magnitude × 10.`,
      h0: H0,
      galaxies,
      clusters,
    }),
  )
}

// ------------------------------------------------------------------ cosmic microwave background

/** Spreads the bits of a 16-bit integer to the even positions of a 32-bit one (HEALPix NESTED). */
function spread(v) {
  v = (v | (v << 8)) & 0x00ff00ff
  v = (v | (v << 4)) & 0x0f0f0f0f
  v = (v | (v << 2)) & 0x33333333
  v = (v | (v << 1)) & 0x55555555
  return v >>> 0
}

/** HEALPix ang2pix in the NESTED scheme (Górski et al. 2005; as in healpix_base loc2pix). */
function ang2pixNest(nside, theta, phi) {
  const z = Math.cos(theta)
  const za = Math.abs(z)
  const tt = ((((phi % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) / (Math.PI / 2)) // [0, 4)
  let face, ix, iy
  if (za <= 2 / 3) {
    const temp1 = nside * (0.5 + tt)
    const temp2 = nside * (z * 0.75)
    const jp = Math.floor(temp1 - temp2)
    const jm = Math.floor(temp1 + temp2)
    const ifp = Math.floor(jp / nside)
    const ifm = Math.floor(jm / nside)
    face = ifp === ifm ? ifp | 4 : ifp < ifm ? ifp : ifm + 8
    ix = jm & (nside - 1)
    iy = nside - (jp & (nside - 1)) - 1
  } else {
    const ntt = Math.min(3, Math.floor(tt))
    const tp = tt - ntt
    const tmp = nside * Math.sqrt(3 * (1 - za))
    const jp = Math.min(nside - 1, Math.floor(tp * tmp))
    const jm = Math.min(nside - 1, Math.floor((1 - tp) * tmp))
    if (z >= 0) {
      face = ntt
      ix = nside - jm - 1
      iy = nside - jp - 1
    } else {
      face = ntt + 8
      ix = jp
      iy = jm
    }
  }
  return face * nside * nside + spread(ix) + 2 * spread(iy)
}

function readFitsHeader(buffer, offset) {
  const cards = {}
  for (let pos = offset; pos < buffer.length; pos += 80) {
    const card = buffer.toString('latin1', pos, pos + 80)
    const key = card.slice(0, 8).trim()
    if (key === 'END') return { cards, dataStart: Math.ceil((pos + 80) / 2880) * 2880 }
    if (card[8] === '=') {
      const raw = card.slice(10).split('/')[0].trim()
      cards[key] = raw.startsWith("'") ? raw.replace(/'/g, '').trim() : Number(raw)
    }
  }
  throw new Error('FITS header without END')
}

/** A colour scale for temperature differences, cold blue through white to hot red. */
function cmbColour(t) {
  const stops = [
    [-1, [10, 20, 120]],
    [-0.5, [40, 110, 230]],
    [-0.15, [150, 205, 250]],
    [0, [245, 245, 235]],
    [0.15, [255, 220, 120]],
    [0.5, [240, 120, 40]],
    [1, [150, 20, 15]],
  ]
  const x = Math.max(-1, Math.min(1, t))
  for (let i = 1; i < stops.length; i++) {
    if (x <= stops[i][0]) {
      const [x0, c0] = stops[i - 1]
      const [x1, c1] = stops[i]
      const f = (x - x0) / (x1 - x0)
      return c0.map((c, k) => Math.round(c + (c1[k] - c) * f))
    }
  }
  return stops.at(-1)[1]
}

async function buildCmb() {
  const target = path.join(cmbDir, 'wmap-ilc-9yr.jpg')
  const cache = path.join(os.tmpdir(), 'halfspace-wmap_ilc_9yr_v5.fits')
  let buffer
  try {
    if ((await stat(cache)).size > 20e6) buffer = await readFile(cache)
  } catch {}
  if (!buffer) {
    console.log('cmb: downloading the WMAP nine-year ILC map (25 MB)…')
    const response = await fetch('https://lambda.gsfc.nasa.gov/data/map/dr5/dfp/ilc/wmap_ilc_9yr_v5.fits', { signal: AbortSignal.timeout(600_000) })
    if (!response.ok) throw new Error(`WMAP map: HTTP ${response.status}`)
    buffer = Buffer.from(await response.arrayBuffer())
    await writeFile(cache, buffer)
  }
  const primary = readFitsHeader(buffer, 0)
  const table = readFitsHeader(buffer, primary.dataStart)
  const { cards } = table
  if (cards.XTENSION !== 'BINTABLE') throw new Error(`unexpected FITS extension ${cards.XTENSION}`)
  const nside = cards.NSIDE
  const ordering = cards.ORDERING
  if (ordering !== 'NESTED') throw new Error(`expected NESTED ordering, got ${ordering}`)
  const rowBytes = cards.NAXIS1
  const rowCount = cards.NAXIS2
  // Locate the TEMPERATURE column and its layout.
  let column = -1, offset = 0, columnOffset = 0, repeat = 1
  for (let i = 1; i <= cards.TFIELDS; i++) {
    const form = String(cards[`TFORM${i}`])
    const [, count, type] = form.match(/^(\d*)([A-Z])/)
    const width = { E: 4, D: 8, J: 4, I: 2, B: 1 }[type]
    const n = count ? Number(count) : 1
    if (/TEMP/i.test(String(cards[`TTYPE${i}`]))) {
      if (type !== 'E') throw new Error(`unexpected temperature format ${form}`)
      column = i
      columnOffset = offset
      repeat = n
    }
    offset += width * n
  }
  if (column < 0) throw new Error('no TEMPERATURE column')
  const npix = 12 * nside * nside
  if (rowCount * repeat !== npix) throw new Error(`pixel count mismatch: ${rowCount * repeat} vs ${npix}`)
  const values = new Float32Array(npix)
  for (let row = 0; row < rowCount; row++) {
    const base = table.dataStart + row * rowBytes + columnOffset
    for (let k = 0; k < repeat; k++) values[row * repeat + k] = buffer.readFloatBE(base + 4 * k)
  }
  const unit = String(cards[`TUNIT${column}`] ?? '')
  const scale = /mK/i.test(unit) ? 1000 : /uK|µK/i.test(unit) ? 1 : 1e6 // to microkelvin
  console.log(`cmb: Nside ${nside}, unit "${unit}"`)

  const width = 2048, height = 1024
  const pixels = Buffer.alloc(width * height * 3)
  for (let y = 0; y < height; y++) {
    const b = 90 - (180 * (y + 0.5)) / height
    const theta = (90 - b) * DEG
    for (let x = 0; x < width; x++) {
      // Column 0 is Galactic longitude −180°, increasing to the right (the explorer's sphere mapping).
      const l = -180 + (360 * (x + 0.5)) / width
      const value = values[ang2pixNest(nside, theta, l * DEG)] * scale
      const [r, g, bl] = cmbColour(value / 300)
      const i = (y * width + x) * 3
      pixels[i] = r
      pixels[i + 1] = g
      pixels[i + 2] = bl
    }
  }
  await mkdir(cmbDir, { recursive: true })
  await sharp(pixels, { raw: { width, height, channels: 3 } }).jpeg({ quality: 86, mozjpeg: true }).toFile(target)
  console.log('cmb: wrote public/textures/cmb/wmap-ilc-9yr.jpg')
}

// ------------------------------------------------------------------ summary

/** Counts for the homepage, read back from the files written above so they always agree. */
async function buildSummary() {
  const read = async (name) => JSON.parse(await readFile(path.join(outDir, name), 'utf8'))
  const stars = await read('stars.json')
  const planetsField = stars.fields.indexOf('planets')
  const distanceField = stars.fields.indexOf('distanceLy')
  const hosts = stars.stars.filter((s) => s[planetsField])
  const summary = {
    generated,
    stars: stars.stars.length,
    starsWithin106Ly: stars.stars.filter((s) => s[distanceField] <= 106).length,
    planets: hosts.reduce((n, s) => n + s[planetsField].length, 0),
    planetHosts: hosts.length,
    masers: (await read('milky-way.json')).masers.length,
    localGroupGalaxies: (await read('local-group.json')).galaxies.length,
    galaxies: (await read('cosmic-web.json')).galaxies.length / 4,
  }
  await writeFile(path.join(outDir, 'summary.json'), `${JSON.stringify(summary, null, 2)}\n`)
  console.log('summary:', summary)
}

// ------------------------------------------------------------------ main

await mkdir(outDir, { recursive: true })
const only = process.argv.slice(2).filter((a) => !a.startsWith('-'))
const steps = { stars: buildStars, 'milky-way': buildMilkyWay, 'local-group': buildLocalGroup, 'cosmic-web': buildCosmicWeb, cmb: buildCmb, summary: buildSummary }
for (const [name, step] of Object.entries(steps)) {
  if (only.length && !only.includes(name)) continue
  await step()
}
