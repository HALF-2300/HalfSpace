'use client'

import { useEffect, useRef, useState } from 'react'
import { datasetToCsv, newId, parseSharedItem } from '../engine/model'
import type { AppHandle, Json, SharedItem } from '../engine/types'

type Entry = { id: string; item: SharedItem }
type State = { notes: string; entries: Entry[] }

const MAX_ENTRIES = 12
const MAX_NOTES = 20_000
const button = 'rounded-lg border border-white/15 px-3 py-2 text-sm text-white hover:bg-white/10'

function restore(state: Json | undefined): State {
  const saved = state as { notes?: unknown; entries?: unknown } | null | undefined
  const entries: Entry[] = []
  for (const entry of Array.isArray(saved?.entries) ? saved.entries : []) {
    const item = parseSharedItem(entry?.item)
    if (item && entries.length < MAX_ENTRIES) entries.push({ id: typeof entry.id === 'string' ? entry.id : newId(), item })
  }
  return { notes: typeof saved?.notes === 'string' ? saved.notes.slice(0, MAX_NOTES) : '', entries }
}

export default function Notebook({ os }: { os: AppHandle }) {
  const [state, setState] = useState(() => restore(os.initialState))
  const [message, setMessage] = useState('')
  const latest = useRef(state)

  const update = (next: State) => {
    latest.current = next
    setState(next)
    os.saveState(next as unknown as Json)
  }

  const { incoming, received } = os
  useEffect(() => {
    if (!incoming) return
    received()
    const { notes, entries } = latest.current
    const next = { notes, entries: [{ id: newId(), item: incoming }, ...entries] }
    if (entries.length >= MAX_ENTRIES || JSON.stringify(next).length > 390_000) {
      setMessage('This notebook is full. Delete a result, then send the new one again.')
      return
    }
    setMessage(`Added “${incoming.title}”.`)
    update(next)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [incoming])

  const download = ({ item }: Entry) => {
    const url = URL.createObjectURL(new Blob(['﻿', datasetToCsv(item)], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `${item.title.replace(/[^\p{L}\p{N} _-]/gu, '').trim().slice(0, 80) || 'data'}.csv`
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <div className="space-y-5 p-4 text-white sm:p-5">
      <label className="block">
        <span className="text-sm font-semibold">Notes</span>
        <textarea
          value={state.notes}
          maxLength={MAX_NOTES}
          dir="auto"
          onChange={(e) => update({ ...latest.current, notes: e.target.value })}
          placeholder="What did you try, and what did you find?"
          className="mt-2 block h-36 w-full resize-y rounded-lg border border-white/15 bg-black/40 p-3 text-sm leading-relaxed placeholder:text-white/40"
        />
      </label>
      <section aria-labelledby="notebook-results">
        <h3 id="notebook-results" className="text-sm font-semibold">
          Results
        </h3>
        <p role="status" className="mt-1 min-h-5 text-sm text-cyan-200">
          {message}
        </p>
        {!state.entries.length && <p className="text-sm text-white/65">Nothing yet. In Physics Lab or Cosmology Tools, choose “Send results…” and pick Notebook.</p>}
        <ul className="space-y-3">
          {state.entries.map((entry) => (
            <li key={entry.id} className="rounded-xl border border-white/10 bg-white/5 p-4">
              <h4 className="text-sm font-semibold">{entry.item.title}</h4>
              <p className="mt-1 text-xs text-white/60">
                From {entry.item.from} · {new Date(entry.item.sentAt).toLocaleString()} · {entry.item.rows.length} rows
              </p>
              {entry.item.notes && <p className="mt-2 text-sm text-white/75">{entry.item.notes}</p>}
              <div className="mt-3 max-h-44 overflow-auto rounded-lg border border-white/10">
                <table className="w-full text-right font-mono text-xs">
                  <thead className="sticky top-0 bg-[#10162d] text-white/70">
                    <tr>
                      {entry.item.columns.map((column, i) => (
                        <th key={i} scope="col" className="whitespace-nowrap px-3 py-2 font-medium">
                          {column.name}
                          {column.unit && ` (${column.unit})`}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {entry.item.rows.slice(0, 50).map((row, i) => (
                      <tr key={i} className="border-t border-white/5">
                        {row.map((value, j) => (
                          <td key={j} className="whitespace-nowrap px-3 py-1">
                            {Number(value.toPrecision(5)).toLocaleString('en-US', { maximumFractionDigits: 8 })}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {entry.item.rows.length > 50 && <p className="mt-1 text-xs text-white/55">First 50 rows. The CSV has all {entry.item.rows.length}.</p>}
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" className={button} onClick={() => os.share(entry.item)}>
                  Send to…
                </button>
                <button type="button" className={button} onClick={() => download(entry)}>
                  Download CSV
                </button>
                <button
                  type="button"
                  className={button}
                  onClick={() => {
                    update({ ...latest.current, entries: latest.current.entries.filter((e) => e.id !== entry.id) })
                    setMessage('Result deleted.')
                  }}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
