import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { disposeOrbitControls } from './controls'
import {
  ANDROMEDA_LY,
  cosmicToSolar,
  discOrientation,
  GALACTIC_CENTRE_LY,
  KM_PER_LY,
  LEVEL_VIEWS,
  levelForDistance,
  OBSERVABLE_UNIVERSE_LY,
  solarToCosmic,
  viewDirection,
  type CosmicLevel,
} from './cosmic'
import {
  loadCosmicWeb,
  loadLocalGroup,
  loadMilkyWay,
  loadStars,
  type Cluster,
  type CosmicWeb,
  type Galaxy,
  type Landmark,
  type MilkyWayData,
  type StarCatalogue,
  type StarRecord,
} from './cosmicData'
import { createCloudMaterial, createDistantSkyMaterial, createSkySphereMaterial, createStarFieldMaterial } from './cosmicMaterials'
import { ORBITING_PLANETS, julianDateTT, orbitPoint, planetElements, toWorld, KM_PER_AU, type Vec3 } from './ephemeris'
import { easeInOut, flightDuration, zoomPath, type ZoomPath } from './flight'
import { createGlowTexture, starColor } from './materials'
import { ARM_COLOURS, ARM_NAMES, buildDiscGalaxy, buildMilkyWay, type ArmId, type ParticleCloud } from './milkyWayModel'

/**
 * The explorer beyond the Solar System: nearby stars, the Milky Way, the Local Group, the
 * cosmic web and the observable universe, in one continuous scene measured in light-years.
 * It shares the Solar System scene's renderer and canvas; ExplorerEngine decides which of the
 * two is drawn and hands the camera over between them (see `enterFromSolar`).
 *
 * Layers fade in and out with the camera's distance, so zooming out from the Sun passes
 * through every scale without a cut.
 */

export type DatasetId = 'stars' | 'milky-way' | 'local-group' | 'cosmic-web' | 'microwave-sky'

export type CosmicSelection =
  | { kind: 'sun' }
  | { kind: 'star'; star: StarRecord }
  | { kind: 'galaxy'; galaxy: Galaxy }
  | { kind: 'galactic-centre' }
  | { kind: 'landmark'; landmark: Landmark }
  | { kind: 'cluster'; cluster: Cluster }

export interface CosmicSnapshot {
  level: CosmicLevel
  /** Camera to the point it orbits, light-years. */
  cameraDistanceLy: number
  /** Camera to the Sun, light-years. */
  fromSunLy: number
  /** Width of the view at the target's distance, light-years. */
  viewWidthLy: number
  targetName: string
  selection: CosmicSelection | null
  flying: boolean
  datasets: Record<DatasetId, 'idle' | 'loading' | 'ready' | 'failed'>
  counts: { stars: number; planetHosts: number; planets: number; masers: number; localGroup: number; galaxies: number }
}

export interface CosmicViewOptions {
  renderer: THREE.WebGLRenderer
  labelLayer: HTMLElement
  reducedMotion: boolean
  onSelect(selection: CosmicSelection | null): void
  onArrive(level: CosmicLevel | null): void
  onData(id: DatasetId, status: 'ready' | 'failed'): void
  isObstructed(x: number, y: number): boolean
}

interface Label {
  el: HTMLElement
  position: THREE.Vector3
  /** Visible while the camera–target distance (light-years) is inside this range. */
  range: [number, number]
  priority: number
  star?: StarRecord
  dynamicText?: (distance: number) => string
}

interface Flight {
  path: ZoomPath
  from: THREE.Vector3
  to: THREE.Vector3
  dir0: THREE.Vector3
  dir1: THREE.Vector3
  up0: THREE.Vector3
  up1: THREE.Vector3
  duration: number
  elapsed: number
  onDone?: () => void
}

const UP = new THREE.Vector3(0, 1, 0)
const v3 = (v: Vec3) => new THREE.Vector3(v[0], v[1], v[2])
const SUN_ABS_MAG = 4.83
/** Radius of the Milky Way's bright stellar disc, for its stand-in glow. */
const MILKY_WAY_RADIUS_LY = 50_000
/** Labels stay below the site's navigation bar (px). */
export const LABEL_TOP_INSET = 84

const ZERO_COUNTS = { stars: 0, planetHosts: 0, planets: 0, masers: 0, localGroup: 0, galaxies: 0 }

export class CosmicView {
  readonly scene = new THREE.Scene()
  readonly camera = new THREE.PerspectiveCamera(45, 1, 1e-7, 1e13)
  readonly controls: OrbitControls
  private readonly abort = new AbortController()
  private readonly labels: Label[] = []
  private readonly datasets: CosmicSnapshot['datasets'] = {
    stars: 'idle',
    'milky-way': 'idle',
    'local-group': 'idle',
    'cosmic-web': 'idle',
    'microwave-sky': 'idle',
  }
  private counts = { ...ZERO_COUNTS }
  private active = false
  private flight: Flight | null = null
  private interacting = false
  private width = 1
  private height = 1
  private selection: CosmicSelection | null = null
  private targetName = 'Sun'

  private catalogue: StarCatalogue | null = null
  private starPoints: THREE.Points | null = null
  private starMaterial: THREE.ShaderMaterial
  private sunPoint: THREE.Points
  private sunGlow: THREE.Sprite
  private skyPoints: THREE.Points | null = null
  private skyMaterial: THREE.ShaderMaterial
  private orbits = new THREE.Group()
  private rings = new THREE.Group()
  private milkyWay: { light: THREE.Points; dust: THREE.Points; arms: THREE.Group } | null = null
  private masers: THREE.Points | null = null
  private localGroup: THREE.Group | null = null
  private galaxies: Galaxy[] = []
  private web: THREE.Points | null = null
  private webData: CosmicWeb | null = null
  private cmb: THREE.Mesh | null = null
  private milkyWayData: MilkyWayData | null = null
  private readonly clouds: THREE.ShaderMaterial[] = []
  /** Glows for the Milky Way (kept outside the Milky Way group so they show from far away). */
  private readonly glows: THREE.Points[] = []
  private edgeLabel: Label | null = null

