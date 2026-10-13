import { BODIES, JOURNEY } from '@/lib/explorer/catalog'
import type { BodyId } from '@/lib/explorer/ephemeris'

/** The four destinations side by side at their true relative sizes (equatorial diameters). */
export default function SizeComparison({ focus }: { focus: BodyId }) {
  const largest = Math.max(...JOURNEY.map((id) => BODIES[id].radiusKm.equatorial))
  const maxRadius = 46
  const gap = 8
  let x = 4
  // Each body gets at least enough room for its name, however small it is.
  const circles = JOURNEY.map((id) => {
    const r = Math.max(0.8, (BODIES[id].radiusKm.equatorial / largest) * maxRadius)
    const slot = Math.max(2 * r, 34)
    const cx = x + slot / 2
    x += slot + gap
    return { id, r, cx }
  })
  const width = x - gap + 4
  const height = maxRadius * 2 + 24
  const baseline = maxRadius * 2 + 4
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="mt-2 w-full max-w-[280px]"
      role="img"
      aria-label={`Relative sizes: ${JOURNEY.map((id) => BODIES[id].name).join(', ')}. Jupiter is about 11 times Earth's diameter; the Moon about a quarter.`}
    >
      {circles.map(({ id, r, cx }) => (
        <g key={id}>
          <circle
            cx={cx}
            cy={baseline - r}
            r={r}
            fill={BODIES[id].color}
            opacity={id === focus ? 1 : 0.55}
            stroke={id === focus ? '#c4b5fd' : 'none'}
            strokeWidth={id === focus ? 1.5 : 0}
          />
          <text
            x={cx}
            y={height - 4}
            textAnchor="middle"
            fontSize="9"
            fill={id === focus ? '#e9d5ff' : '#9ca3af'}
            fontFamily="system-ui, sans-serif"
          >
            {BODIES[id].name}
          </text>
        </g>
      ))}
    </svg>
  )
}
