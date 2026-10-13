import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { BODIES, GALILEAN } from './catalog'
import {
  bodyBasis,
  GALILEAN_MOONS,
  galileanMoons,
  heliocentricPositions,
  julianDateTT,
  moonGeocentric,
  planetHeliocentric,
  skyDirection,
  toWorld,
  type BodyId,
  type GalileanMoon,
  type PlanetId,
  type Vec3,
} from './ephemeris'
import { easeInOut, flightDuration, zoomPath, type ZoomPath } from './flight'
import { createAtmosphereMaterial, createEarthMaterial, createGlowTexture, createStarMaterial, starColor } from './materials'
import { fallbackTexture, loadTexture, TEXTURES, type ImageryStatus } from './textures'

/**
 * The exploration engine: a true-scale Solar System (1 world unit = 1 km) with the bodies at
 * their computed positions for the displayed time, an orbit camera that follows the body in
 * focus, and smooth flights between bodies.
 *
 * Precision: three.js composes model-view matrices in double precision on the CPU, so objects
 * near the camera stay exact even ~10⁹ km from the origin; shaders work in view space; and a
 * logarithmic depth buffer covers the range from the surface to the outer planets.
 */

export type Destination = Exclude<BodyId, 'sun'>
export const DESTINATIONS: Destination[] = ['earth', 'moon', 'mars', 'jupiter']

export interface SavedView {
  focus: Destination
  /** Camera position relative to the focus body, world frame, km. */
  offset?: Vec3
}

export interface FlightState {
  from: Destination
  to: Destination
  progress: number
  distanceKm: number
}

export interface EngineSnapshot {
  time: number
  rate: number
  /** Following the real clock (as opposed to a paused or sped-up simulation). */
  live: boolean
  /** Current render resolution multiplier and recent frame rate (for diagnostics). */
  pixelRatio: number
  fps: number
  focus: Destination
  flight: FlightState | null
  /** Heliocentric, J2000 ecliptic, km. */
  positions: Record<BodyId, Vec3>
  /** Galilean moons relative to Jupiter, J2000 ecliptic, km. */
  moons: Record<GalileanMoon, Vec3>
  cameraDistanceKm: number
  altitudeKm: number
}

export interface EngineCallbacks {
  onArrive?(id: Destination): void
  onDepart?(flight: FlightState): void
  onImagery?(id: Destination, status: ImageryStatus): void
  onContextLost?(): void
  onContextRestored?(): void
}

export interface EngineOptions {
  container: HTMLElement
  labelLayer: HTMLElement
  /** Labels are hidden under elements marked `data-ux-obstacle` inside this element. */
  obstacleRoot?: HTMLElement
  reducedMotion: boolean
  initial: SavedView
  callbacks: EngineCallbacks
}

interface BodyObject {
  id: BodyId
  group: THREE.Group
  mesh: THREE.Mesh
  atmosphere?: THREE.Mesh
  label: HTMLElement
}

interface Flight {
  from: Destination
  to: Destination
  path: ZoomPath
  u1: number
  duration: number
  elapsed: number
  dir0: THREE.Vector3
  dir1: THREE.Vector3
}

const ORBIT_PERIOD_DAYS: Record<PlanetId, number> = { emb: 365.256, mars: 686.98, jupiter: 4332.59 }
const SIDEREAL_MONTH_DAYS = 27.3217
const UP = new THREE.Vector3(0, 1, 0)

const v3 = (v: Vec3) => new THREE.Vector3(v[0], v[1], v[2])

export class ExplorerEngine {
  readonly renderer: THREE.WebGLRenderer
  private readonly scene = new THREE.Scene()
  private readonly camera: THREE.PerspectiveCamera
  private readonly controls: OrbitControls
  private readonly bodies = new Map<BodyId, BodyObject>()
  private readonly satellites = new Map<GalileanMoon, { mesh: THREE.Mesh; label: HTMLElement }>()
  private readonly satelliteOrbits = new THREE.Group()
  private moonPositions: Record<GalileanMoon, Vec3>
  /** Jupiter's moons are labelled only when the camera is in the Jupiter system. */
  private static readonly SATELLITE_LABEL_RANGE_KM = 4e7
  private readonly orbits: { line: THREE.Line; body: Destination }[] = []
  private moonOrbit: THREE.Line | null = null
  private moonOrbitGroup = new THREE.Group()
  private moonOrbitJd = 0
  private sunGlow: THREE.Sprite
  private stars: THREE.Points | null = null
  private earthMaterial: THREE.ShaderMaterial
  private atmospheres: THREE.ShaderMaterial[] = []
  private readonly abort = new AbortController()
  private readonly resizeObserver: ResizeObserver
  private readonly visibilityObserver: IntersectionObserver
  private onScreen = true
  private frame = 0
  private lastFrame = performance.now()
  private lastRender = 0
  private interacting = false
  private dirty = true
  private disposed = false
  private viewShift = 0
  private width = 1
  private height = 1
  private obstacles: { left: number; top: number; right: number; bottom: number }[] = []
  private obstaclesMeasured = 0

  private simTime = Date.now()
  private rate = 1
  private live = true
  private maxPixelRatio = 2
  private frameStats = { total: 0, count: 0, calmWindows: 0, fps: 0 }
  private focus: Destination
  private flight: Flight | null = null
  private positions: Record<BodyId, Vec3>
  private pointerDown: { x: number; y: number; t: number } | null = null

