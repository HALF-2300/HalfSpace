#!/usr/bin/env node
/** Cache NASA APOD, NeoWs and DONKI into public/data/today.json. Falls back if a request times out. */
import { writeFileSync, readFileSync, existsSync } from 'node:fs'

const OUT = 'public/data/today.json'
const TIMEOUT = 8000
const KEY = process.env.NASA_API_KEY || 'DEMO_KEY'

const fallback = existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')) : null

async function get(url) {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT)
  try {
    const res = await fetch(url, { signal: ctrl.signal, headers: { Accept: 'application/json' } })
    if (!res.ok) throw new Error(String(res.status))
    return await res.json()
  } finally {
    clearTimeout(timer)
  }
}

function isoDay(offset = 0) {
  const d = new Date(Date.now() + offset * 86400000)
  return d.toISOString().slice(0, 10)
}

const snapshot = {
  fetchedAt: new Date().toISOString(),
  apod: fallback?.apod ?? { title: 'Astronomy Picture of the Day', date: '', explanation: '', imageUrl: '/images/explorer/earth.jpg', pageUrl: 'https://science.nasa.gov/image-article/apod/', credit: 'NASA APOD', fallback: true },
  neo: fallback?.neo ?? { name: 'Near-Earth object feed', approachUtc: '', missKm: null, diameterM: null, hazardous: null, sourceUrl: 'https://cneos.jpl.nasa.gov/', fallback: true },
  weather: fallback?.weather ?? { flares: [], cmes: [], sourceUrl: 'https://kauai.ccmc.gsfc.nasa.gov/DONKI/', fallback: true },
}

try {
  const apod = await get('https://science.nasa.gov/wp-json/wp/v2/apod-basic?per_page=1')
  const item = Array.isArray(apod) ? apod[0] : apod
  const image = item?.featured_image_url || item?.image_url || item?.url || item?.thumbnail?.url
  snapshot.apod = {
    title: item?.title?.rendered || item?.title || 'APOD',
    date: (item?.date || '').slice(0, 10),
    explanation: String(item?.excerpt?.rendered || item?.explanation || '').replace(/<[^>]+>/g, '').slice(0, 400),
    imageUrl: image || '/images/explorer/earth.jpg',
    pageUrl: item?.link || 'https://science.nasa.gov/image-article/apod/',
    credit: item?.copyright || 'NASA APOD',
    fallback: false,
  }
} catch (error) {
  snapshot.apod = { ...snapshot.apod, fallback: true }
  console.warn('APOD fallback:', error.message)
}

try {
  const feed = await get(`https://api.nasa.gov/neo/rest/v1/feed?start_date=${isoDay(0)}&end_date=${isoDay(7)}&api_key=${KEY}`)
  const objects = Object.values(feed.near_earth_objects || {}).flat()
  const ranked = objects.map((neo) => {
    const approach = neo.close_approach_data?.[0]
    return {
      name: neo.name,
      approachUtc: approach?.close_approach_date_full || approach?.close_approach_date || '',
      missKm: approach ? Number(approach.miss_distance.kilometers) : null,
      diameterM: neo.estimated_diameter?.meters ? (neo.estimated_diameter.meters.estimated_diameter_min + neo.estimated_diameter.meters.estimated_diameter_max) / 2 : null,
      hazardous: Boolean(neo.is_potentially_hazardous_asteroid),
      sourceUrl: neo.nasa_jpl_url || 'https://cneos.jpl.nasa.gov/',
      fallback: false,
    }
  }).filter((neo) => neo.missKm != null).sort((a, b) => a.missKm - b.missKm)
  if (ranked[0]) snapshot.neo = ranked[0]
} catch (error) {
  snapshot.neo = { ...snapshot.neo, fallback: true }
  console.warn('NeoWs fallback:', error.message)
}

try {
  const start = isoDay(-7)
  const end = isoDay(0)
  const [flares, cmes] = await Promise.all([
    get(`https://api.nasa.gov/DONKI/FLR?startDate=${start}&endDate=${end}&api_key=${KEY}`),
    get(`https://api.nasa.gov/DONKI/CME?startDate=${start}&endDate=${end}&api_key=${KEY}`),
  ])
  snapshot.weather = {
    flares: (Array.isArray(flares) ? flares : []).slice(-5).map((item) => ({ id: item.flrID, classType: item.classType, beginUtc: item.beginTime })),
    cmes: (Array.isArray(cmes) ? cmes : []).slice(-5).map((item) => ({ id: item.activityID, startUtc: item.startTime })),
    sourceUrl: 'https://kauai.ccmc.gsfc.nasa.gov/DONKI/',
    fallback: false,
  }
} catch (error) {
  snapshot.weather = { ...snapshot.weather, fallback: true }
  console.warn('DONKI fallback:', error.message)
}

writeFileSync(OUT, JSON.stringify(snapshot, null, 2))
console.log(`Wrote ${OUT} at ${snapshot.fetchedAt}`)
