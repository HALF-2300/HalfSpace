import * as THREE from 'three'
import { VERTEX } from './materials'

/**
 * Shaders for the Sun and the ringed planet. Like the other explorer shaders they work in view
 * space (precise at Solar System distances) with three.js's logarithmic depth.
 */

/**
 * The Sun's photosphere: brightest at the centre of the disc and darker towards the limb
 * (limb darkening, I(μ) = 1 − u(1 − μ) with u ≈ 0.6 in visible light). No surface detail is
 * drawn: sunspots and granulation change by the hour, so the info panel shows a current
 * observation instead.
 */
export function createSunMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: VERTEX,
    fragmentShader: /* glsl */ `
      #include <common>
      #include <logdepthbuf_pars_fragment>
      varying vec3 vNormal;
      varying vec3 vViewPosition;
      void main() {
        #include <logdepthbuf_fragment>
        float mu = max(dot(normalize(vNormal), normalize(-vViewPosition)), 0.0);
        float limb = 1.0 - 0.6 * (1.0 - mu);
        // Redder towards the limb, where the light comes from higher, cooler layers.
        vec3 colour = mix(vec3(1.0, 0.62, 0.32), vec3(1.0, 0.97, 0.9), pow(mu, 0.45));
        gl_FragColor = vec4(colour * limb * 1.08, 1.0);
        #include <colorspace_fragment>
      }
    `,
  })
}

/**
 * Saturn's rings from the radii and optical depths in NASA's Saturnian Rings Fact Sheet
 * (D and C rings, B ring, Cassini Division, A ring with the Encke gap, F ring), as a radial
 * opacity and colour profile. Fine ringlet structure is not shown.
 */
export const SATURN_RINGS = { innerKm: 66_900, outerKm: 140_300 }

export function createRingTexture(): THREE.DataTexture {
  const width = 2048
  const data = new Uint8Array(width * 4)
  const { innerKm, outerKm } = SATURN_RINGS
  // [inner edge km, outer edge km, opacity, brightness]; later zones override earlier ones.
  const zones: [number, number, number, number][] = [
    [66_900, 74_510, 0.03, 0.5], // D ring
    [74_658, 91_975, 0.18, 0.55], // C ring
    [87_400, 87_700, 0, 0], // Maxwell gap
    [91_975, 99_000, 0.72, 0.85], // inner B ring
    [99_000, 117_507, 0.93, 1], // B ring
    [117_507, 122_340, 0.07, 0.5], // Cassini Division
    [122_340, 133_250, 0.62, 0.9], // A ring
    [133_250, 133_570, 0, 0], // Encke gap
    [133_570, 136_780, 0.55, 0.88], // outer A ring
    [139_700, 139_950, 0.35, 0.9], // F ring
  ]
  // Gentle deterministic ripples stand in for the many unresolved ringlets.
  let seed = 7
  const noise = () => (seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5
  let ripple = 0
  for (let i = 0; i < width; i++) {
    const r = innerKm + ((i + 0.5) / width) * (outerKm - innerKm)
    let opacity = 0
    let brightness = 0
    for (const [a, b, o, l] of zones) {
      if (r >= a && r < b) {
        opacity = o
        brightness = l
      }
    }
    ripple = ripple * 0.85 + noise() * 0.15
    const o = Math.max(0, Math.min(1, opacity * (1 + ripple * 0.8)))
    const dark = r < 91_975 || (r > 117_507 && r < 122_340)
    const tint = dark ? [0.72, 0.66, 0.6] : [0.93, 0.84, 0.7]
    data[i * 4] = Math.round(255 * tint[0] * brightness)
    data[i * 4 + 1] = Math.round(255 * tint[1] * brightness)
    data[i * 4 + 2] = Math.round(255 * tint[2] * brightness)
    data[i * 4 + 3] = Math.round(255 * o)
  }
  const texture = new THREE.DataTexture(data, width, 1, THREE.RGBAFormat)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.magFilter = THREE.LinearFilter
  texture.minFilter = THREE.LinearFilter
  texture.needsUpdate = true
  return texture
}

/**
 * Rings lit by the Sun: bright on the sunlit face; seen from the unlit face, light only filters
 * through the thinner parts. Saturn's shadow falls across them.
 */
export function createRingMaterial(ringMap: THREE.Texture): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      ringMap: { value: ringMap },
      sunDirection: { value: new THREE.Vector3(1, 0, 0) }, // view space
      ringNormal: { value: new THREE.Vector3(0, 1, 0) }, // view space
      planetCentre: { value: new THREE.Vector3() }, // view space, km
      planetRadius: { value: 58_232 },
      innerKm: { value: SATURN_RINGS.innerKm },
      outerKm: { value: SATURN_RINGS.outerKm },
    },
    vertexShader: /* glsl */ `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 vViewPosition;
      varying float vRadius;
      void main() {
        vRadius = length(position.xz);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewPosition = mv.xyz;
        gl_Position = projectionMatrix * mv;
        #include <logdepthbuf_vertex>
      }
    `,
    fragmentShader: /* glsl */ `
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform sampler2D ringMap;
      uniform vec3 sunDirection;
      uniform vec3 ringNormal;
      uniform vec3 planetCentre;
      uniform float planetRadius;
      uniform float innerKm;
      uniform float outerKm;
      varying vec3 vViewPosition;
      varying float vRadius;
      void main() {
        #include <logdepthbuf_fragment>
        float u = (vRadius - innerKm) / (outerKm - innerKm);
        if (u < 0.0 || u > 1.0) discard;
        vec4 ring = texture2D(ringMap, vec2(u, 0.5));
        if (ring.a < 0.004) discard;
        vec3 v = normalize(-vViewPosition);
        float sunSide = dot(ringNormal, sunDirection);
        float viewSide = dot(ringNormal, v);
        // Lit face: brighter the higher the Sun stands above the ring plane.
        float light = 0.25 + 0.75 * pow(abs(sunSide), 0.35);
        if (sunSide * viewSide < 0.0) light *= (1.0 - ring.a) * 1.6 + 0.04; // unlit face
        // Saturn's shadow: does the ray towards the Sun pass through the planet?
        vec3 toCentre = planetCentre - vViewPosition;
        float along = dot(toCentre, sunDirection);
        float miss = dot(toCentre, toCentre) - along * along;
        float r2 = planetRadius * planetRadius;
        float shadow = along > 0.0 ? smoothstep(r2 * 0.96, r2 * 1.04, miss) : 1.0;
        gl_FragColor = vec4(ring.rgb * light * (0.06 + 0.94 * shadow), ring.a);
        #include <colorspace_fragment>
      }
    `,
    side: THREE.DoubleSide,
    transparent: true,
    depthWrite: false,
  })
}

