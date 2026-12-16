import ToolPage from '@/components/tools/ToolPage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/tools/orbit-calculator')

export default function OrbitCalculatorPage() {
  return (
    <ToolPage
      path="/tools/orbit-calculator"
      title="Orbit calculator"
      tool="orbit"
      intro="Choose a body, a distance and a speed, and see where gravity takes you: around in a circle, out on a long ellipse, away for ever, or into the ground."
      questions={[
        ['How fast do you need to go to orbit Earth?', 'About 7.7 km/s at 400 km up, where the International Space Station flies. Higher orbits need less speed: geostationary satellites, at 42,164 km from Earth’s centre, move at 3.07 km/s.'],
        ['What is escape velocity?', 'The speed at which an object never falls back, even without engines. From Earth’s surface it is 11.2 km/s. It is always the circular orbit speed at the same distance multiplied by the square root of two, about 1.41.'],
        ['Does the mass of the orbiting object matter?', 'Not while it is much lighter than what it orbits. A spanner and a space station at the same height and speed follow the same path.'],
        ['Why is the distance measured from the centre?', 'Because gravity acts as if all of a round body’s mass were at its centre. For a height above Earth’s surface, add 6,378 km.'],
      ]}
      related={[['Redshift calculator', '/tools/redshift-calculator'], ['Time dilation calculator', '/tools/time-dilation-calculator'], ['The Solar System in 3D', '/universe'], ['Space stations', '/space-stations'], ['Comets', '/comets']]}
    >
      <h2>How it works</h2>
      <p>
        An orbit is a fall that keeps missing. The object drops towards the body while its sideways speed carries it past. The calculator solves the two-body problem that Newton and Kepler described: one light object, one round heavy one, and nothing
        else. The solution is exact, so it holds for circles, ellipses and escapes alike.
      </p>
      <p>
        The speed you enter is sideways, at right angles to the line to the centre, so the starting point is always the nearest or the farthest point of the orbit.
      </p>
      <h2>The main formulas</h2>
      <ul>
        <li><strong>Circular speed:</strong> v = √(GM ÷ r)</li>
        <li><strong>Escape speed:</strong> v = √(2GM ÷ r)</li>
        <li><strong>Period:</strong> T = 2π √(a³ ÷ GM), where a is half the orbit’s longest width. This is Kepler’s third law.</li>
      </ul>
      <h2>Try these</h2>
      <ul>
        <li>Earth around the Sun: 1 AU at 29.78 km/s takes 365 days.</li>
        <li>Halley’s comet: at its closest, 0.586 AU from the Sun, it moves at about 54.5 km/s. One orbit takes around 75 years.</li>
        <li>Slow the space station to 7 km/s and, without air to slow it further, it reaches the ground in about 13 minutes.</li>
      </ul>
      <h2>What it leaves out</h2>
      <p>
        Air, the pull of other planets, the slightly flattened shape of real planets, and relativity. Real satellites in low orbits lose height to the thin upper air and need a push now and then. Values for gravity and size are from NASA JPL and the
        International Astronomical Union.
      </p>
    </ToolPage>
  )
}