  constructor(private readonly options: CosmicViewOptions) {
    const canvas = options.renderer.domElement
    this.controls = new OrbitControls(this.camera, canvas)
    this.controls.enabled = false
    this.controls.enablePan = false
    this.controls.enableDamping = true
    this.controls.dampingFactor = 0.08
    this.controls.rotateSpeed = 0.55
    this.controls.zoomSpeed = 1.6
    this.controls.minDistance = 2e-4
    this.controls.maxDistance = 4e11
    this.controls.addEventListener('start', () => (this.interacting = true))
    this.controls.addEventListener('end', () => (this.interacting = false))

    const pixelRatio = options.renderer.getPixelRatio()
    this.starMaterial = createStarFieldMaterial(pixelRatio)
    this.skyMaterial = createDistantSkyMaterial(pixelRatio)

    // The Sun: a star like the others (absolute magnitude 4.83) plus a glow when close.
    const sun = new THREE.BufferGeometry()
    sun.setAttribute('position', new THREE.BufferAttribute(new Float32Array(3), 3))
    sun.setAttribute('absMag', new THREE.BufferAttribute(new Float32Array([SUN_ABS_MAG]), 1))
    const sunColour = starColor(0.65)
    sun.setAttribute('color', new THREE.BufferAttribute(new Float32Array([sunColour.r, sunColour.g, sunColour.b]), 3))
    sun.setAttribute('starIndex', new THREE.BufferAttribute(new Float32Array([-2]), 1))
    this.sunPoint = new THREE.Points(sun, this.starMaterial)
    this.sunPoint.frustumCulled = false
    this.scene.add(this.sunPoint)
    this.sunGlow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: createGlowTexture(), blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, transparent: true }),
    )
    this.scene.add(this.sunGlow)
    this.createOrbits()
    this.scene.add(this.orbits)
    this.createDistanceRings()

    this.addLabel({
      text: 'Sun',
      position: [0, 0, 0],
      range: [0, 1.5e6],
      priority: 100,
      kind: 'sun',
      select: { kind: 'sun' },
      dynamicText: (d) => (d < 2_000 ? 'Sun' : 'Sun · you are here'),
    })
    this.addLabel({ text: 'Sagittarius A*', position: [GALACTIC_CENTRE_LY, 0, 0], range: [4_000, 6e5], priority: 90, kind: 'landmark', select: { kind: 'galactic-centre' } })
    this.addLabel({ text: 'Local Group · you are here', position: [ANDROMEDA_LY[0] * 0.4, ANDROMEDA_LY[1] * 0.4, ANDROMEDA_LY[2] * 0.4], range: [9e7, 2.5e10], priority: 95, kind: 'region' })
    this.addLabel({ text: 'You are here', position: [0, 0, 0], range: [2.5e10, 1e13], priority: 95, kind: 'region' })
    this.edgeLabel = this.addLabel({ text: 'Edge of the observable universe', position: [0, OBSERVABLE_UNIVERSE_LY, 0], range: [1.5e10, 1e13], priority: 94, kind: 'region' })

    this.load()
  }

  // ---------------------------------------------------------------- data

  private async load() {
    const signal = this.abort.signal
    const step = async <T>(id: DatasetId, run: () => Promise<T>, use: (value: T) => void) => {
      this.datasets[id] = 'loading'
      try {
        const value = await run()
        if (signal.aborted) return
        use(value)
        this.datasets[id] = 'ready'
        this.options.onData(id, 'ready')
      } catch (error) {
        if (signal.aborted) return
        console.warn(`[explorer] ${id} failed:`, error)
        this.datasets[id] = 'failed'
        this.options.onData(id, 'failed')
      }
    }
    // The nearest scale first; the rest follow in the background.
    await step('stars', () => loadStars(signal), (c) => this.createStars(c))
    await step('milky-way', () => loadMilkyWay(signal), (d) => this.createMilkyWay(d))
    await step('local-group', () => loadLocalGroup(signal), ({ galaxies }) => this.createLocalGroup(galaxies))
    await step('cosmic-web', () => loadCosmicWeb(signal), (w) => this.createCosmicWeb(w))
    await step('microwave-sky', () => this.loadMicrowaveSky(), (t) => this.createMicrowaveSky(t))
  }

  private async loadMicrowaveSky(): Promise<THREE.Texture> {
    const response = await fetch('/textures/cmb/wmap-ilc-9yr.jpg', { signal: this.abort.signal })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const bitmap = await createImageBitmap(await response.blob(), { imageOrientation: 'flipY' })
    const texture = new THREE.Texture(bitmap as unknown as HTMLImageElement)
    texture.flipY = false // flipped while decoding; ImageBitmaps ignore flipY on upload
    texture.colorSpace = THREE.SRGBColorSpace
    texture.wrapS = THREE.RepeatWrapping
    texture.anisotropy = Math.min(4, this.options.renderer.capabilities.getMaxAnisotropy())
    texture.needsUpdate = true
    return texture
  }

  private createStars(catalogue: StarCatalogue) {
    this.catalogue = catalogue
    const { stars, sky } = catalogue
    const n = stars.length
    const position = new Float32Array(n * 3)
    const absMag = new Float32Array(n)
    const color = new Float32Array(n * 3)
    const index = new Float32Array(n)
    stars.forEach((star, i) => {
      position.set(star.position, i * 3)
      absMag[i] = star.absMag ?? 30 // no magnitude: never drawn, but still listed and selectable by name
      const c = star.kind === 'white dwarf' ? starColor(0.0) : starColor(star.bv ?? 0.9)
      color.set([c.r, c.g, c.b], i * 3)
      index[i] = i
    })
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(position, 3))
    geometry.setAttribute('absMag', new THREE.BufferAttribute(absMag, 1))
    geometry.setAttribute('color', new THREE.BufferAttribute(color, 3))
    geometry.setAttribute('starIndex', new THREE.BufferAttribute(index, 1))
    this.starPoints = new THREE.Points(geometry, this.starMaterial)
    this.starPoints.frustumCulled = false
    this.scene.add(this.starPoints)

    // Bright stars without a reliable parallax stay on the sky, as in the Solar System view.
    const skyPosition = new Float32Array(sky.length * 3)
    const skyColor = new Float32Array(sky.length * 3)
    const skySize = new Float32Array(sky.length)
    const skyAlpha = new Float32Array(sky.length)
    sky.forEach((s, i) => {
      skyPosition.set(s.direction, i * 3)
      const c = starColor(s.bv ?? 0.6)
      skyColor.set([c.r, c.g, c.b], i * 3)
      const b = Math.pow(10, -0.4 * (s.v + 1.46))
      skySize[i] = 1.5 + 6 * Math.pow(b, 0.28)
      skyAlpha[i] = Math.min(1, 0.22 + 1.1 * Math.pow(b, 0.3))
    })
    const skyGeometry = new THREE.BufferGeometry()
    skyGeometry.setAttribute('position', new THREE.BufferAttribute(skyPosition, 3))
    skyGeometry.setAttribute('color', new THREE.BufferAttribute(skyColor, 3))
    skyGeometry.setAttribute('size', new THREE.BufferAttribute(skySize, 1))
    skyGeometry.setAttribute('alpha', new THREE.BufferAttribute(skyAlpha, 1))
    this.skyPoints = new THREE.Points(skyGeometry, this.skyMaterial)
    this.skyPoints.frustumCulled = false
    this.skyPoints.renderOrder = -1
    this.scene.add(this.skyPoints)

    // Labels: named stars, and every system within 16 light-years (by designation if unnamed).
    for (const star of stars) {
      const near = star.distanceLy < 16
      if (!star.name && !near) continue
      this.addLabel({
        text: star.name ?? star.designation,
        position: star.position,
        range: [0, 4_000],
        priority: 0,
        kind: star.planets ? 'star-planets' : 'star',
        select: { kind: 'star', star },
        star,
      })
    }
    this.counts.stars = stars.length
    this.counts.planetHosts = stars.filter((s) => s.planets).length
    this.counts.planets = stars.reduce((sum, s) => sum + (s.planets?.length ?? 0), 0)
  }

  private cloudPoints(cloud: ParticleCloud, material: THREE.ShaderMaterial): THREE.Points {
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(cloud.positions, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(cloud.colors, 3))
    geometry.setAttribute('size', new THREE.BufferAttribute(cloud.sizes, 1))
    const points = new THREE.Points(geometry, material)
    points.frustumCulled = false
    this.clouds.push(material)
    return points
  }

  /** A single soft glow standing in for a whole galaxy when it is only a few pixels across. */
  private glow(centre: Vec3, radiusLy: number, absMag: number, colour: Vec3): THREE.Points {
    const lum = Math.min(1.4, Math.max(0.35, 0.35 + 0.12 * (-absMag - 15)))
    const material = createCloudMaterial({ fluxConserving: false, sharpness: 7, maxSize: 64, sizeFade: 'glow' })
    material.uniforms.galaxy.value.set(centre[0], centre[1], centre[2], radiusLy)
    const points = this.cloudPoints(
      { positions: new Float32Array(centre), colors: new Float32Array(colour.map((c) => c * lum)), sizes: new Float32Array([radiusLy * 1.3]), count: 1 },
      material,
    )
    points.renderOrder = 3
    return points
  }

  private createMilkyWay(data: MilkyWayData) {
    this.milkyWayData = data
    const coarse = window.matchMedia('(pointer: coarse)').matches
    const model = buildMilkyWay(coarse ? 0.6 : 1)
    const centre = new THREE.Vector4(GALACTIC_CENTRE_LY, 0, 0, MILKY_WAY_RADIUS_LY)
    const light = this.cloudPoints(model.light, createCloudMaterial({ nearFade: [250, 2_500], sharpness: 9, sizeFade: 'particles' }))
    const dust = this.cloudPoints(model.dust, createCloudMaterial({ blending: THREE.SubtractiveBlending, nearFade: [250, 2_500], sharpness: 7, sizeFade: 'particles' }))
    for (const points of [light, dust]) (points.material as THREE.ShaderMaterial).uniforms.galaxy.value.copy(centre)
    dust.renderOrder = 1
    this.glows.push(this.glow([GALACTIC_CENTRE_LY, 0, 0], MILKY_WAY_RADIUS_LY, -20.8, [1, 0.92, 0.82]))
    const arms = new THREE.Group()
    for (const line of model.armLines) {
      const geometry = new THREE.BufferGeometry().setFromPoints(line.points.map(v3))
      const material = new THREE.LineBasicMaterial({ color: ARM_COLOURS[line.id], transparent: true, opacity: 0, depthTest: false, depthWrite: false })
      const object = line.measured ? new THREE.Line(geometry, material) : new THREE.Line(geometry, new THREE.LineDashedMaterial({ color: ARM_COLOURS[line.id], dashSize: 900, gapSize: 900, transparent: true, opacity: 0, depthTest: false, depthWrite: false }))
      if (!line.measured) object.computeLineDistances()
      object.frustumCulled = false
      object.userData.measured = line.measured
      arms.add(object)
    }
    arms.visible = false
    this.scene.add(light, dust, arms, ...this.glows)
    this.milkyWay = { light, dust, arms }

    for (const { id, position } of model.armLabels) {
      this.addLabel({ text: ARM_NAMES[id], position, range: [9_000, 6e5], priority: 60, kind: 'arm', colour: ARM_COLOURS[id] })
    }
    for (const landmark of data.landmarks) {
      this.addLabel({ text: landmark.label, position: landmark.position, range: [900, 3e5], priority: 70, kind: 'landmark', select: { kind: 'landmark', landmark } })
    }

    // Masers: measured positions, coloured by arm.
    const n = data.masers.length
    const position = new Float32Array(n * 3)
    const color = new Float32Array(n * 3)
    const size = new Float32Array(n)
    data.masers.forEach((m, i) => {
      position.set(m.position, i * 3)
      const c = new THREE.Color(ARM_COLOURS[(m.arm as ArmId) in ARM_COLOURS ? (m.arm as ArmId) : 'other'])
      color.set([c.r, c.g, c.b], i * 3)
      size[i] = 260
    })
    this.masers = this.cloudPoints(
      { positions: position, colors: color, sizes: size, count: n },
      createCloudMaterial({ fluxConserving: false, sharpness: 6, maxSize: 9 }),
    )
    this.masers.renderOrder = 2
    this.scene.add(this.masers)
    this.counts.masers = n
  }

  private createLocalGroup(galaxies: Galaxy[]) {
    this.galaxies = galaxies
    const group = new THREE.Group()
    const find = (name: string) => galaxies.find((g) => g.name === name)
    const disc = (
      name: string,
      options: { radiusLy: number; pa: number; inclination: number; arms: number; count: number; seed: number; pitchDeg?: number; bulge?: number; absMag: number },
    ) => {
      const g = find(name)
      if (!g) return
      const { normal, major } = discOrientation(g.ra, g.dec, options.pa, options.inclination)
      const cloud = buildDiscGalaxy({ ...options, centre: g.position, normal, major })
      const points = this.cloudPoints(cloud, createCloudMaterial({ nearFade: [options.radiusLy * 0.05, options.radiusLy * 0.4], sizeFade: 'particles' }))
      ;(points.material as THREE.ShaderMaterial).uniforms.galaxy.value.set(...g.position, options.radiusLy)
      group.add(points)
      const glow = this.glow(g.position, options.radiusLy, g.absMag ?? options.absMag, [1, 0.93, 0.85])
      group.add(glow)
    }
    // Orientations: Andromeda i ≈ 77°, PA ≈ 38°; Triangulum from its catalogued PA and ellipticity.
    // Sizes: Andromeda's D25 disc ≈ 140,000 ly; Triangulum ≈ 55,000 ly; LMC ≈ 14,000 ly; SMC ≈ 7,000 ly.
    // Andromeda's absolute magnitude (about −21.5) is not in the dwarf-galaxy catalogue.
    disc('Andromeda', { radiusLy: 70_000, pa: 38, inclination: 77, arms: 2, count: 34_000, seed: 31, pitchDeg: 9, bulge: 0.24, absMag: -21.5 })
    const m33 = find('Triangulum')
    disc('Triangulum', { radiusLy: 27_000, pa: m33?.pa ?? 23, inclination: Math.acos(1 - (m33?.ell ?? 0.41)) / (Math.PI / 180), arms: 2, count: 12_000, seed: 33, pitchDeg: 18, bulge: 0.08, absMag: -18.8 })
    disc('LMC', { radiusLy: 7_000, pa: 170, inclination: 30, arms: 0, count: 7_000, seed: 50, bulge: 0.1, absMag: -18.1 })
    disc('SMC', { radiusLy: 3_500, pa: 45, inclination: 60, arms: 0, count: 3_000, seed: 62, bulge: 0.05, absMag: -16.8 })

    // Every other galaxy: a soft glow at its measured half-light size.
    const dwarfs = galaxies.filter((g) => !['Andromeda', 'Triangulum', 'LMC', 'SMC', 'The Galaxy', 'Canis Major'].includes(g.name))
    const position = new Float32Array(dwarfs.length * 3)
    const color = new Float32Array(dwarfs.length * 3)
    const size = new Float32Array(dwarfs.length)
    dwarfs.forEach((g, i) => {
      position.set(g.position, i * 3)
      // Dwarf galaxies are faint and diffuse: brightness rises gently with luminosity.
      const spread = Math.min(1, Math.sqrt(2_000 / Math.max(g.radiusLy ?? 600, 1)))
      const lum = Math.min(0.5, Math.max(0.14, 0.14 + 0.045 * (-(g.absMag ?? -8) - 7))) * Math.max(0.35, spread)
      color.set([lum, lum * 0.93, lum * 0.82], i * 3)
      size[i] = Math.max(300, (g.radiusLy ?? 600) * 2)
    })
    group.add(this.cloudPoints({ positions: position, colors: color, sizes: size, count: dwarfs.length }, createCloudMaterial({ minAlpha: 0.6, sharpness: 5, maxSize: 260 })))
    this.scene.add(group)
    this.localGroup = group

    for (const g of galaxies) {
      if (g.name === 'The Galaxy' || g.name === 'Canis Major') continue
      const major = ['Andromeda', 'Triangulum', 'LMC', 'SMC'].includes(g.name)
      const bright = (g.absMag ?? 0) < -9.5
      if (!major && !bright) continue
      const label = { LMC: 'Large Magellanic Cloud', SMC: 'Small Magellanic Cloud', Andromeda: 'Andromeda (M31)', Triangulum: 'Triangulum (M33)' }[g.name] ?? g.name
      this.addLabel({
        text: label,
        position: g.position,
        range: major ? (g.distanceLy < 3e5 ? [2.5e4, 1.2e8] : [2e5, 3e8]) : [3e5, 4e7],
        priority: major ? 85 : 40 - (g.absMag ?? 0),
        kind: 'galaxy',
        select: { kind: 'galaxy', galaxy: g },
      })
    }
    this.addLabel({ text: 'Milky Way', position: [GALACTIC_CENTRE_LY, 0, 0], range: [7e5, 3e8], priority: 92, kind: 'galaxy', select: { kind: 'galactic-centre' } })
    this.counts.localGroup = galaxies.length
  }

  private createCosmicWeb(web: CosmicWeb) {
    this.webData = web
    const color = new Float32Array(web.count * 3)
    const size = new Float32Array(web.count)
    for (let i = 0; i < web.count; i++) {
      // Brighter for more luminous galaxies (absolute K from −20 to −26).
      const lum = Math.min(1.3, Math.max(0.28, 0.45 + 0.2 * (-web.absK[i] - 23)))
      color.set([lum, lum * 0.9, lum * 0.78], i * 3)
      size[i] = 30_000
    }
    this.web = this.cloudPoints(
      { positions: web.positions, colors: color, sizes: size, count: web.count },
      createCloudMaterial({ fluxConserving: false, sharpness: 7, maxSize: 6 }),
    )
    this.scene.add(this.web)
    for (const cluster of web.clusters) {
      this.addLabel({ text: cluster.label, position: cluster.position, range: [3e7, 1.6e10], priority: 50, kind: 'cluster', select: { kind: 'cluster', cluster } })
    }
    this.counts.galaxies = web.count
  }

  private createMicrowaveSky(texture: THREE.Texture) {
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(OBSERVABLE_UNIVERSE_LY, 128, 64), createSkySphereMaterial(texture))
    sphere.frustumCulled = false
    sphere.renderOrder = -2
    this.scene.add(sphere)
    this.cmb = sphere
  }

  /** Circles in the Galactic plane around the Sun, for judging distances among the stars. */
  private createDistanceRings() {
    const az = THREE.MathUtils.degToRad(LEVEL_VIEWS.stars.azimuthDeg)
    for (const radius of [10, 25, 50, 100]) {
      const points: THREE.Vector3[] = []
      for (let i = 0; i <= 192; i++) {
        const a = (i / 192) * Math.PI * 2
        points.push(new THREE.Vector3(radius * Math.cos(a), 0, radius * Math.sin(a)))
      }
      const line = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(points),
        new THREE.LineBasicMaterial({ color: 0x8b93c9, transparent: true, opacity: 0, depthTest: false, depthWrite: false }),
      )
      line.frustumCulled = false
      this.rings.add(line)
      // Labelled on the side nearest the camera in the default view.
      this.addLabel({ text: `${radius} light-years`, position: [-radius * Math.cos(az), 0, radius * Math.sin(az)], range: [radius * 0.6, radius * 40], priority: 30, kind: 'scale' })
    }
    this.scene.add(this.rings)
  }

  /** The planets' orbits around the Sun, in their true tilt to the Galactic plane (about 60°). */
  private createOrbits() {
    const jd = julianDateTT(Date.now())
    for (const id of ['earth', ...ORBITING_PLANETS] as const) {
      const elements = planetElements(id === 'earth' ? 'emb' : id, jd)
      const points: THREE.Vector3[] = []
      for (let i = 0; i <= 256; i++) {
        const [x, y, z] = orbitPoint(elements, (i / 256) * 2 * Math.PI)
        const world = solarToCosmic(toWorld([x * KM_PER_AU, y * KM_PER_AU, z * KM_PER_AU]))
        points.push(new THREE.Vector3(world[0] / KM_PER_LY, world[1] / KM_PER_LY, world[2] / KM_PER_LY))
      }
      const line = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(points),
        new THREE.LineBasicMaterial({ color: 0x9aa7d6, transparent: true, opacity: 0.35, depthTest: false, depthWrite: false }),
      )
      line.frustumCulled = false
      this.orbits.add(line)
    }
  }

  // ---------------------------------------------------------------- labels

  private addLabel(spec: {
    text: string
    position: Vec3
    range: [number, number]
    priority: number
    kind: string
    select?: CosmicSelection
    star?: StarRecord
    colour?: string
    dynamicText?: (d: number) => string
  }): Label {
    const el = document.createElement(spec.select ? 'button' : 'div')
    el.className = 'ux-label'
    el.hidden = true
    el.dataset.kind = spec.kind
    el.dataset.scene = 'cosmic'
    if (spec.colour) el.style.setProperty('--ux-body', spec.colour)
    const dot = document.createElement('span')
    dot.className = 'ux-label-dot'
    const name = document.createElement('span')
    name.className = 'ux-label-name'
    name.textContent = spec.text
    el.append(dot, name)
    if (el instanceof HTMLButtonElement && spec.select) {
      el.type = 'button'
      el.tabIndex = -1
      el.setAttribute('aria-label', `Select ${spec.text}`)
      const selection = spec.select
      el.addEventListener('click', () => this.select(selection))
    } else {
      el.setAttribute('aria-hidden', 'true')
    }
    this.options.labelLayer.appendChild(el)
    const label: Label = { el, position: v3(spec.position), range: spec.range, priority: spec.priority, star: spec.star, dynamicText: spec.dynamicText }
    this.labels.push(label)
    return label
  }

  private updateLabels(distance: number) {
    const camera = this.camera
    const forward = camera.getWorldDirection(new THREE.Vector3())
    const selectedStar = this.selection?.kind === 'star' ? this.selection.star : null
    const candidates: { label: Label; x: number; y: number; priority: number }[] = []
    const ndc = new THREE.Vector3()
    for (const label of this.labels) {
      let show = this.active && distance >= label.range[0] && distance <= label.range[1]
      let priority = label.priority
      if (show && label.star) {
        const star = label.star
        const d = Math.max(1e-6, camera.position.distanceTo(label.position))
        const m = star.absMag === null ? 99 : star.absMag + 5 * Math.log10(d / 32.61563777)
        const nearTarget = this.controls.target.distanceTo(label.position)
        // Bright as seen from here, or one of the nearest systems to the point being orbited.
        priority = -m + (nearTarget < 18 ? 12 - nearTarget * 0.5 : 0) + (star.planets ? 1.5 : 0)
        show = m < 4.5 || nearTarget < 18 || star === selectedStar
        if (star === selectedStar) priority = 200
      }
      if (show) {
        const toLabel = label.position.clone().sub(camera.position)
        if (toLabel.dot(forward) <= 0) show = false
        else {
          ndc.copy(label.position).project(camera)
          if (Math.abs(ndc.x) > 1.05 || Math.abs(ndc.y) > 1.05) show = false
          else candidates.push({ label, x: ((ndc.x + 1) / 2) * this.width, y: ((1 - ndc.y) / 2) * this.height, priority })
        }
      }
      if (!show && !label.el.hidden) label.el.hidden = true
    }
    candidates.sort((a, b) => b.priority - a.priority)
    const shown: { x: number; y: number; w: number }[] = []
    let count = 0
    for (const c of candidates) {
      const w = (c.label.el.textContent?.length ?? 8) * 7 + 16
      const clash = shown.some((p) => Math.abs(p.x - c.x) < (p.w + w) / 2 && Math.abs(p.y - c.y) < 20)
      // The site's navigation bar covers the top of the view.
      const visible = !clash && count < 36 && c.y > LABEL_TOP_INSET + 18 && !this.options.isObstructed(c.x, c.y - 12)
      if (visible) {
        shown.push({ x: c.x, y: c.y, w })
        count++
        if (c.label.dynamicText) {
          const text = c.label.dynamicText(distance)
          const name = c.label.el.lastElementChild as HTMLElement
          if (name.textContent !== text) name.textContent = text
        }
        c.label.el.style.transform = `translate3d(${c.x.toFixed(1)}px, ${c.y.toFixed(1)}px, 0)`
        c.label.el.dataset.marker = 'dot'
        c.label.el.dataset.focus = String(c.priority >= 200)
      }
      if (c.label.el.hidden === visible) {
        c.label.el.hidden = !visible
        if (c.label.el instanceof HTMLButtonElement) c.label.el.tabIndex = visible ? 0 : -1
      }
    }
  }

  // ---------------------------------------------------------------- activation and hand-over

  setActive(active: boolean) {
    this.active = active
    this.controls.enabled = active && !this.flight
    if (!active) for (const label of this.labels) label.el.hidden = true
  }

  /**
   * Takes over from the Solar System scene: the camera keeps its offset from the Sun (converted
   * to light-years and to the Galactic frame) and its roll, which then eases to Galactic north.
   */
  enterFromSolar(offsetKm: Vec3) {
    const offset = solarToCosmic(offsetKm)
    this.camera.up.copy(v3(solarToCosmic([0, 1, 0])))
    this.controls.target.set(0, 0, 0)
    this.camera.position.set(offset[0] / KM_PER_LY, offset[1] / KM_PER_LY, offset[2] / KM_PER_LY)
    this.camera.lookAt(this.controls.target)
    this.targetName = 'Sun'
  }

  /** Flies back to the Sun so the Solar System scene can take over with this camera offset. */
  flyToSolarHandoff(offsetKm: Vec3, onDone: () => void) {
    const offset = v3(solarToCosmic(offsetKm))
    const distance = offset.length() / KM_PER_LY
    this.targetName = 'Sun'
    this.fly(new THREE.Vector3(), distance, offset.normalize(), v3(solarToCosmic([0, 1, 0])), onDone)
  }

  flyToLevel(level: CosmicLevel, onDone?: () => void) {
    const view = LEVEL_VIEWS[level]
    this.targetName = level === 'milky-way' ? 'Milky Way' : level === 'local-group' ? 'Local Group' : 'Sun'
    this.selection = null
    this.starMaterial.uniforms.highlight.value = -1
    this.fly(v3(view.target), view.distance, v3(viewDirection(view)), UP.clone(), () => {
      this.options.onArrive(level)
      onDone?.()
    })
  }

  flyToSelection(selection: CosmicSelection) {
    const place = this.placeOf(selection)
    if (!place) return
    this.targetName = place.name
    const direction = this.camera.position.clone().sub(place.position)
    if (direction.lengthSq() === 0) direction.copy(UP)
    // Arrive from slightly above the Galactic plane when orbiting large structures.
    if (selection.kind !== 'star' && selection.kind !== 'sun') direction.normalize().add(new THREE.Vector3(0, 0.6, 0))
    this.fly(place.position, place.distance, direction.normalize(), UP.clone(), () => this.options.onArrive(null))
  }

  private placeOf(selection: CosmicSelection): { position: THREE.Vector3; distance: number; name: string } | null {
    switch (selection.kind) {
      case 'sun':
        return { position: new THREE.Vector3(), distance: 24, name: 'Sun' }
      case 'star':
        return { position: v3(selection.star.position), distance: 1.6, name: selection.star.name ?? selection.star.designation }
      case 'galactic-centre':
        return { position: new THREE.Vector3(GALACTIC_CENTRE_LY, 0, 0), distance: 70_000, name: 'Galactic centre' }
      case 'landmark':
        return { position: v3(selection.landmark.position), distance: 2_500, name: selection.landmark.label }
      case 'galaxy': {
        const g = selection.galaxy
        const radius = g.name === 'Andromeda' ? 70_000 : g.name === 'Triangulum' ? 27_000 : g.name === 'LMC' ? 7_000 : g.name === 'SMC' ? 3_500 : g.radiusLy ?? 1_000
        return { position: v3(g.position), distance: Math.max(radius * 5, 8_000), name: g.name }
      }
      case 'cluster':
        return { position: v3(selection.cluster.position), distance: 3e7, name: selection.cluster.label }
    }
  }

  select(selection: CosmicSelection | null) {
    this.selection = selection
    this.starMaterial.uniforms.highlight.value = selection?.kind === 'star' ? selection.star.index : -1
    this.options.onSelect(selection)
  }

  private fly(to: THREE.Vector3, distance: number, direction: THREE.Vector3, up: THREE.Vector3, onDone?: () => void) {
    if (this.flight) this.finishFlight()
    const from = this.controls.target.clone()
    const offset = this.camera.position.clone().sub(from)
    const w0 = Math.max(1e-9, offset.length())
    const u1 = from.distanceTo(to)
    const path = zoomPath(u1, w0, distance)
    this.flight = {
      path,
      from,
      to: to.clone(),
      dir0: offset.normalize(),
      dir1: direction.clone().normalize(),
      up0: this.camera.up.clone(),
      up1: up.clone().normalize(),
      duration: this.options.reducedMotion ? 0 : flightDuration(path),
      elapsed: 0,
      onDone,
    }
    this.controls.enabled = false
    if (this.flight.duration === 0) this.finishFlight()
  }

  private updateFlight(dt: number) {
    const flight = this.flight!
    flight.elapsed += dt
    if (flight.elapsed >= flight.duration) {
      this.finishFlight()
      return
    }
    const t = easeInOut(flight.elapsed / flight.duration)
    const { u, w } = flight.path.at(t * flight.path.length)
    const u1 = flight.from.distanceTo(flight.to)
    const focus = flight.from.clone().lerp(flight.to, u1 > 0 ? Math.min(1, u / u1) : 1)
    const turn = new THREE.Quaternion().setFromUnitVectors(flight.dir0, flight.dir1)
    const direction = flight.dir0.clone().applyQuaternion(new THREE.Quaternion().slerp(turn, t))
    this.camera.up.copy(flight.up0).lerp(flight.up1, t).normalize()
    this.camera.position.copy(focus).addScaledVector(direction, w)
    this.controls.target.copy(focus)
    this.camera.lookAt(focus)
  }

  private finishFlight() {
    const flight = this.flight
    if (!flight) return
    this.flight = null
    this.camera.up.copy(flight.up1)
    this.controls.target.copy(flight.to)
    this.camera.position.copy(flight.to).addScaledVector(flight.dir1, flight.path.at(flight.path.length).w)
    this.camera.lookAt(flight.to)
    this.controls.enabled = this.active
    // OrbitControls assume y up; flights that end facing the Solar System hand over at once.
    if (flight.up1.distanceToSquared(UP) < 1e-9) this.controls.update()
    flight.onDone?.()
  }

  /**
   * After an automatic hand-over (the visitor zoomed out past the planets): keep going outwards
   * along the same line while the view turns from ecliptic to Galactic north.
   */
  continueOutward(onDone: () => void) {
    const offset = this.camera.position.clone().sub(this.controls.target)
    this.fly(this.controls.target.clone(), offset.length() * 4, offset.normalize(), UP.clone(), onDone)
  }

  /** The current camera offset from the Sun, in the Solar System scene's frame and kilometres. */
  solarOffsetKm(): Vec3 {
    const o = cosmicToSolar([this.camera.position.x, this.camera.position.y, this.camera.position.z])
    return [o[0] * KM_PER_LY, o[1] * KM_PER_LY, o[2] * KM_PER_LY]
  }

  /** Whether the camera is orbiting the Sun itself (rather than a star or galaxy). */
  get orbitingSun(): boolean {
    return this.controls.target.lengthSq() === 0
  }

  get flying() {
    return this.flight !== null
  }

  /** Progress of the current flight, 0–1 (1 when there is none). */
  get flightProgress(): number {
    const flight = this.flight
    return flight && flight.duration > 0 ? Math.min(1, flight.elapsed / flight.duration) : 1
  }

  /** Ends a flight where it was going, without running what was to follow it. */
  cancelFlight() {
    if (!this.flight) return
    this.flight.onDone = undefined
    this.finishFlight()
  }

  // ---------------------------------------------------------------- per frame

  /** Advances flights and controls; returns whether anything moved. */
  update(dt: number): boolean {
    if (this.flight) {
      this.updateFlight(dt)
      return true
    }
    return this.controls.update(dt) || this.interacting
  }

  render(renderer: THREE.WebGLRenderer) {
    const camera = this.camera
    camera.updateMatrixWorld()
    const distance = camera.position.distanceTo(this.controls.target)
    const fromSun = camera.position.length()
    const smooth = THREE.MathUtils.smoothstep
    const pixelRatio = renderer.getPixelRatio()
    const pixelScale = (this.height / 2 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) * pixelRatio

    // Solar System: the Sun's glow and the planets' orbits fade as the camera leaves.
    const near = 1 - smooth(fromSun, 0.004, 0.06)
    this.sunGlow.visible = near > 0.01
    this.sunGlow.scale.setScalar(fromSun * 0.055)
    ;(this.sunGlow.material as THREE.SpriteMaterial).opacity = near
    this.orbits.visible = near > 0.01
    for (const line of this.orbits.children as THREE.Line[]) (line.material as THREE.LineBasicMaterial).opacity = 0.35 * near

    const ringFade = smooth(distance, 5, 18) * (1 - smooth(distance, 900, 4_000))
    this.rings.visible = ringFade > 0.01
    for (const line of this.rings.children as THREE.Line[]) (line.material as THREE.LineBasicMaterial).opacity = 0.22 * ringFade

    // Stars: the naked-eye sky near the Sun, then a deeper exposure out among them.
    this.starMaterial.uniforms.magLimit.value = 6.5 + 9.5 * smooth(fromSun, 0.03, 4)
    this.starMaterial.uniforms.pixelRatio.value = pixelRatio
    const starFade = 1 - smooth(distance, 6_000, 40_000)
    this.starMaterial.uniforms.opacity.value = starFade
    if (this.starPoints) this.starPoints.visible = starFade > 0.01
    this.sunPoint.visible = starFade > 0.01
    if (this.skyPoints) {
      const fade = 1 - smooth(fromSun, 20, 300)
      this.skyMaterial.uniforms.opacity.value = fade
      this.skyMaterial.uniforms.pixelRatio.value = pixelRatio
      this.skyPoints.visible = fade > 0.01
    }

    for (const material of this.clouds) {
      material.uniforms.pixelScale.value = pixelScale
      material.uniforms.pixelRatio.value = pixelRatio
    }
    if (this.milkyWay) {
      const mw = smooth(fromSun, 400, 9_000) * (1 - smooth(distance, 4e8, 1.5e9))
      const { light, dust, arms } = this.milkyWay
      ;(light.material as THREE.ShaderMaterial).uniforms.opacity.value = 0.028 * mw
      ;(dust.material as THREE.ShaderMaterial).uniforms.opacity.value = 0.05 * mw * (1 - smooth(distance, 1e6, 4e6))
      for (const glow of this.glows) (glow.material as THREE.ShaderMaterial).uniforms.opacity.value = mw
      light.visible = mw > 0.005
      dust.visible = light.visible && distance < 4e6
      const armFade = smooth(distance, 20_000, 60_000) * (1 - smooth(distance, 4e5, 1e6)) * (this.showArms ? 1 : 0)
      arms.visible = armFade > 0.01
      for (const line of arms.children as THREE.Line[]) (line.material as THREE.LineBasicMaterial).opacity = armFade * (line.userData.measured ? 0.55 : 0.3)
    }
    if (this.masers) {
      const fade = smooth(distance, 2_500, 12_000) * (1 - smooth(distance, 6e5, 2e6))
      ;(this.masers.material as THREE.ShaderMaterial).uniforms.opacity.value = fade
      this.masers.visible = fade > 0.01
    }
    if (this.localGroup) {
      const fade = smooth(fromSun, 15_000, 120_000) * (1 - smooth(distance, 6e8, 3e9))
      for (const points of this.localGroup.children as THREE.Points[]) (points.material as THREE.ShaderMaterial).uniforms.opacity.value = 0.75 * fade
      this.localGroup.visible = fade > 0.005
    }
    if (this.web) {
      const fade = smooth(distance, 1.2e7, 1.2e8)
      ;(this.web.material as THREE.ShaderMaterial).uniforms.opacity.value = 0.85 * fade
      this.web.visible = fade > 0.01
    }
    if (this.cmb) {
      const fade = smooth(distance, 6e9, 4e10)
      ;(this.cmb.material as THREE.ShaderMaterial).uniforms.opacity.value = fade
      this.cmb.visible = fade > 0.01
    }
    if (this.edgeLabel) {
      // Keep the edge label on the sphere's outline, below its centre as seen from the camera.
      const view = camera.position.clone().normalize()
      const up = camera.up.clone().sub(view.clone().multiplyScalar(camera.up.dot(view))).normalize()
      this.edgeLabel.position.copy(up.multiplyScalar(-OBSERVABLE_UNIVERSE_LY * 0.9))
    }

    this.updateLabels(distance)
    renderer.render(this.scene, camera)
  }

  /** Spiral-arm centre lines (measured parts solid, extrapolated dashed). */
  showArms = true

  resize(width: number, height: number, viewShift: number) {
    this.width = width
    this.height = height
    this.camera.aspect = width / height
    const shift = Math.min(viewShift, width / 3)
    if (shift > 0) this.camera.setViewOffset(width + 2 * shift, height, 2 * shift, 0, width, height)
    else this.camera.clearViewOffset()
    this.camera.updateProjectionMatrix()
  }

  // ---------------------------------------------------------------- input

  orbit(dTheta: number, dPhi: number) {
    if (this.flight) return
    const target = this.controls.target
    const offset = this.camera.position.clone().sub(target)
    const s = new THREE.Spherical().setFromVector3(offset)
    s.theta += dTheta
    s.phi = Math.min(Math.PI - 0.05, Math.max(0.05, s.phi + dPhi))
    this.camera.position.copy(target).add(offset.setFromSpherical(s))
  }

  zoom(factor: number) {
    if (this.flight) return
    const target = this.controls.target
    const offset = this.camera.position.clone().sub(target)
    const length = Math.min(this.controls.maxDistance, Math.max(this.controls.minDistance, offset.length() * factor))
    this.camera.position.copy(target).add(offset.setLength(length))
  }

  /** The object nearest a screen point, if one is drawn within a few pixels of it. */
  pick(x: number, y: number): CosmicSelection | null {
    const camera = this.camera
    camera.updateMatrixWorld()
    const forward = camera.getWorldDirection(new THREE.Vector3())
    const distance = camera.position.distanceTo(this.controls.target)
    let best: { selection: CosmicSelection; d: number } | null = null
    const consider = (position: THREE.Vector3 | Vec3, selection: CosmicSelection, radiusPx = 14) => {
      const p = position instanceof THREE.Vector3 ? position.clone() : v3(position)
      if (p.clone().sub(camera.position).dot(forward) <= 0) return
      p.project(camera)
      const sx = ((p.x + 1) / 2) * this.width
      const sy = ((1 - p.y) / 2) * this.height
      const d = Math.hypot(sx - x, sy - y)
      if (d <= radiusPx && (!best || d < best.d)) best = { selection, d }
    }
    if (distance < 6_000) {
      consider(new THREE.Vector3(), { kind: 'sun' })
      const magLimit = this.starMaterial.uniforms.magLimit.value as number
      for (const star of this.catalogue?.stars ?? []) {
        if (star.absMag === null) continue
        const d = Math.max(1e-6, camera.position.distanceTo(v3(star.position)))
        if (star.absMag + 5 * Math.log10(d / 32.61563777) > magLimit) continue
        consider(star.position, { kind: 'star', star }, 10)
      }
    }
    if (distance > 1_500 && distance < 1e6) {
      consider(new THREE.Vector3(GALACTIC_CENTRE_LY, 0, 0), { kind: 'galactic-centre' }, 18)
      for (const landmark of this.milkyWayData?.landmarks ?? []) consider(landmark.position, { kind: 'landmark', landmark })
    }
    if (distance > 2e4 && distance < 4e8) {
      for (const galaxy of this.galaxies) if (galaxy.name !== 'The Galaxy') consider(galaxy.position, { kind: 'galaxy', galaxy }, 12)
    }
    if (distance > 2e7) for (const cluster of this.webData?.clusters ?? []) consider(cluster.position, { kind: 'cluster', cluster }, 16)
    return (best as { selection: CosmicSelection } | null)?.selection ?? null
  }

  snapshot(): CosmicSnapshot {
    const distance = this.camera.position.distanceTo(this.controls.target)
    return {
      level: levelForDistance(distance),
      cameraDistanceLy: distance,
      fromSunLy: this.camera.position.length(),
      viewWidthLy: 2 * distance * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)) * (this.width / this.height),
      targetName: this.targetName,
      selection: this.selection,
      flying: this.flight !== null,
      datasets: { ...this.datasets },
      counts: { ...this.counts },
    }
  }

  savedView(): { target: Vec3; offset: Vec3 } {
    const t = this.flight ? this.flight.to : this.controls.target
    const offset = this.flight
      ? this.flight.dir1.clone().multiplyScalar(this.flight.path.at(this.flight.path.length).w)
      : this.camera.position.clone().sub(this.controls.target)
    return { target: [t.x, t.y, t.z], offset: [offset.x, offset.y, offset.z] }
  }

  restoreView(view: { target: Vec3; offset: Vec3 }) {
    this.controls.target.copy(v3(view.target))
    this.camera.up.copy(UP)
    this.camera.position.copy(v3(view.target)).add(v3(view.offset))
    this.camera.lookAt(this.controls.target)
    this.controls.update()
  }

  dispose() {
    this.abort.abort()
    disposeOrbitControls(this.controls)
    this.scene.traverse((object) => {
      const mesh = object as THREE.Mesh
      mesh.geometry?.dispose()
      const materials = Array.isArray(mesh.material) ? mesh.material : mesh.material ? [mesh.material] : []
      for (const material of materials) {
        for (const value of Object.values(material)) if (value instanceof THREE.Texture) value.dispose()
        const uniforms = (material as THREE.ShaderMaterial).uniforms
        if (uniforms) for (const u of Object.values(uniforms)) if (u.value instanceof THREE.Texture) u.value.dispose()
        material.dispose()
      }
    })
    for (const label of this.labels) label.el.remove()
  }
}
