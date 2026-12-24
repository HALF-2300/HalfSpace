/** Light and radio travel at 299,792.458 km/s. A ping to the Moon and back takes about 2.56 s at the average distance. */

export const C_KM_S = 299_792.458
export const MOON_KM = 384_400
export const EARTH_MOON_LIGHT_S = (2 * MOON_KM) / C_KM_S

export function roundTripSeconds(distanceKm: number) {
  return (2 * distanceKm) / C_KM_S
}

export function distanceFromEcho(seconds: number) {
  return (seconds * C_KM_S) / 2
}

export function scoreEcho(guessKm: number, actualKm: number) {
  const error = Math.abs(guessKm - actualKm) / actualKm
  if (error <= 0.03) return 3
  if (error <= 0.08) return 2
  if (error <= 0.18) return 1
  return 0
}
