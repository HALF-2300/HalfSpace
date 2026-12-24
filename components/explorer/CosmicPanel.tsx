'use client'

import Link from 'next/link'
import { useId, type ReactNode } from 'react'
import type { CosmicLevel } from '@/lib/explorer/cosmic'
import { LEVELS } from '@/lib/explorer/cosmicCatalog'
import type { CosmicSelection, CosmicSnapshot, DatasetId } from '@/lib/explorer/cosmicView'
import { ARM_COLOURS, ARM_NAMES, type ArmId } from '@/lib/explorer/milkyWayModel'
import { CloseButton } from './SolarSystemPanel'
import { formatLightYears, formatLy } from './stops'

interface Props {
  level: CosmicLevel
  snapshot: CosmicSnapshot | null
  onFlyTo: (selection: CosmicSelection) => void
  onReturnToSolarSystem: () => void
  onDeselect: () => void
  onClose: () => void
}

/** The page that explains what each scale shows. */
const READ: Record<CosmicLevel, [href: string, name: string]> = {
  stars: ['/stars', 'Stars, and how they live and die'],
  'milky-way': ['/galaxies', 'Galaxies, and our place in one'],
  'local-group': ['/galaxies', 'Galaxies, and how they collide'],
  'cosmic-web': ['/universe-structure', 'How the universe is arranged'],
  'observable-universe': ['/cosmic-microwave-background', 'The oldest light there is'],
}

const grouped = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })

const DATASET_FOR: Record<CosmicLevel, DatasetId> = {
  stars: 'stars',
  'milky-way': 'milky-way',
  'local-group': 'local-group',
  'cosmic-web': 'cosmic-web',
  'observable-universe': 'microwave-sky',
}

const DATASET_NAME: Record<DatasetId, string> = {
  stars: 'the star catalogue',
  'milky-way': 'the Milky Way data',
  'local-group': 'the Local Group catalogue',
  'cosmic-web': 'the 2MASS galaxy survey',
  'microwave-sky': 'the WMAP microwave map',
}

function Row({ label, children, detail }: { label: string; children: ReactNode; detail?: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-3 py-1">
      <dt className="text-sm text-gray-400">{label}</dt>
      <dd className="text-right text-sm text-white">
        {children}
        {detail && <span className="block text-xs text-gray-400">{detail}</span>}
      </dd>
    </div>
  )
}

/** Visual luminosity relative to the Sun's, from an absolute V magnitude. */
function luminosity(absMag: number): string {
  const l = Math.pow(10, -0.4 * (absMag - 4.83))
  if (l >= 1e6) return `${(l / 1e6).toFixed(1)} million × the Sun`
  if (l >= 100) return `${grouped.format(l)} × the Sun`
  if (l >= 1) return `${l.toFixed(1)} × the Sun`
  if (l >= 0.01) return `${l.toFixed(3)} × the Sun`
  const [mantissa, exponent] = l.toExponential(1).split('e')
  return `${mantissa} × 10${[...exponent].map((c) => SUPERSCRIPT[c] ?? '').join('')} × the Sun`
}

const SUPERSCRIPT: Record<string, string> = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }

const GALAXY_TYPES: [RegExp, string][] = [
  [/^dIrr\/dSph/, 'Transition dwarf galaxy'],
  [/^dSph/, 'Dwarf spheroidal galaxy'],
  [/^dIrr/, 'Dwarf irregular galaxy'],
  [/^dE/, 'Dwarf elliptical galaxy'],
  [/^cE/, 'Compact elliptical galaxy'],
  [/^Irr|^Im/, 'Irregular galaxy'],
  [/^S/, 'Spiral galaxy'],
  [/^E/, 'Elliptical galaxy'],
]

function galaxyType(type: string | null): string {
  if (!type) return 'Galaxy'
  const match = GALAXY_TYPES.find(([pattern]) => pattern.test(type))
  return `${match ? match[1] : 'Galaxy'} (${type})`
}

