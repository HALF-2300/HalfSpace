'use client'

import { useRef, useState } from 'react'
import { addProject, currentProject, deleteProject, LIMITS, newProject, parseProject, updateProject } from '../engine/model'
import { isKnownApp } from '../engine/registry'
import type { OSStore, Project } from '../engine/types'
import { Dialog } from './dialog'

const button =
  'rounded-lg border border-white/15 px-3 py-2 text-sm hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 disabled:opacity-40'
const MAX_FILE_BYTES = 3_000_000

export function ProjectsDialog({
  store,
  change,
  onClose,
}: {
  store: OSStore
  change: (update: (store: OSStore) => OSStore) => void
  onClose: () => void
}) {
  const current = currentProject(store)
  const [name, setName] = useState(current.name)
  const [message, setMessage] = useState('')
  const [deleting, setDeleting] = useState<string | null>(null)
  const file = useRef<HTMLInputElement>(null)
  const full = store.projects.length >= LIMITS.projects

  const open = (project: Project) => {
    change((s) => ({ ...s, currentId: project.id }))
    onClose()
  }
  const create = () => {
    change((s) => addProject(s, newProject(`Project ${s.projects.length + 1}`)))
    onClose()
  }
  const remove = (project: Project) => {
    change((s) => deleteProject(s, project.id))
    setDeleting(null)
    setMessage('Project deleted.')
  }
  const exportFile = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify({ halfspaceProject: 1, project: current }, null, 2)], { type: 'application/json' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `${current.name.replace(/[^\p{L}\p{N} _-]/gu, '').trim() || 'project'}.halfspace.json`
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  const importFile = async (picked: File | undefined) => {
    if (!picked) return
    try {
      if (picked.size > MAX_FILE_BYTES) throw new Error('too large')
      const data = JSON.parse(await picked.text())
      const project = data?.halfspaceProject === 1 ? parseProject(data.project, isKnownApp) : null
      if (!project) throw new Error('not a project')
      change((s) => addProject(s, project))
      onClose()
    } catch {
      setMessage('That file is not a HalfSpace project, or it is too large.')
    }
  }

  return (
    <Dialog title="Projects" onClose={onClose}>
      <p className="mt-1 text-sm text-white/65">
        Saved in this browser on this device. Export a project to keep a backup or move it to another device.
      </p>
      <form
        className="mt-4 flex gap-2"
        onSubmit={(event) => {
          event.preventDefault()
          change((s) => updateProject(s, (p) => ({ ...p, name: name.trim().slice(0, 60) || p.name })))
          setMessage('Renamed.')
        }}
      >
        <label className="min-w-0 flex-1">
          <span className="sr-only">Project name</span>
          <input
            value={name}
            maxLength={60}
            onChange={(e) => setName(e.target.value)}
            className="h-10 w-full rounded-lg border border-white/15 bg-black/40 px-3 text-sm"
          />
        </label>
        <button type="submit" className={button}>
          Rename
        </button>
      </form>
      <ul className="mt-4 max-h-60 space-y-2 overflow-y-auto">
        {store.projects.map((project) => (
          <li key={project.id} className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 p-2">
            <button
              type="button"
              onClick={() => open(project)}
              aria-current={project.id === current.id ? 'true' : undefined}
              className="min-w-0 flex-1 rounded px-2 py-1 text-start hover:bg-white/10"
            >
              <span className="block truncate text-sm font-medium">
                {project.name}
                {project.id === current.id && ' · open now'}
              </span>
              <span className="block text-xs text-white/55">
                {project.windows.length} open {project.windows.length === 1 ? 'app' : 'apps'} · {new Date(project.updatedAt).toLocaleString()}
              </span>
            </button>
            {deleting === project.id ? (
              <button type="button" className={`${button} border-red-400/50 text-red-200`} onClick={() => remove(project)}>
                Delete for good
              </button>
            ) : (
              <button type="button" className={button} aria-label={`Delete ${project.name}`} onClick={() => setDeleting(project.id)}>
                🗑
              </button>
            )}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className={`${button} border-cyan-300/40 bg-cyan-400/15`} onClick={create} disabled={full}>
          New project
        </button>
        <button type="button" className={button} onClick={exportFile}>
          Export this one
        </button>
        <button type="button" className={button} onClick={() => file.current?.click()} disabled={full}>
          Import
        </button>
        <input
          ref={file}
          type="file"
          accept=".json,application/json"
          hidden
          onChange={(e) => {
            void importFile(e.target.files?.[0])
            e.target.value = ''
          }}
        />
      </div>
      <p role="status" className="mt-3 min-h-5 text-sm text-cyan-200">
        {message}
      </p>
    </Dialog>
  )
}
