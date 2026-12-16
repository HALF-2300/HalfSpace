/** Places to choose from: [name, country, latitude, longitude, time zone]. Other places: the visitor's own location. */
const DATA: [string, string, number, number, string][] = [
  ['Abu Dhabi', 'United Arab Emirates', 24.45, 54.38, 'Asia/Dubai'],
  ['Algiers', 'Algeria', 36.75, 3.06, 'Africa/Algiers'],
  ['Amman', 'Jordan', 31.95, 35.93, 'Asia/Amman'],
  ['Amsterdam', 'Netherlands', 52.37, 4.9, 'Europe/Amsterdam'],
  ['Athens', 'Greece', 37.98, 23.73, 'Europe/Athens'],
  ['Atlanta', 'United States', 33.75, -84.39, 'America/New_York'],
  ['Auckland', 'New Zealand', -36.85, 174.76, 'Pacific/Auckland'],
  ['Baghdad', 'Iraq', 33.31, 44.37, 'Asia/Baghdad'],
  ['Bangkok', 'Thailand', 13.76, 100.5, 'Asia/Bangkok'],
  ['Beijing', 'China', 39.9, 116.41, 'Asia/Shanghai'],
  ['Beirut', 'Lebanon', 33.89, 35.5, 'Asia/Beirut'],
  ['Berlin', 'Germany', 52.52, 13.41, 'Europe/Berlin'],
  ['Bogotá', 'Colombia', 4.71, -74.07, 'America/Bogota'],
  ['Boston', 'United States', 42.36, -71.06, 'America/New_York'],
  ['Brisbane', 'Australia', -27.47, 153.03, 'Australia/Brisbane'],
  ['Buenos Aires', 'Argentina', -34.6, -58.38, 'America/Argentina/Buenos_Aires'],
  ['Cairo', 'Egypt', 30.04, 31.24, 'Africa/Cairo'],
  ['Cape Town', 'South Africa', -33.92, 18.42, 'Africa/Johannesburg'],
  ['Casablanca', 'Morocco', 33.57, -7.59, 'Africa/Casablanca'],
  ['Chicago', 'United States', 41.88, -87.63, 'America/Chicago'],
  ['Dallas', 'United States', 32.78, -96.8, 'America/Chicago'],
  ['Delhi', 'India', 28.61, 77.21, 'Asia/Kolkata'],
  ['Denver', 'United States', 39.74, -104.99, 'America/Denver'],
  ['Dhaka', 'Bangladesh', 23.81, 90.41, 'Asia/Dhaka'],
  ['Doha', 'Qatar', 25.29, 51.53, 'Asia/Qatar'],
  ['Dubai', 'United Arab Emirates', 25.2, 55.27, 'Asia/Dubai'],
  ['Dublin', 'Ireland', 53.35, -6.26, 'Europe/Dublin'],
  ['Hong Kong', 'China', 22.32, 114.17, 'Asia/Hong_Kong'],
  ['Honolulu', 'United States', 21.31, -157.86, 'Pacific/Honolulu'],
  ['Istanbul', 'Türkiye', 41.01, 28.98, 'Europe/Istanbul'],
  ['Jakarta', 'Indonesia', -6.21, 106.85, 'Asia/Jakarta'],
  ['Jeddah', 'Saudi Arabia', 21.49, 39.19, 'Asia/Riyadh'],
  ['Johannesburg', 'South Africa', -26.2, 28.05, 'Africa/Johannesburg'],
  ['Karachi', 'Pakistan', 24.86, 67.0, 'Asia/Karachi'],
  ['Kuala Lumpur', 'Malaysia', 3.14, 101.69, 'Asia/Kuala_Lumpur'],
  ['Kuwait City', 'Kuwait', 29.38, 47.99, 'Asia/Kuwait'],
  ['Lagos', 'Nigeria', 6.52, 3.38, 'Africa/Lagos'],
  ['Lima', 'Peru', -12.05, -77.04, 'America/Lima'],
  ['Lisbon', 'Portugal', 38.72, -9.14, 'Europe/Lisbon'],
  ['London', 'United Kingdom', 51.51, -0.13, 'Europe/London'],
  ['Los Angeles', 'United States', 34.05, -118.24, 'America/Los_Angeles'],
  ['Madrid', 'Spain', 40.42, -3.7, 'Europe/Madrid'],
  ['Manila', 'Philippines', 14.6, 120.98, 'Asia/Manila'],
  ['Melbourne', 'Australia', -37.81, 144.96, 'Australia/Melbourne'],
  ['Mexico City', 'Mexico', 19.43, -99.13, 'America/Mexico_City'],
  ['Miami', 'United States', 25.76, -80.19, 'America/New_York'],
  ['Montreal', 'Canada', 45.5, -73.57, 'America/Toronto'],
  ['Moscow', 'Russia', 55.76, 37.62, 'Europe/Moscow'],
  ['Mumbai', 'India', 19.08, 72.88, 'Asia/Kolkata'],
  ['Muscat', 'Oman', 23.59, 58.41, 'Asia/Muscat'],
  ['Nairobi', 'Kenya', -1.29, 36.82, 'Africa/Nairobi'],
  ['New York', 'United States', 40.71, -74.01, 'America/New_York'],
  ['Oslo', 'Norway', 59.91, 10.75, 'Europe/Oslo'],
  ['Paris', 'France', 48.86, 2.35, 'Europe/Paris'],
  ['Perth', 'Australia', -31.95, 115.86, 'Australia/Perth'],
  ['Phoenix', 'United States', 33.45, -112.07, 'America/Phoenix'],
  ['Reykjavik', 'Iceland', 64.15, -21.94, 'Atlantic/Reykjavik'],
  ['Riyadh', 'Saudi Arabia', 24.71, 46.68, 'Asia/Riyadh'],
  ['Rome', 'Italy', 41.9, 12.5, 'Europe/Rome'],
  ['San Francisco', 'United States', 37.77, -122.42, 'America/Los_Angeles'],
  ['Santiago', 'Chile', -33.45, -70.67, 'America/Santiago'],
  ['São Paulo', 'Brazil', -23.55, -46.63, 'America/Sao_Paulo'],
  ['Seattle', 'United States', 47.61, -122.33, 'America/Los_Angeles'],
  ['Seoul', 'South Korea', 37.57, 126.98, 'Asia/Seoul'],
  ['Shanghai', 'China', 31.23, 121.47, 'Asia/Shanghai'],
  ['Singapore', 'Singapore', 1.35, 103.82, 'Asia/Singapore'],
  ['Stockholm', 'Sweden', 59.33, 18.07, 'Europe/Stockholm'],
  ['Sydney', 'Australia', -33.87, 151.21, 'Australia/Sydney'],
  ['Tehran', 'Iran', 35.69, 51.39, 'Asia/Tehran'],
  ['Tokyo', 'Japan', 35.68, 139.69, 'Asia/Tokyo'],
  ['Toronto', 'Canada', 43.65, -79.38, 'America/Toronto'],
  ['Tunis', 'Tunisia', 36.81, 10.18, 'Africa/Tunis'],
  ['Vancouver', 'Canada', 49.28, -123.12, 'America/Vancouver'],
  ['Vienna', 'Austria', 48.21, 16.37, 'Europe/Vienna'],
  ['Warsaw', 'Poland', 52.23, 21.01, 'Europe/Warsaw'],
]

export type Location = { slug: string; name: string; country: string; lat: number; lon: number; zone: string }
const slugOf = (name: string) =>
  name
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/ /g, '-')

export const CITIES: Location[] = DATA.map(([name, country, lat, lon, zone]) => ({ slug: slugOf(name), name, country, lat, lon, zone }))
export const findCity = (slug: string | null) => CITIES.find((city) => city.slug === slug)

/** A sensible first guess that asks for nothing: the largest listed city in the browser's time zone. */
export function guessCity(): Location {
  const PREFERRED = ['new-york', 'los-angeles', 'chicago', 'shanghai', 'riyadh', 'dubai', 'toronto', 'delhi']
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone
  const matches = CITIES.filter((city) => city.zone === zone)
  return matches.find((city) => PREFERRED.includes(city.slug)) ?? matches[0] ?? CITIES.find((city) => city.slug === 'london')!
}