/**
 * A planet lit by the Sun (Lambertian, as the other bodies effectively are), with a ring
 * system's shadow across it when given the ring profile.
 */
export function createPlanetMaterial(map: THREE.Texture, ring?: THREE.Texture): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      map: { value: map },
      ringMap: { value: ring ?? null },
      hasRing: { value: ring ? 1 : 0 },
      sunDirection: { value: new THREE.Vector3(1, 0, 0) },
      ringNormal: { value: new THREE.Vector3(0, 1, 0) },
      planetCentre: { value: new THREE.Vector3() },
      innerKm: { value: SATURN_RINGS.innerKm },
      outerKm: { value: SATURN_RINGS.outerKm },
    },
    vertexShader: VERTEX,
    fragmentShader: /* glsl */ `
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform sampler2D map;
      uniform sampler2D ringMap;
      uniform float hasRing;
      uniform vec3 sunDirection;
      uniform vec3 ringNormal;
      uniform vec3 planetCentre;
      uniform float innerKm;
      uniform float outerKm;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewPosition;
      void main() {
        #include <logdepthbuf_fragment>
        vec3 n = normalize(vNormal);
        vec3 albedo = texture2D(map, vUv).rgb;
        float ndl = max(dot(n, sunDirection), 0.0);
        float shade = 1.0;
        if (hasRing > 0.5 && ndl > 0.0) {
          // Where does the ray towards the Sun cross the ring plane?
          float denom = dot(sunDirection, ringNormal);
          if (abs(denom) > 1e-4) {
            float t = dot(planetCentre - vViewPosition, ringNormal) / denom;
            if (t > 0.0) {
              float r = length(vViewPosition + sunDirection * t - planetCentre);
              float u = (r - innerKm) / (outerKm - innerKm);
              if (u > 0.0 && u < 1.0) shade = 1.0 - 0.9 * texture2D(ringMap, vec2(u, 0.5)).a;
            }
          }
        }
        gl_FragColor = vec4(albedo * (ndl * shade + 0.03), 1.0);
        #include <colorspace_fragment>
      }
    `,
  })
}
