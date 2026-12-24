#!/usr/bin/env node
/** Cache a slim NASA Exoplanet Archive pscomppars snapshot. */
import { writeFileSync, readFileSync, existsSync } from 'node:fs'

const OUT = 'public/data/exoplanets.json'
const QUERY = 'select pl_name,hostname,disc_year,pl_rade,pl_bmasse,pl_orbper,sy_dist from pscomppars'
const URL = `https://exoplanetarchive.ipac.caltech.edu/TAP/sync?query=${encodeURIComponent(QUERY)}&format=json`
const fallback = existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')) : { fetchedAt: '', sourceUrl: 'https://exoplanetarchive.ipac.caltech.edu/', fallback: true, planets: [] }

const ctrl = new AbortController()
const timer = setTimeout(() => ctrl.abort(), 20000)
try {
  const res = await fetch(URL, { signal: ctrl.signal })
  if (!res.ok) throw new Error(String(res.status))
  const rows = await res.json()
  const planets = rows.map((row) => ({
    name: row.pl_name,
    host: row.hostname,
    year: row.disc_year ?? null,
    radiusEarth: row.pl_rade ?? null,
    massEarth: row.pl_bmasse ?? null,
    periodDays: row.pl_orbper ?? null,
    distancePc: row.sy_dist ?? null,
  }))
  writeFileSync(OUT, JSON.stringify({ fetchedAt: new Date().toISOString(), sourceUrl: 'https://exoplanetarchive.ipac.caltech.edu/', fallback: false, planets }, null, 2))
  console.log(`Wrote ${planets.length} planets to ${OUT}`)
} catch (error) {
  writeFileSync(OUT, JSON.stringify({ ...fallback, fallback: true, fetchedAt: fallback.fetchedAt || new Date().toISOString() }, null, 2))
  console.warn('Exoplanet fallback:', error.message)
} finally {
  clearTimeout(timer)
}
