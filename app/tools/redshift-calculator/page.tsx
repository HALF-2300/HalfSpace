import ToolPage from '@/components/tools/ToolPage'
import { cosmology, MPC_TO_LY } from '@/lib/space/os/cosmology'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/tools/redshift-calculator')

const ROWS: [number, string][] = [[0.01, 'Nearby galaxy groups'], [0.1, 'Our part of the cosmic web'], [0.5, ''], [1, ''], [2, 'Around the peak of star formation'], [6, 'Galaxies finish clearing the early fog'], [10, 'Among the first galaxies']]

export default function RedshiftCalculatorPage() {
  return (
    <ToolPage
      path="/tools/redshift-calculator"
      title="Redshift calculator"
      tool="redshift"
      intro="Astronomers measure how much a galaxy’s light has been stretched. This turns that number, the redshift, into a distance and a look back in time."
      questions={[
        ['What does a redshift of 1 mean?', 'That the light’s waves have been stretched to twice their original length. The universe itself was half its present size when the light set out.'],
        ['How can a galaxy be more light-years away than the light has travelled for?', 'Because space kept growing while the light was on its way. The galaxy is now farther off than it was when the light left, and farther than the number of years the light took.'],
        ['Does redshift mean the galaxy is moving through space?', 'Mostly not. For distant galaxies the stretching comes from the expansion of space between us. Nearby galaxies also move through space, and a few, such as Andromeda, are coming towards us and are shifted to the blue.'],
        ['Which value of H₀ should I use?', 'Measurements disagree: about 67 from the early universe and about 73 from nearby supernovae. This difference, the “Hubble tension”, is one of the open questions in cosmology. Try both and see how the distance changes.'],
      ]}
      related={[['Orbit calculator', '/tools/orbit-calculator'], ['Time dilation calculator', '/tools/time-dilation-calculator'], ['Cosmology', '/cosmology'], ['Dark energy', '/dark-energy'], ['The Big Bang', '/big-bang'], ['See the cosmic web in 3D', '/universe#cosmic-web']]}
    >
      <h2>Redshift and distance table</h2>
      <p>Calculated with the same model, using the Planck 2018 values (H₀ = 67.4, matter share 0.315).</p>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[480px] text-left text-base">
          <thead className="text-sm text-gray-400">
            <tr><th scope="col" className="py-2 pe-4 font-medium">Redshift</th><th scope="col" className="py-2 pe-4 font-medium">Distance now</th><th scope="col" className="py-2 pe-4 font-medium">Light travelled for</th><th scope="col" className="py-2 font-medium">What is there</th></tr>
          </thead>
          <tbody>
            {ROWS.map(([z, note]) => {
              const c = cosmology(z, 67.4, 0.315)
              const round = (n: number) => n.toLocaleString('en-US', { maximumSignificantDigits: 3 })
              return (
                <tr key={z} className="border-t border-white/10">
                  <td className="py-2 pe-4 font-semibold text-white">{z}</td>
                  <td className="py-2 pe-4">{round((c.comovingMpc * MPC_TO_LY) / 1e9)} billion ly</td>
                  <td className="py-2 pe-4">{round(c.lookbackGyr)} billion years</td>
                  <td className="py-2">{note}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <h2>How it works</h2>
      <p>
        As the universe expands, light crossing it is stretched to longer, redder wavelengths. The redshift z is the size of that stretch. To turn it into a distance you need to know how fast the universe has been expanding at every moment since the
        light left, which depends on how much matter and dark energy it holds.
      </p>
      <p>
        The calculator adds up the expansion step by step for a flat universe of matter and dark energy, known as the ΛCDM model. The “distance today” is what you would measure if you could stop the expansion now and lay out a tape measure.
      </p>
      <h2>Why not just use Hubble’s law?</h2>
      <p>
        The simple rule, distance = speed ÷ H₀, works well below a redshift of about 0.1. Beyond that it goes wrong quickly: at redshift 1 it overshoots by about 31%. The calculator tells you when the difference matters.
      </p>
    </ToolPage>
  )
}