const GROUP: Record<string, string> = { MW: 'Satellite of the Milky Way', M31: 'Satellite of Andromeda', LG: 'Local Group member', Rest: 'Near the Local Group' }

function SelectionCard({ selection, onFlyTo, onReturn, onDeselect }: { selection: CosmicSelection; onFlyTo: () => void; onReturn: () => void; onDeselect: () => void }) {
  let kind = ''
  let title = ''
  let subtitle: string | null = null
  let body: ReactNode = null
  switch (selection.kind) {
    case 'sun':
      kind = 'Our star'
      title = 'The Sun'
      body = <p className="text-sm text-gray-300">An ordinary G-type star, one of hundreds of billions in the Milky Way.</p>
      break
    case 'star': {
      const s = selection.star
      kind = s.kind === 'white dwarf' ? 'White dwarf' : s.kind === 'brown dwarf' ? 'Brown dwarf' : 'Star'
      title = s.name ?? s.designation
      subtitle = s.name ? s.designation : null
      body = (
        <>
          <dl className="divide-y divide-white/5">
            <Row label="Distance from the Sun" detail={`its light left ${formatLightYears(s.distanceLy)} ago`}>
              {formatLy(s.distanceLy)}
            </Row>
            {s.sp && <Row label="Spectral type">{s.sp}</Row>}
            {s.v !== null && (
              <Row label="Brightness from Earth" detail={s.v <= 6 ? 'visible to the naked eye' : s.v <= 9 ? 'binoculars or a small telescope' : 'needs a telescope'}>
                magnitude {s.v.toFixed(2)}
              </Row>
            )}
            {s.absMag !== null && <Row label="Visual luminosity">{luminosity(s.absMag)}</Row>}
          </dl>
          {s.planets && (
            <div className="mt-3">
              <h4 className="text-xs font-semibold uppercase tracking-widest text-emerald-300">
                {s.planets.length} confirmed planet{s.planets.length > 1 ? 's' : ''}
              </h4>
              <ul className="mt-1 space-y-1 text-sm">
                {s.planets.map((p) => (
                  <li key={p.name} className="flex items-baseline justify-between gap-2">
                    <span className="text-gray-100">{p.name}</span>
                    <span className="text-right text-xs text-gray-400">
                      {p.periodDays !== null && `${p.periodDays < 2 ? p.periodDays.toFixed(2) : grouped.format(p.periodDays)}-day orbit`}
                      {p.radiusEarth !== null ? ` · ${p.radiusEarth.toFixed(1)} R⊕` : p.massEarth !== null ? ` · ${p.massEarth.toFixed(1)} M⊕` : ''}
                      {p.discovered ? ` · ${p.discovered}` : ''}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-1 text-[11px] text-gray-500">NASA Exoplanet Archive. R⊕ / M⊕: Earth radii / masses (some are estimates).</p>
            </div>
          )}
        </>
      )
      break
    }
    case 'galaxy': {
      const g = selection.galaxy
      kind = galaxyType(g.type)
      title = { LMC: 'Large Magellanic Cloud', SMC: 'Small Magellanic Cloud', Andromeda: 'Andromeda Galaxy (M31)', Triangulum: 'Triangulum Galaxy (M33)' }[g.name] ?? g.name
      subtitle = GROUP[g.group] ?? null
      body = (
        <dl className="divide-y divide-white/5">
          <Row label="Distance" detail={`its light left ${formatLightYears(g.distanceLy)} ago`}>
            {formatLy(g.distanceLy)}
          </Row>
          {g.radiusLy !== null && <Row label="Half-light diameter">{formatLy(g.radiusLy * 2)}</Row>}
          {g.absMag !== null && <Row label="Visual luminosity">{luminosity(g.absMag)}</Row>}
        </dl>
      )
      break
    }
    case 'galactic-centre':
      kind = 'Supermassive black hole'
      title = 'Sagittarius A*'
      body = (
        <p className="text-sm leading-relaxed text-gray-300">
          The black hole at the centre of the Milky Way, about 4 million times the Sun’s mass and 26,600 light-years away. The Event Horizon Telescope
          released the first image of its shadow in 2022.
        </p>
      )
      break
    case 'landmark':
      kind = 'Landmark'
      title = selection.landmark.label
      body = (
        <dl className="divide-y divide-white/5">
          <Row label="Distance" detail={`its light left ${formatLightYears(selection.landmark.distanceLy)} ago`}>
            {formatLy(selection.landmark.distanceLy)}
          </Row>
          <Row label="Distance from">{selection.landmark.reference}</Row>
        </dl>
      )
      break
    case 'cluster':
      kind = 'Galaxy cluster'
      title = selection.cluster.label
      body = (
        <dl className="divide-y divide-white/5">
          <Row label="Distance" detail="from its redshift">
            {formatLy(selection.cluster.distanceMly * 1e6)}
          </Row>
          <Row label="Moving away at" detail="expansion of the universe plus its own motion">
            {grouped.format(selection.cluster.cz)} km/s
          </Row>
        </dl>
      )
      break
  }
  return (
    <div className="ux-fade-in mb-5 rounded-xl border border-amber-300/25 bg-amber-500/5 p-4" aria-live="polite">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-amber-200">{kind}</p>
          <h3 className="text-xl font-semibold text-white">{title}</h3>
          {subtitle && <p className="text-xs text-gray-400">{subtitle}</p>}
        </div>
        <button
          type="button"
          onClick={onDeselect}
          aria-label="Clear selection"
          className="rounded-lg p-1.5 text-gray-400 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
      <div className="mt-2">{body}</div>
      <div className="mt-3 flex flex-wrap gap-2">
        {selection.kind === 'sun' ? (
          <button
            type="button"
            onClick={onReturn}
            className="rounded-lg bg-amber-500/80 px-3 py-1.5 text-sm font-semibold text-black hover:bg-amber-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
          >
            Back to the Solar System
          </button>
        ) : (
          <button
            type="button"
            onClick={onFlyTo}
            className="rounded-lg bg-amber-500/80 px-3 py-1.5 text-sm font-semibold text-black hover:bg-amber-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
          >
            Fly there
          </button>
        )}
      </div>
    </div>
  )
}

/** What a scale beyond the Solar System shows, what is measured and what is a model, and the selected object. */
export default function CosmicPanel({ level, snapshot, onFlyTo, onReturnToSolarSystem, onDeselect, onClose }: Props) {
  const info = LEVELS[level]
  const headingId = useId()
  const counts = snapshot?.counts
  const dataset = snapshot?.datasets[DATASET_FOR[level]]
  const live: { label: string; value: string; detail?: string }[] = []
  if (counts) {
    if (level === 'stars' && counts.stars) {
      live.push({ label: 'Stars and brown dwarfs shown', value: grouped.format(counts.stars), detail: 'all in SIMBAD within ~106 ly, plus every naked-eye star' })
      live.push({ label: 'Confirmed planets around them', value: grouped.format(counts.planets), detail: `orbiting ${grouped.format(counts.planetHosts)} stars` })
    }
    if (level === 'milky-way' && counts.masers) live.push({ label: 'Star-forming regions with measured parallaxes', value: grouped.format(counts.masers) })
    if (level === 'local-group' && counts.localGroup) live.push({ label: 'Galaxies catalogued', value: grouped.format(counts.localGroup) })
    if (level === 'cosmic-web' && counts.galaxies) live.push({ label: 'Galaxies shown', value: grouped.format(counts.galaxies) })
  }

  return (
    <section
      aria-labelledby={headingId}
      className="glass ux-fade-in pointer-events-auto flex max-h-full flex-col overflow-hidden rounded-2xl border border-purple-500/30 text-white shadow-2xl"
      style={{ background: 'rgba(10, 14, 39, 0.82)' }}
    >
      <header className="flex items-start justify-between gap-3 border-b border-white/10 px-5 pb-3 pt-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-purple-300">{info.scale}</p>
          <h2 id={headingId} className="text-3xl font-bold text-gradient">
            {info.name}
          </h2>
          <p className="mt-1 text-sm text-gray-300">{info.tagline}</p>
        </div>
        <CloseButton onClose={onClose} />
      </header>
      <div className="overflow-y-auto px-5 pb-5 pt-3 [scrollbar-width:thin]">
        {snapshot?.selection && (
          <SelectionCard
            selection={snapshot.selection}
            onFlyTo={() => onFlyTo(snapshot.selection!)}
            onReturn={onReturnToSolarSystem}
            onDeselect={onDeselect}
          />
        )}

        {dataset === 'loading' && (
          <p className="mb-3 text-sm text-gray-400" role="status">
            Loading {DATASET_NAME[DATASET_FOR[level]]}…
          </p>
        )}
        {dataset === 'failed' && (
          <p className="mb-3 rounded-lg bg-red-500/10 p-2 text-sm text-red-200" role="status">
            {DATASET_NAME[DATASET_FOR[level]][0].toUpperCase() + DATASET_NAME[DATASET_FOR[level]].slice(1)} could not be loaded, so this view is
            incomplete. Reloading the page may help.
          </p>
        )}

        {snapshot && (
          <>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400">In view</h3>
            <dl className="mt-1 divide-y divide-white/5">
              <Row label="Width of the view" detail={`light takes ${formatLightYears(snapshot.viewWidthLy)} to cross it`}>
                {formatLy(snapshot.viewWidthLy)}
              </Row>
              <Row label="Camera to the Sun">{formatLy(snapshot.fromSunLy)}</Row>
              {live.map((row) => (
                <Row key={row.label} label={row.label} detail={row.detail}>
                  {row.value}
                </Row>
              ))}
            </dl>
          </>
        )}

        <h3 className="mt-5 text-xs font-semibold uppercase tracking-widest text-gray-400">Key facts</h3>
        <dl className="mt-1 divide-y divide-white/5">
          {info.facts.map((fact) => (
            <Row key={fact.label} label={fact.label} detail={fact.note}>
              {fact.value}
            </Row>
          ))}
        </dl>

        <div className="mt-5 rounded-xl border border-emerald-400/20 bg-emerald-500/5 p-3 text-sm leading-relaxed text-gray-300">
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-widest text-emerald-300">Measured data</p>
          {info.measured}
        </div>
        {info.illustrated && (
          <div className="mt-2 rounded-xl border border-amber-300/20 bg-amber-500/5 p-3 text-sm leading-relaxed text-gray-300">
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-widest text-amber-200">Model or illustration</p>
            {info.illustrated}
          </div>
        )}

        {level === 'milky-way' && (
          <div className="mt-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400">Spiral arms</h3>
            <ul className="mt-1 grid grid-cols-1 gap-1 text-sm min-[420px]:grid-cols-2">
              {(['perseus', 'local', 'sagittarius-carina', 'scutum-centaurus', 'norma-outer'] as ArmId[]).map((id) => (
                <li key={id} className="flex items-center gap-2 text-gray-200">
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ background: ARM_COLOURS[id] }} />
                  {ARM_NAMES[id]}
                </li>
              ))}
            </ul>
            <p className="mt-1 text-xs text-gray-500">Dots: measured regions. Solid lines: arm fits where parallaxes exist; dashed: extrapolated.</p>
          </div>
        )}

        {info.sections.map((section) => (
          <div key={section.title} className="mt-5">
            <h3 className="text-base font-semibold text-white">{section.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-gray-300">{section.body}</p>
          </div>
        ))}

        <Link href={READ[level][0]} className="mt-5 flex min-h-11 items-center justify-between rounded-xl border border-purple-300/50 bg-purple-600/30 px-4 py-2 font-semibold text-white hover:bg-purple-600/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300">
          {READ[level][1]} <span aria-hidden="true">→</span>
        </Link>

        <h3 className="mt-5 text-xs font-semibold uppercase tracking-widest text-gray-400">Sources</h3>
        <ul className="mt-1 space-y-1 text-sm">
          {info.sources.map((source) => (
            <li key={source.url}>
              <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-purple-300 underline-offset-2 hover:underline">
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
