import { BODIES, SOLAR_DESTINATIONS } from '@/lib/explorer/catalog'

/** Shown when the browser cannot run WebGL: the same destinations and facts, without 3D. */
export default function NoWebGL() {
  return (
    <div className="mx-auto max-w-5xl px-4 pb-12 pt-28 text-white">
      <h1 className="text-3xl font-bold text-gradient">HalfSPACE Explorer</h1>
      <p className="mt-3 max-w-2xl text-gray-300">
        The 3D journey needs WebGL, which is turned off or unavailable in this browser. Here are the destinations and
        their measured properties instead.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {SOLAR_DESTINATIONS.map((id) => {
          const info = BODIES[id]
          return (
            <section key={id} className="glass rounded-2xl border border-purple-500/30 p-5">
              <h2 className="text-2xl font-semibold">{info.name}</h2>
              <p className="text-sm text-gray-300">{info.tagline}</p>
              <dl className="mt-3 space-y-1 text-sm">
                {info.facts.slice(0, 6).map((fact) => (
                  <div key={fact.label} className="flex justify-between gap-3">
                    <dt className="text-gray-400">{fact.label}</dt>
                    <dd className="font-mono">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              {id === 'earth' && (
                <a href="/halfmap" className="mt-4 inline-block text-cyan-300 underline-offset-2 hover:underline">
                  Explore Earth in HalfMap →
                </a>
              )}
            </section>
          )
        })}
      </div>
    </div>
  )
}
