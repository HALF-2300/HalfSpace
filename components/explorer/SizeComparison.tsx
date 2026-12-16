import { BODIES, PLANETS } from '@/lib/explorer/catalog'
import type { BodyId } from '@/lib/explorer/ephemeris'

/** Bodies side by side at their true relative sizes (equatorial diameters). */
export default function SizeComparison({ focus, bodies = PLANETS }: { focus?: BodyId; bodies?: BodyId[] }) {
  const largest = Math.max(...bodies.map((id) => BODIES[id].radiusKm.equatorial))
  const maxRadius = 40
  const gap = 6
  let x = 4
  // Each body gets at least enough room for its name, however small it is.
  const circles = bodies.map((id) => {
    const r = Math.max(0.6, (BODIES[id].radiusKm.equatorial / largest) * maxRadius)
    const slot = Math.max(2 * r, 36)
    const cx = x + slot / 2
    x += slot + gap
    return { id, r, cx }
  })
  const width = x - gap + 4
  const height = maxRadius * 2 + 24
  const baseline = maxRadius * 2 + 4
  const describe = bodies
    .map((id) => `${BODIES[id].name} ${(BODIES[id].radiusKm.equatorial / BODIES.earth.radiusKm.equatorial).toFixed(2)}`)
    .join(', ')
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="mt-2 w-full" role="img" aria-label={`Relative diameters, Earth = 1: ${describe}.`}>
      {circles.map(({ id, r, cx }) => (
        <g key={id}>
          <circle
            cx={cx}
            cy={baseline - r}
            r={r}
            fill={BODIES[id].color}
            opacity={!focus || id === focus ? 1 : 0.55}
            stroke={id === focus ? '#c4b5fd' : 'none'}
            strokeWidth={id === focus ? 1.5 : 0}
          />
          <text x={cx} y={height - 4} textAnchor="middle" fontSize="9" fill={id === focus ? '#e9d5ff' : '#9ca3af'} fontFamily="system-ui, sans-serif">
            {BODIES[id].name}
          </text>
        </g>
      ))}
    </svg>
  )
}
