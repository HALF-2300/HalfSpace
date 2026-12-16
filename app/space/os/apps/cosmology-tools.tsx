'use client'

import { useState, type ReactNode } from 'react'
import { cosmology, MPC_TO_LY, timeDilation } from '@/lib/space/os/cosmology'
import type { AppHandle } from '../engine/types'

const FIELDS = { z: '1', h0: '67.4', matter: '0.315', speed: '0.8', years: '10' }
type Inputs = typeof FIELDS

const toBly = (mpc: number) => (mpc * MPC_TO_LY) / 1e9
const digits = (value: number, max = 2) => value.toLocaleString('en-US', { maximumFractionDigits: max })
const number = (value: string) => (value.trim() ? Number(value) : NaN)

/** Runs a calculation, or returns what is wrong with the input. */
function attempt<T>(calculate: () => T): { value: T; error?: undefined } | { value?: undefined; error: string } {
  try {
    return { value: calculate() }
  } catch (error) {
    return { error: error instanceof RangeError ? error.message : 'These values could not be calculated.' }
  }
}

function restore(state: AppHandle['initialState']): Inputs {
  const saved = (state ?? {}) as Record<string, unknown>
  const inputs = { ...FIELDS }
  for (const key of Object.keys(FIELDS) as (keyof Inputs)[]) {
    const value = saved[key]
    if (typeof value === 'string') inputs[key] = value.slice(0, 30)
  }
  return inputs
}

type Part = 'distance' | 'travel'

export const RedshiftTool = ({ os }: { os: AppHandle }) => <CosmologyTools os={os} only="distance" />
export const DilationTool = ({ os }: { os: AppHandle }) => <CosmologyTools os={os} only="travel" />

export default function CosmologyTools({ os, only }: { os: AppHandle; only?: Part }) {
  const [inputs, setInputs] = useState(() => restore(os.initialState))
  const set = (key: keyof Inputs) => (value: string) => {
    const next = { ...inputs, [key]: value }
    setInputs(next)
    const { z: redshift, h0, matter, speed, years } = next
    os.saveState(only === 'distance' ? { z: redshift, h0, matter } : only === 'travel' ? { speed, years } : next)
  }

  const z = number(inputs.z)
  const universe = attempt(() => cosmology(z, number(inputs.h0), number(inputs.matter)))
  const travel = attempt(() => timeDilation(number(inputs.speed), number(inputs.years)))
  const linearError = universe.value && z > 0 ? universe.value.linearMpc / universe.value.comovingMpc - 1 : 0

  const send = () => {
    const to = z > 0 ? z : 1
    os.share({
      title: `Distance and redshift up to z = ${to}`,
      columns: [{ name: 'Redshift' }, { name: 'Distance now', unit: 'billion ly' }, { name: 'Light travelled for', unit: 'billion years' }, { name: 'Simple Hubble law', unit: 'billion ly' }],
      rows: Array.from({ length: 101 }, (_, i) => {
        const at = (to * i) / 100
        const c = cosmology(at, number(inputs.h0), number(inputs.matter))
        return [at, toBly(c.comovingMpc), c.lookbackGyr, toBly(c.linearMpc)].map((n) => Number(n.toPrecision(7)))
      }),
      notes: `Flat universe, H₀ = ${inputs.h0} km/s/Mpc, matter share ${inputs.matter}.`,
    })
  }

  return (
    <div className="space-y-4 p-4 text-white sm:p-5">
      {only !== 'travel' && <Section title="How far away is a galaxy?" intro="Redshift says how much the universe has stretched since the light left. This works for any redshift up to 20.">
        <div className="mt-3 grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] items-end gap-3">
          <Field label="Redshift (z)" value={inputs.z} onChange={set('z')} />
          <Field label="Expansion rate H₀ (km/s/Mpc)" value={inputs.h0} onChange={set('h0')} />
          <Field label="Matter share of the universe" value={inputs.matter} onChange={set('matter')} />
        </div>
        {universe.value ? (
          <>
            <Results
              items={[
                ['Distance today', `${digits(toBly(universe.value.comovingMpc))} billion light-years`],
                ['The light travelled for', `${digits(universe.value.lookbackGyr)} billion years`],
                ['Universe’s age when it left', `${digits(universe.value.ageNowGyr - universe.value.lookbackGyr)} billion years`],
              ]}
            />
            {Math.abs(linearError) > 0.02 && (
              <p className="mt-3 text-sm text-amber-100">
                The textbook shortcut (distance = speed ÷ H₀) would give {digits(toBly(universe.value.linearMpc))} billion light-years here: {digits(linearError * 100, 0)}% too far. It only works at small redshift.
              </p>
            )}
            <button type="button" onClick={send} className="mt-3 rounded-lg border border-cyan-300/40 bg-cyan-400/15 px-3 py-2 text-sm hover:bg-cyan-400/25">
              {os.shareLabel ?? 'Send results…'}
            </button>
          </>
        ) : (
          <Problem text={universe.error} />
        )}
        <p className="mt-3 text-xs leading-relaxed text-white/55">
          Model: a flat universe of matter and dark energy. Radiation is left out (an effect under 1% here). The starting values are the Planck 2018 results.
        </p>
      </Section>}

      {only !== 'distance' && <Section title="Time on a fast ship" intro="Moving clocks run slow. At constant speed, how long passes back home?">
        <div className="mt-3 grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] items-end gap-3">
          <Field label="Speed (share of light speed, 0 to 1)" value={inputs.speed} onChange={set('speed')} />
          <Field label="Time on board (years)" value={inputs.years} onChange={set('years')} />
        </div>
        {travel.value ? (
          <Results
            items={[
              ['Time back home', `${digits(travel.value.years)} years`],
              ['Home clocks run faster by', `${digits(travel.value.gamma, 4)} times`],
            ]}
          />
        ) : (
          <Problem text={travel.error} />
        )}
        <p className="mt-3 text-xs text-white/55">Special relativity at constant speed. Speeding up, slowing down and gravity are not included.</p>
      </Section>}
    </div>
  )
}

function Section({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-white/10 bg-black/25 p-4">
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-white/65">{intro}</p>
      {children}
    </section>
  )
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block text-xs text-white/70">
      {label}
      <input
        value={value}
        maxLength={30}
        inputMode="decimal"
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 h-10 w-full rounded-lg border border-white/15 bg-black/40 px-3 text-sm text-white"
      />
    </label>
  )
}

function Results({ items }: { items: [string, string][] }) {
  return (
    <dl className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-2">
      {items.map(([label, value]) => (
        <div key={label} className="rounded-lg border border-white/10 bg-white/5 p-3">
          <dt className="text-xs text-white/60">{label}</dt>
          <dd className="mt-1 text-sm font-semibold">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

const Problem = ({ text }: { text?: string }) => (
  <p role="alert" className="mt-4 rounded-lg border border-amber-300/30 bg-amber-400/10 p-3 text-sm text-amber-100">
    {text}
  </p>
)
