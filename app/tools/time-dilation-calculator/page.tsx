import ToolPage from '@/components/tools/ToolPage'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/tools/time-dilation-calculator')

export default function TimeDilationCalculatorPage() {
  return (
    <ToolPage
      path="/tools/time-dilation-calculator"
      title="Time dilation calculator"
      tool="dilation"
      intro="The faster you travel, the slower your time passes compared with the people you left behind. Enter a speed and a journey time to see by how much."
      questions={[
        ['Is time dilation real?', 'Yes. Fast-moving particles live measurably longer, atomic clocks flown on aircraft come back showing a different time, and satellite navigation would drift by kilometres a day if it were not corrected for.'],
        ['How fast would I have to go to notice it?', 'Very fast. At 10% of light speed, a year on board is only about two days short of a year at home. At 87% of light speed, time at home runs about twice as fast as yours.'],
        ['Can anything reach the speed of light?', 'Not anything with mass. The energy needed grows without limit as you get closer, so the calculator accepts speeds below 1 but not 1 itself.'],
        ['Do astronauts on the space station age more slowly?', 'A little. Their speed slows their clocks more than the weaker gravity speeds them up. After six months they are about 0.005 seconds younger than if they had stayed on the ground.'],
      ]}
      related={[['Orbit calculator', '/tools/orbit-calculator'], ['Redshift calculator', '/tools/redshift-calculator'], ['Relativity explained', '/relativity'], ['Time dilation, the idea', '/time-dilation'], ['Black holes', '/black-holes']]}
    >
      <h2>How it works</h2>
      <p>
        Einstein’s special relativity says that light moves at the same speed for everyone. For that to hold, people moving relative to each other cannot agree about time. A clock that moves past you ticks slowly, by a factor called gamma, or the Lorentz
        factor.
      </p>
      <p>
        <strong>γ = 1 ÷ √(1 − v² ÷ c²)</strong>, and the time passed at home is γ multiplied by the time on board.
      </p>
      <h2>Examples</h2>
      <ul>
        <li>At 50% of light speed, gamma is 1.15: ten years on board are 11.5 years at home.</li>
        <li>At 80%, gamma is 1.67: ten years on board are 16.7 years at home.</li>
        <li>At 99%, gamma is 7.09: ten years on board are almost 71 years at home.</li>
      </ul>
      <h2>What it leaves out</h2>
      <p>
        The journey is at constant speed. A real one would include speeding up, turning round and slowing down, which changes the total. Strong gravity also slows time; that is described by general relativity and is not included here.
      </p>
    </ToolPage>
  )
}