  constructor(private readonly options: EngineOptions) {
    const { container } = options
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      logarithmicDepthBuffer: true,
      powerPreference: 'high-performance',
    })
    this.renderer.setClearColor(0x000000, 1)
    this.renderer.toneMapping = THREE.NoToneMapping
    const coarse = window.matchMedia('(pointer: coarse)').matches
    this.maxPixelRatio = Math.min(window.devicePixelRatio || 1, coarse ? 1.75 : 2)
    this.renderer.setPixelRatio(this.maxPixelRatio)
    const canvas = this.renderer.domElement
    canvas.style.display = 'block'
    canvas.style.width = '100%'
    canvas.style.height = '100%'
    canvas.style.touchAction = 'none'
    canvas.setAttribute('aria-hidden', 'true')
    canvas.dataset.explorer = ''
    container.appendChild(canvas)

    this.camera = new THREE.PerspectiveCamera(45, 1, 0.01, 1e12)
    this.focus = options.initial.focus
    this.positions = heliocentricPositions(julianDateTT(this.simTime))
    this.moonPositions = galileanMoons(julianDateTT(this.simTime))

    this.controls = new OrbitControls(this.camera, canvas)
    this.controls.enablePan = false
    this.controls.enableDamping = true
    this.controls.dampingFactor = 0.08
    this.controls.rotateSpeed = 0.55
    this.controls.zoomSpeed = 1.1
    this.controls.maxDistance = 5e10
    this.controls.addEventListener('start', () => (this.interacting = true))
    this.controls.addEventListener('end', () => (this.interacting = false))

    this.scene.add(new THREE.AmbientLight(0xffffff, 0.03))
    const sunlight = new THREE.PointLight(0xffffff, 3.1, 0, 0)
    this.scene.add(sunlight)

    this.earthMaterial = createEarthMaterial(fallbackTexture(BODIES.earth.color), null)
    this.sunGlow = this.createSun()
    this.createBodies()
    this.createSatellites()
    this.createOrbits()
    this.scene.add(this.moonOrbitGroup)
    this.loadImagery()
    this.loadStars()

    canvas.addEventListener('pointerdown', this.onPointerDown)
    canvas.addEventListener('pointerup', this.onPointerUp)
    canvas.addEventListener('webglcontextlost', this.onContextLost)
    canvas.addEventListener('webglcontextrestored', this.onContextRestored)
    this.resizeObserver = new ResizeObserver(() => this.resize())
    this.resizeObserver.observe(container)
    // Nothing is drawn while the view is scrolled out of sight (the clock keeps running).
    this.visibilityObserver = new IntersectionObserver(([entry]) => {
      this.onScreen = entry.isIntersecting
      this.dirty = true
    })
    this.visibilityObserver.observe(container)
    this.resize()

    this.updateBodies()
    this.placeInitialCamera(options.initial)
    this.precompile()
    this.frame = requestAnimationFrame(this.loop)
  }

  // ---------------------------------------------------------------- public API

  travelTo(to: Destination) {
    if (this.disposed) return
    if (this.flight) this.finishFlight()
    if (to === this.focus) {
      this.startFlight(to, to, this.arrivalDistance(to), this.arrivalDirection(to))
      return
    }
    this.startFlight(this.focus, to, this.arrivalDistance(to), this.arrivalDirection(to))
  }

  /** Simulation speed in seconds per second; 0 pauses. Choosing 1× while following the clock stays live. */
  setRate(rate: number) {
    if (!(rate === 1 && this.live)) this.live = false
    this.rate = rate
    this.dirty = true
  }

  /** Back to the real current time, following the clock. */
  resetTime() {
    this.live = true
    this.simTime = Date.now()
    this.rate = 1
    this.dirty = true
  }

  /** Rotates the view around the focus (radians). */
  orbit(dTheta: number, dPhi: number) {
    if (this.flight) return
    const offset = this.camera.position.clone().sub(this.controls.target)
    const s = new THREE.Spherical().setFromVector3(offset)
    s.theta += dTheta
    s.phi = Math.min(Math.PI - 0.05, Math.max(0.05, s.phi + dPhi))
    this.camera.position.copy(this.controls.target).add(offset.setFromSpherical(s))
    this.dirty = true
  }

  /** Moves the camera towards (factor < 1) or away from the focus. */
  zoom(factor: number) {
    if (this.flight) return
    const offset = this.camera.position.clone().sub(this.controls.target)
    const length = Math.min(this.controls.maxDistance, Math.max(this.controls.minDistance, offset.length() * factor))
    this.camera.position.copy(this.controls.target).add(offset.setLength(length))
    this.dirty = true
  }

  /** Shifts the picture left by `px` (to keep the focus clear of a side panel). */
  setViewShift(px: number) {
    this.viewShift = Math.max(0, Math.round(px))
    this.resize()
  }

  snapshot(): EngineSnapshot {
    const target = this.controls.target
    const cameraDistanceKm = this.camera.position.distanceTo(target)
    const flight = this.flight
    return {
      time: this.simTime,
      rate: this.rate,
      live: this.live,
      pixelRatio: this.renderer.getPixelRatio(),
      fps: this.frameStats.fps,
      focus: this.focus,
      flight: flight ? this.flightState(flight) : null,
      positions: this.positions,
      moons: this.moonPositions,
      cameraDistanceKm,
      altitudeKm: cameraDistanceKm - BODIES[this.focus].radiusKm.mean,
    }
  }

  savedView(): SavedView {
    // Mid-flight, remember where the flight is going rather than a point in empty space.
    if (this.flight) {
      const arrival = this.flight.dir1.clone().multiplyScalar(this.flight.path.at(this.flight.path.length).w)
      return { focus: this.flight.to, offset: [arrival.x, arrival.y, arrival.z] }
    }
    const offset = this.camera.position.clone().sub(this.controls.target)
    return { focus: this.focus, offset: [offset.x, offset.y, offset.z] }
  }

  /**
   * The point on Earth directly below the camera and a HalfMap zoom that shows a similar
   * area, or null when Earth is not in focus.
   */
  earthSurfaceView(): { lat: number; lng: number; zoom: number } | null {
    if (this.focus !== 'earth' || this.flight) return null
    const earth = this.bodies.get('earth')!
    const toCamera = this.camera.position.clone().sub(earth.group.position)
    const distanceKm = toCamera.length()
    toCamera.normalize()
    const [lon0, pole, negLon90] = bodyBasis('earth', julianDateTT(this.simTime)).map(v3)
    const x = toCamera.dot(lon0)
    const y = toCamera.dot(pole)
    const z = toCamera.dot(negLon90)
    const geocentric = Math.asin(Math.max(-1, Math.min(1, y)))
    const flattening = 1 / 298.257223563
    const lat = Math.atan(Math.tan(geocentric) / (1 - flattening) ** 2)
    const lng = Math.atan2(-z, x)
    const altitude = Math.max(1, distanceKm - BODIES.earth.radiusKm.mean)
    const visibleKm = 2 * altitude * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2))
    // MapLibre (512 px tiles): ground km per screen height = height · 40075 · cos(lat) / (512 · 2^zoom)
    const zoom = Math.log2((this.height * 40075.017 * Math.cos(lat)) / (512 * visibleKm))
    return {
      lat: THREE.MathUtils.radToDeg(lat),
      lng: THREE.MathUtils.radToDeg(lng),
      zoom: Math.min(18, Math.max(1, zoom)),
    }
  }

  dispose() {
    this.disposed = true
    cancelAnimationFrame(this.frame)
    this.abort.abort()
    this.resizeObserver.disconnect()
    this.visibilityObserver.disconnect()
    const canvas = this.renderer.domElement
    canvas.removeEventListener('pointerdown', this.onPointerDown)
    canvas.removeEventListener('pointerup', this.onPointerUp)
    canvas.removeEventListener('webglcontextlost', this.onContextLost)
    canvas.removeEventListener('webglcontextrestored', this.onContextRestored)
    this.controls.dispose()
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
    for (const body of this.bodies.values()) body.label.remove()
    for (const satellite of this.satellites.values()) satellite.label.remove()
    this.renderer.dispose()
    this.renderer.forceContextLoss()
    canvas.remove()
  }

  // ---------------------------------------------------------------- scene

  private createSun(): THREE.Sprite {
    const info = BODIES.sun
    const group = new THREE.Group()
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(1, 64, 32),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 0.96, 0.88), toneMapped: false }),
    )
    mesh.scale.setScalar(info.radiusKm.mean)
    group.add(mesh)
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: createGlowTexture(),
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        transparent: true,
        toneMapped: false,
      }),
    )
    group.add(glow)
    this.scene.add(group)
    this.bodies.set('sun', { id: 'sun', group, mesh, label: this.createLabel('sun') })
    return glow
  }

  private createBodies() {
    const sphere = (w: number, h: number) => new THREE.SphereGeometry(1, w, h)
    for (const id of DESTINATIONS) {
      const info = BODIES[id]
      const group = new THREE.Group()
      const material =
        id === 'earth'
          ? this.earthMaterial
          : new THREE.MeshStandardMaterial({
              map: fallbackTexture(info.color, id === 'jupiter'),
              roughness: 1,
              metalness: 0,
            })
      const mesh = new THREE.Mesh(id === 'earth' ? sphere(192, 96) : sphere(128, 64), material)
      mesh.matrixAutoUpdate = false
      group.add(mesh)

      let atmosphere: THREE.Mesh | undefined
      const atmosphereSpec = { earth: ['#5c9dff', 1.15, 1.025], mars: ['#d9a07a', 0.35, 1.012], jupiter: ['#e8dcc8', 0.25, 1.01] } as const
      if (id in atmosphereSpec) {
        const [color, strength, scale] = atmosphereSpec[id as keyof typeof atmosphereSpec]
        const material = createAtmosphereMaterial(color, strength, 1 / scale)
        this.atmospheres.push(material)
        atmosphere = new THREE.Mesh(sphere(96, 48), material)
        atmosphere.scale.setScalar(info.radiusKm.equatorial * scale)
        group.add(atmosphere)
      }
      this.scene.add(group)
      this.bodies.set(id, { id, group, mesh, atmosphere, label: this.createLabel(id) })
    }
  }

  /** A destination's label is a button that travels there; other labels are decorative. */
  private createLabel(id: BodyId): HTMLElement {
    const info = BODIES[id]
    return this.makeLabel(id, info.name, info.color, id === 'sun' ? undefined : (id as Destination))
  }

  private makeLabel(key: string, text: string, color: string, destination?: Destination): HTMLElement {
    const label = document.createElement(destination ? 'button' : 'div')
    label.className = 'ux-label'
    label.hidden = true
    label.dataset.body = key
    label.style.setProperty('--ux-body', color)
    if (label instanceof HTMLButtonElement && destination) {
      label.type = 'button'
      label.setAttribute('aria-label', `Travel to ${text}`)
      label.addEventListener('click', () => this.travelTo(destination))
    } else {
      label.setAttribute('aria-hidden', 'true')
    }
    const dot = document.createElement('span')
    dot.className = 'ux-label-dot'
    const name = document.createElement('span')
    name.className = 'ux-label-name'
    name.textContent = text
    label.append(dot, name)
    this.options.labelLayer.appendChild(label)
    return label
  }

  private createSatellites() {
    const geometry = new THREE.SphereGeometry(1, 48, 24)
    for (const id of GALILEAN_MOONS) {
      const info = GALILEAN[id]
      const mesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: info.color, roughness: 1, metalness: 0 }))
      mesh.scale.setScalar(info.radiusKm)
      this.scene.add(mesh)
      const label = this.makeLabel(id, info.name, info.color)
      label.dataset.kind = 'satellite'
      this.satellites.set(id, { mesh, label })

      // Mean orbit in Jupiter's equatorial plane (the group's xz-plane).
      const n = 256
      const points = new Float32Array((n + 1) * 3)
      for (let i = 0; i <= n; i++) {
        const angle = (i / n) * Math.PI * 2
        points.set([info.orbitKm * Math.cos(angle), 0, info.orbitKm * Math.sin(angle)], i * 3)
      }
      const ring = new THREE.BufferGeometry()
      ring.setAttribute('position', new THREE.BufferAttribute(points, 3))
      const line = new THREE.Line(ring, new THREE.LineBasicMaterial({ color: info.color, transparent: true, opacity: 0, depthWrite: false }))
      line.frustumCulled = false
      this.satelliteOrbits.add(line)
    }
    const [, pole] = bodyBasis('jupiter', julianDateTT(this.simTime)).map(v3)
    this.satelliteOrbits.quaternion.setFromUnitVectors(UP, pole)
    this.scene.add(this.satelliteOrbits)
  }

  /** Pulls back from Jupiter to frame the orbits of its four large moons, from above their plane. */
  viewJupiterMoons() {
    if (this.disposed || this.focus !== 'jupiter') return
    if (this.flight) this.finishFlight()
    const halfV = THREE.MathUtils.degToRad(this.camera.fov / 2)
    const halfH = Math.atan(Math.tan(halfV) * ((this.width - this.viewShift) / this.height))
    const distance = (GALILEAN.callisto.orbitKm * 1.15) / Math.tan(Math.min(halfV, halfH))
    const [, pole] = bodyBasis('jupiter', julianDateTT(this.simTime)).map(v3)
    const toSun = this.bodyPosition('sun').clone().sub(this.bodyPosition('jupiter')).normalize()
    const direction = toSun.applyAxisAngle(pole, THREE.MathUtils.degToRad(-40)).multiplyScalar(0.55).add(pole).normalize()
    this.startFlight('jupiter', 'jupiter', distance, direction)
  }

  private createOrbits() {
    const jd = julianDateTT(this.simTime)
    const planets: [PlanetId, Destination][] = [
      ['emb', 'earth'],
      ['mars', 'mars'],
      ['jupiter', 'jupiter'],
    ]
    for (const [planet, body] of planets) {
      const n = 720
      const points = new Float32Array((n + 1) * 3)
      for (let i = 0; i <= n; i++) {
        const p = toWorld(planetHeliocentric(planet, jd + (ORBIT_PERIOD_DAYS[planet] * i) / n))
        points.set(p, i * 3)
      }
      const geometry = new THREE.BufferGeometry()
      geometry.setAttribute('position', new THREE.BufferAttribute(points, 3))
      const line = new THREE.Line(
        geometry,
        new THREE.LineBasicMaterial({ color: BODIES[body].color, transparent: true, opacity: 0, depthWrite: false }),
      )
      line.frustumCulled = false
      this.scene.add(line)
      this.orbits.push({ line, body })
    }
    this.updateMoonOrbit(jd)
  }

  /** The Moon's actual path around Earth over one month centred on the displayed time. */
  private updateMoonOrbit(jd: number) {
    const n = 360
    const points = new Float32Array((n + 1) * 3)
    for (let i = 0; i <= n; i++) {
      const p = toWorld(moonGeocentric(jd + SIDEREAL_MONTH_DAYS * (i / n - 0.5)))
      points.set(p, i * 3)
    }
    if (!this.moonOrbit) {
      const geometry = new THREE.BufferGeometry()
      geometry.setAttribute('position', new THREE.BufferAttribute(points, 3))
      this.moonOrbit = new THREE.Line(
        geometry,
        new THREE.LineBasicMaterial({ color: BODIES.moon.color, transparent: true, opacity: 0, depthWrite: false }),
      )
      this.moonOrbit.frustumCulled = false
      this.moonOrbitGroup.add(this.moonOrbit)
    } else {
      const attribute = this.moonOrbit.geometry.getAttribute('position') as THREE.BufferAttribute
      ;(attribute.array as Float32Array).set(points)
      attribute.needsUpdate = true
    }
    this.moonOrbitJd = jd
  }

  private loadImagery() {
    const signal = this.abort.signal
    const gl = this.renderer
    const anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy())
    const big = gl.capabilities.maxTextureSize >= 4096 && Math.min(screen.width, screen.height) >= 700
    const maxWidth = big ? 4096 : 2048
    const report = (id: Destination, status: ImageryStatus) => this.options.callbacks.onImagery?.(id, status)
    const swap = (old: THREE.Texture | null | undefined, next: THREE.Texture) => {
      if (this.disposed) {
        next.dispose()
        return false
      }
      old?.dispose()
      // Upload now rather than on the first frame the body is seen, which would stall a flight.
      this.renderer.initTexture(next)
      this.dirty = true
      return true
    }

    for (const id of DESTINATIONS) report(id, 'loading')

    const earthUniforms = this.earthMaterial.uniforms
    const setDay = (texture: THREE.Texture) => {
      if (swap(earthUniforms.dayMap.value, texture)) earthUniforms.dayMap.value = texture
    }
    const setNight = (texture: THREE.Texture) => {
      if (swap(earthUniforms.nightMap.value, texture)) {
        earthUniforms.nightMap.value = texture
        earthUniforms.hasNight.value = 1
      }
    }
    Promise.all([
      loadTexture(TEXTURES.earthDay, { maxWidth, anisotropy, signal, onUpgrade: setDay }).then(setDay),
      loadTexture(TEXTURES.earthNight, { maxWidth, anisotropy, signal, onUpgrade: setNight }).then(setNight),
    ])
      .then(() => report('earth', 'ready'))
      .catch((error) => {
        if (signal.aborted) return
        console.warn('[explorer] Earth imagery failed:', error)
        report('earth', 'fallback')
      })

    for (const id of ['moon', 'mars', 'jupiter'] as const) {
      const material = this.bodies.get(id)!.mesh.material as THREE.MeshStandardMaterial
      loadTexture(TEXTURES[id], { maxWidth, anisotropy, signal })
        .then((texture) => {
          if (!swap(material.map, texture)) return
          // The placeholder already used a map, so the shader needs no recompiling.
          material.map = texture
          report(id, 'ready')
        })
        .catch((error) => {
          if (signal.aborted) return
          console.warn(`[explorer] ${id} imagery failed:`, error)
          report(id, 'fallback')
        })
    }
  }

  private async loadStars() {
    try {
      const response = await fetch('/data/stars/bsc5.json', { signal: this.abort.signal })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const { stars } = (await response.json()) as { stars: [number, number, number, number][] }
      if (this.disposed) return
      const count = stars.length
      const position = new Float32Array(count * 3)
      const color = new Float32Array(count * 3)
      const size = new Float32Array(count)
      const alpha = new Float32Array(count)
      stars.forEach(([ra, dec, vmag, bv], i) => {
        position.set(skyDirection(ra, dec), i * 3)
        const c = starColor(bv)
        color.set([c.r, c.g, c.b], i * 3)
        // Relative brightness, Sirius (V = −1.46) = 1.
        const b = Math.pow(10, -0.4 * (vmag + 1.46))
        size[i] = 1.5 + 6 * Math.pow(b, 0.28)
        alpha[i] = Math.min(1, 0.22 + 1.1 * Math.pow(b, 0.3))
      })
      const geometry = new THREE.BufferGeometry()
      geometry.setAttribute('position', new THREE.BufferAttribute(position, 3))
      geometry.setAttribute('color', new THREE.BufferAttribute(color, 3))
      geometry.setAttribute('size', new THREE.BufferAttribute(size, 1))
      geometry.setAttribute('alpha', new THREE.BufferAttribute(alpha, 1))
      this.stars = new THREE.Points(geometry, createStarMaterial(this.renderer.getPixelRatio()))
      this.stars.frustumCulled = false
      this.stars.renderOrder = -1
      this.scene.add(this.stars)
      this.precompile()
      this.dirty = true
    } catch (error) {
      if (!this.abort.signal.aborted) console.warn('[explorer] Star catalogue failed:', error)
    }
  }

  /**
   * Compiles every material's shaders up front, including bodies that are off screen, so the
   * first sight of a planet during a flight doesn't stall on shader compilation. (With
   * KHR_parallel_shader_compile the driver finishes the work in the background.)
   */
  private precompile() {
    try {
      this.renderer.compile(this.scene, this.camera)
    } catch (error) {
      console.warn('[explorer] Shader precompilation failed; shaders will compile on first use.', error)
    }
  }

  // ---------------------------------------------------------------- camera and flights

  private bodyPosition(id: BodyId): THREE.Vector3 {
    return this.bodies.get(id)!.group.position
  }

  /** Distance at which a body fills a comfortable part of the screen. */
  private arrivalDistance(id: BodyId): number {
    const radius = BODIES[id].radiusKm.equatorial
    const halfV = THREE.MathUtils.degToRad(this.camera.fov / 2)
    const halfH = Math.atan(Math.tan(halfV) * ((this.width - this.viewShift) / this.height))
    const angular = Math.min(halfV, halfH) * 0.62
    return Math.max(radius * 1.2, radius / Math.sin(angular))
  }

  /** Looks at the body from part-way round towards its sunlit side, slightly from the north. */
  private arrivalDirection(id: BodyId): THREE.Vector3 {
    const toSun = this.bodyPosition('sun').clone().sub(this.bodyPosition(id)).normalize()
    return toSun.applyAxisAngle(UP, THREE.MathUtils.degToRad(-55)).add(new THREE.Vector3(0, 0.28, 0)).normalize()
  }

  private placeInitialCamera(initial: SavedView) {
    const target = this.bodyPosition(initial.focus)
    this.controls.target.copy(target)
    this.applyLimits()
    // Resume a saved view only if it is plausible (not inside the body or lost far away).
    const saved = initial.offset && initial.offset.every(Number.isFinite) ? v3(initial.offset) : null
    if (saved && saved.length() >= this.controls.minDistance && saved.length() <= this.arrivalDistance(initial.focus) * 400) {
      this.camera.position.copy(target).add(saved)
      this.camera.lookAt(target)
      this.controls.update()
      return
    }
    const direction = this.arrivalDirection(initial.focus)
    const distance = this.arrivalDistance(initial.focus)
    // A short approach on first arrival, unless the visitor prefers reduced motion.
    const start = this.options.reducedMotion ? distance : distance * 4
    this.camera.position.copy(target).addScaledVector(direction, start)
    this.camera.lookAt(target)
    this.controls.update()
    if (!this.options.reducedMotion) this.startFlight(initial.focus, initial.focus, distance, direction, 2.6)
  }

  private applyLimits() {
    const info = BODIES[this.focus]
    this.controls.minDistance = info.radiusKm.equatorial * 1.012
  }

  private startFlight(from: Destination, to: Destination, w1: number, dir1: THREE.Vector3, fixedDuration?: number) {
    const target = this.controls.target
    const u1 = target.distanceTo(this.bodyPosition(to))
    const offset = this.camera.position.clone().sub(target)
    const w0 = Math.max(1, offset.length())
    const path = zoomPath(u1, w0, w1)
    const duration = this.options.reducedMotion ? 0 : fixedDuration ?? flightDuration(path)
    this.flight = { from, to, path, u1, duration, elapsed: 0, dir0: offset.normalize(), dir1: dir1.clone() }
    this.controls.enabled = false
    if (from !== to) this.options.callbacks.onDepart?.(this.flightState(this.flight))
    if (duration === 0) this.finishFlight()
    this.dirty = true
  }

  private flightState(flight: Flight): FlightState {
    return {
      from: flight.from,
      to: flight.to,
      progress: flight.duration > 0 ? Math.min(1, flight.elapsed / flight.duration) : 1,
      distanceKm: this.bodyPosition(flight.from).distanceTo(this.bodyPosition(flight.to)),
    }
  }

  private updateFlight(dt: number) {
    const flight = this.flight!
    flight.elapsed += dt
    const t = easeInOut(flight.elapsed / flight.duration)
    if (flight.elapsed >= flight.duration) {
      this.finishFlight()
      return
    }
    const { u, w } = flight.path.at(t * flight.path.length)
    const a = this.bodyPosition(flight.from)
    const b = this.bodyPosition(flight.to)
    const focusPoint = a.clone().lerp(b, flight.u1 > 0 ? Math.min(1, u / flight.u1) : 1)
    const turn = new THREE.Quaternion().setFromUnitVectors(flight.dir0, flight.dir1)
    const direction = flight.dir0.clone().applyQuaternion(new THREE.Quaternion().slerp(turn, t))
    this.camera.position.copy(focusPoint).addScaledVector(direction, w)
    this.controls.target.copy(focusPoint)
    this.camera.lookAt(focusPoint)
  }

  private finishFlight() {
    const flight = this.flight
    if (!flight) return
    this.flight = null
    this.focus = flight.to
    const target = this.bodyPosition(flight.to)
    this.camera.position.copy(target).addScaledVector(flight.dir1, flight.path.at(flight.path.length).w)
    this.controls.target.copy(target)
    this.camera.lookAt(target)
    this.applyLimits()
    this.controls.enabled = true
    this.controls.update()
    this.dirty = true
    this.options.callbacks.onArrive?.(flight.to)
  }

  // ---------------------------------------------------------------- per frame

  private updateBodies() {
    const jd = julianDateTT(this.simTime)
    this.positions = heliocentricPositions(jd)
    const m = new THREE.Matrix4()
    for (const [id, body] of this.bodies) {
      body.group.position.set(...toWorld(this.positions[id]))
      if (id === 'sun') continue
      const info = BODIES[id]
      const [x, y, z] = bodyBasis(id, jd).map(v3)
      m.makeBasis(x, y, z).scale(new THREE.Vector3(info.radiusKm.equatorial, info.radiusKm.polar, info.radiusKm.equatorial))
      body.mesh.matrix.copy(m)
      body.mesh.matrixWorldNeedsUpdate = true
    }
    this.moonOrbitGroup.position.copy(this.bodyPosition('earth'))
    if (Math.abs(jd - this.moonOrbitJd) > 1) this.updateMoonOrbit(jd)
    this.moonPositions = galileanMoons(jd)
    const jupiter = this.bodyPosition('jupiter')
    this.satelliteOrbits.position.copy(jupiter)
    for (const [id, { mesh }] of this.satellites) {
      const [x, y, z] = toWorld(this.moonPositions[id])
      mesh.position.set(jupiter.x + x, jupiter.y + y, jupiter.z + z)
    }
  }

  private followFocus() {
    const target = this.bodyPosition(this.focus)
    const delta = target.clone().sub(this.controls.target)
    if (delta.lengthSq() > 0) {
      this.camera.position.add(delta)
      this.controls.target.copy(target)
    }
  }

  private updateShading() {
    const view = this.camera.matrixWorldInverse
    const sun = this.bodyPosition('sun')
    const sunDirection = (id: BodyId) => sun.clone().sub(this.bodyPosition(id)).normalize().transformDirection(view)
    this.earthMaterial.uniforms.sunDirection.value.copy(sunDirection('earth'))
    for (const id of ['earth', 'mars', 'jupiter'] as const) {
      const atmosphere = this.bodies.get(id)?.atmosphere
      if (atmosphere) (atmosphere.material as THREE.ShaderMaterial).uniforms.sunDirection.value.copy(sunDirection(id))
    }
    const sunDistance = this.camera.position.distanceTo(sun)
    this.sunGlow.scale.setScalar(Math.max(BODIES.sun.radiusKm.mean * 12, sunDistance * 0.055))
  }

  private updateOrbits() {
    const focusDistance = this.camera.position.distanceTo(this.controls.target)
    const planetFade = THREE.MathUtils.smoothstep(focusDistance, 1.5e6, 3e7)
    for (const { line, body } of this.orbits) {
      const material = line.material as THREE.LineBasicMaterial
      material.opacity = planetFade * (body === this.focus ? 0.65 : 0.35)
      line.visible = material.opacity > 0.01
    }
    const jupiterDistance = this.camera.position.distanceTo(this.bodyPosition('jupiter'))
    const satelliteFade =
      THREE.MathUtils.smoothstep(jupiterDistance, 6e5, 2.5e6) * (1 - THREE.MathUtils.smoothstep(jupiterDistance, 3e7, 1.5e8))
    for (const line of this.satelliteOrbits.children as THREE.Line[]) {
      const material = line.material as THREE.LineBasicMaterial
      material.opacity = satelliteFade * 0.35
    }
    this.satelliteOrbits.visible = satelliteFade > 0.01
    if (this.moonOrbit) {
      const earthDistance = this.camera.position.distanceTo(this.bodyPosition('earth'))
      const fade = THREE.MathUtils.smoothstep(earthDistance, 2.5e4, 1.2e5) * (1 - THREE.MathUtils.smoothstep(earthDistance, 3e7, 2e8))
      const material = this.moonOrbit.material as THREE.LineBasicMaterial
      material.opacity = fade * (this.focus === 'moon' ? 0.6 : 0.35)
      this.moonOrbit.visible = material.opacity > 0.01
    }
  }

  /** Panels and controls over the view, in container coordinates; re-measured twice a second. */
  private measureObstacles(now: number) {
    const root = this.options.obstacleRoot
    if (!root || now - this.obstaclesMeasured < 250) return
    this.obstaclesMeasured = now
    const origin = this.options.container.getBoundingClientRect()
    this.obstacles = [...root.querySelectorAll('[data-ux-obstacle]')].map((element) => {
      const r = element.getBoundingClientRect()
      return { left: r.left - origin.left - 8, top: r.top - origin.top - 8, right: r.right - origin.left + 8, bottom: r.bottom - origin.top + 8 }
    })
  }

  private updateLabels() {
    const order: BodyId[] = [this.focus, ...(['sun', 'earth', 'jupiter', 'mars', 'moon'] as BodyId[]).filter((id) => id !== this.focus)]
    const entries: { label: HTMLElement; position: THREE.Vector3; radius: number; focus: boolean; enabled: boolean }[] = order.map((id) => ({
      label: this.bodies.get(id)!.label,
      position: this.bodies.get(id)!.group.position,
      radius: BODIES[id].radiusKm.mean,
      focus: id === this.focus,
      enabled: true,
    }))
    const nearJupiter = this.camera.position.distanceTo(this.bodyPosition('jupiter')) < ExplorerEngine.SATELLITE_LABEL_RANGE_KM
    for (const [id, { mesh, label }] of this.satellites) {
      entries.push({ label, position: mesh.position, radius: GALILEAN[id].radiusKm, focus: false, enabled: nearJupiter })
    }

    const camera = this.camera
    const tanHalf = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
    const forward = camera.getWorldDirection(new THREE.Vector3())
    const shown: { x: number; y: number }[] = []
    for (const { label, position, radius, focus, enabled } of entries) {
      const toBody = position.clone().sub(camera.position)
      const distance = toBody.length()
      const screenRadius = (radius / Math.max(distance, radius * 1.0001) / tanHalf) * (this.height / 2)
      const ndc = position.clone().project(camera)
      let visible = enabled && toBody.dot(forward) > 0 && Math.abs(ndc.x) < 1.1 && Math.abs(ndc.y) < 1.1
      // Hidden behind a nearer body?
      if (visible) {
        const dir = toBody.clone().divideScalar(distance)
        for (const [otherId, other] of this.bodies) {
          if (other.group.position === position) continue
          const rel = other.group.position.clone().sub(camera.position)
          const t = rel.dot(dir)
          if (t > 0 && t < distance && rel.lengthSq() - t * t < BODIES[otherId].radiusKm.mean ** 2) {
            visible = false
            break
          }
        }
      }
      // Anything large on screen needs no label.
      if (screenRadius > 28) visible = false
      const x = ((ndc.x + 1) / 2) * this.width
      const y = ((1 - ndc.y) / 2) * this.height
      if (visible && shown.some((p) => Math.abs(p.x - x) < 70 && Math.abs(p.y - y) < 18)) visible = false
      const offset = Math.min(screenRadius, 60)
      const labelY = y - offset - 8
      if (visible && this.obstacles.some((o) => x > o.left && x < o.right && labelY > o.top && labelY < o.bottom)) visible = false
      if (visible) {
        shown.push({ x, y })
        label.style.transform = `translate3d(${x.toFixed(1)}px, ${(y - offset).toFixed(1)}px, 0)`
        label.dataset.marker = screenRadius < 5 ? 'dot' : 'name'
        label.dataset.focus = String(focus)
      }
      if (label.hidden === visible) {
        label.hidden = !visible
        if (label instanceof HTMLButtonElement) label.tabIndex = visible ? 0 : -1
      }
    }
  }

  private loop = (now: number) => {
    if (this.disposed) return
    this.frame = requestAnimationFrame(this.loop)
    const dt = Math.min(0.1, Math.max(0, (now - this.lastFrame) / 1000))
    this.lastFrame = now
    if (this.live) this.simTime = Date.now()
    else this.simTime += dt * 1000 * this.rate

    this.updateBodies()
    if (this.flight) this.updateFlight(dt)
    else this.followFocus()
    const moved = !this.flight && this.controls.update(dt)

    // Full frame rate while something moves; otherwise a few frames a second keep the clock,
    // labels and slow rotation current without keeping the GPU busy.
    const busy = moved || this.interacting || this.flight !== null || this.rate > 60 || this.dirty
    if (!this.onScreen && !this.flight) return
    if (!busy && now - this.lastRender < 120) return
    if (busy && now - this.lastRender < 100) this.adaptQuality(now - this.lastRender)
    this.lastRender = now
    this.dirty = false
    this.camera.updateMatrixWorld()
    this.updateShading()
    this.updateOrbits()
    this.measureObstacles(now)
    this.updateLabels()
    this.renderer.render(this.scene, this.camera)
  }

  private resize() {
    const container = this.options.container
    this.width = Math.max(1, container.clientWidth)
    this.height = Math.max(1, container.clientHeight)
    this.renderer.setSize(this.width, this.height, false)
    this.camera.aspect = this.width / this.height
    const shift = Math.min(this.viewShift, this.width / 3)
    if (shift > 0) this.camera.setViewOffset(this.width + 2 * shift, this.height, 2 * shift, 0, this.width, this.height)
    else this.camera.clearViewOffset()
    this.camera.updateProjectionMatrix()
    if (this.stars) (this.stars.material as THREE.ShaderMaterial).uniforms.pixelRatio.value = this.renderer.getPixelRatio()
    this.dirty = true
  }

  // ---------------------------------------------------------------- input

  private onPointerDown = (event: PointerEvent) => {
    this.pointerDown = { x: event.clientX, y: event.clientY, t: performance.now() }
  }

  private onPointerUp = (event: PointerEvent) => {
    const down = this.pointerDown
    this.pointerDown = null
    if (!down || this.flight) return
    if (Math.hypot(event.clientX - down.x, event.clientY - down.y) > 6 || performance.now() - down.t > 500) return
    const hit = this.pick(event.clientX, event.clientY)
    if (hit && hit !== this.focus) this.travelTo(hit)
  }

  /** The destination under a screen point: the body itself, or within a few pixels of a small one. */
  private pick(clientX: number, clientY: number): Destination | null {
    const rect = this.renderer.domElement.getBoundingClientRect()
    const x = clientX - rect.left
    const y = clientY - rect.top
    const tanHalf = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2))
    let best: { id: Destination; distance: number } | null = null
    for (const id of DESTINATIONS) {
      const position = this.bodyPosition(id)
      const distance = position.distanceTo(this.camera.position)
      const ndc = position.clone().project(this.camera)
      if (ndc.z > 1) continue
      const sx = ((ndc.x + 1) / 2) * this.width
      const sy = ((1 - ndc.y) / 2) * this.height
      const screenRadius = (BODIES[id].radiusKm.mean / distance / tanHalf) * (this.height / 2)
      if (Math.hypot(sx - x, sy - y) <= Math.max(14, screenRadius) && (!best || distance < best.distance)) {
        best = { id, distance }
      }
    }
    return best?.id ?? null
  }

  /**
   * Adjusts the render resolution from measured frame intervals while the view is animating:
   * below about 40 fps it steps the pixel ratio down; after sustained smooth frames it steps
   * back up towards the device's native resolution.
   */
  private adaptQuality(intervalMs: number) {
    const stats = this.frameStats
    stats.total += intervalMs
    stats.count++
    if (stats.count < 60) return
    const average = stats.total / stats.count
    stats.fps = Math.round(1000 / average)
    stats.total = 0
    stats.count = 0
    const ratio = this.renderer.getPixelRatio()
    if (average > 25 && ratio > 1) {
      this.renderer.setPixelRatio(Math.max(1, ratio - 0.25))
      stats.calmWindows = 0
      this.resize()
    } else if (average < 18 && ratio < this.maxPixelRatio) {
      if (++stats.calmWindows >= 3) {
        this.renderer.setPixelRatio(Math.min(this.maxPixelRatio, ratio + 0.25))
        stats.calmWindows = 0
        this.resize()
      }
    } else {
      stats.calmWindows = 0
    }
  }

  private onContextLost = (event: Event) => {
    // Prevent the default so the browser may restore the context; three.js re-uploads
    // geometry and textures from their CPU copies when it does.
    event.preventDefault()
    cancelAnimationFrame(this.frame)
    this.options.callbacks.onContextLost?.()
  }

  private onContextRestored = () => {
    if (this.disposed) return
    this.dirty = true
    this.lastFrame = performance.now()
    this.frame = requestAnimationFrame(this.loop)
    this.options.callbacks.onContextRestored?.()
  }
}
