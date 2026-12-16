import { lazy } from 'react'
import type { AppManifest } from './types'

/**
 * Every app on the platform. Adding one means adding an entry here: the desktop, dock, windows,
 * saved projects and data sharing all read this list.
 */
export const APPS: AppManifest[] = [
  {
    id: 'physics',
    title: 'Physics Lab',
    icon: '🪐',
    runtime: 'native',
    description: 'Launch an object into orbit and see where gravity takes it.',
    size: { w: 900, h: 620 },
    component: lazy(() => import('../apps/physics-lab')),
  },
  {
    id: 'tools',
    title: 'Cosmology Tools',
    icon: '🧮',
    runtime: 'native',
    description: 'Redshift, distance, the age of light and time dilation.',
    size: { w: 760, h: 620 },
    component: lazy(() => import('../apps/cosmology-tools')),
  },
  {
    id: 'graph',
    title: 'Graph Studio',
    icon: '📈',
    runtime: 'sandbox',
    description: 'Plot data sent from the other apps.',
    acceptsData: true,
    size: { w: 760, h: 560 },
    src: '/os-apps/graph-studio.html',
  },
  {
    id: 'notebook',
    title: 'Notebook',
    icon: '📓',
    runtime: 'native',
    description: 'Notes and results for this project.',
    acceptsData: true,
    size: { w: 680, h: 600 },
    component: lazy(() => import('../apps/notebook')),
  },
  {
    id: 'universe',
    title: 'Universe Explorer',
    icon: '🌌',
    runtime: 'page',
    description: 'Fly from Earth to the edge of the observable universe.',
    size: { w: 1040, h: 660 },
    src: '/universe',
  },
  {
    id: 'halfmap',
    title: 'HalfMap',
    icon: '🌍',
    runtime: 'page',
    description: 'Zoom from orbit down to street level.',
    size: { w: 960, h: 640 },
    src: '/halfmap',
  },
  {
    id: 'simlab',
    title: 'Astro Sim Lab',
    icon: '⭐',
    runtime: 'page',
    description: 'Simple orbits, star lifetimes and bent light.',
    size: { w: 900, h: 640 },
    src: '/space/sim-lab',
  },
  {
    id: 'atlas',
    title: 'Universe Atlas',
    icon: '🗺️',
    runtime: 'native',
    description: 'Search highlights and famous missions.',
    component: lazy(() => import('../apps/universe-atlas').then((m) => ({ default: m.UniverseAtlasApp }))),
  },
  {
    id: 'gallery',
    title: 'Gallery',
    icon: '🖼️',
    runtime: 'native',
    description: 'Pictures from across the universe.',
    component: lazy(() => import('../apps/gallery').then((m) => ({ default: m.GalleryApp }))),
  },
  {
    id: 'encyclopedia',
    title: 'Encyclopedia',
    icon: '📚',
    runtime: 'page',
    description: 'Articles on stars, planets, galaxies and more.',
    size: { w: 900, h: 640 },
    src: '/space/encyclopedia',
  },
]

const byId = new Map(APPS.map((app) => [app.id, app]))
export const getApp = (id: string) => byId.get(id)
export const isKnownApp = (id: string) => byId.has(id)
