import * as THREE from 'three'

/**
 * Shaders for the explorer. They work in view space (camera-relative), which stays precise
 * at Solar System distances, and include three.js's logarithmic depth chunks because the
 * scene spans from metres to billions of kilometres.
 */

export const VERTEX = /* glsl */ `
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
    #include <logdepthbuf_vertex>
  }
`

/** Earth: sunlit Blue Marble, Black Marble city lights on the night side, ocean glint, blue limb. */
export function createEarthMaterial(day: THREE.Texture, night: THREE.Texture | null): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      dayMap: { value: day },
      nightMap: { value: night },
      hasNight: { value: night ? 1 : 0 },
      sunDirection: { value: new THREE.Vector3(1, 0, 0) }, // view space, towards the Sun
    },
    vertexShader: VERTEX,
    fragmentShader: /* glsl */ `
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform sampler2D dayMap;
      uniform sampler2D nightMap;
      uniform float hasNight;
      uniform vec3 sunDirection;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewPosition;
      void main() {
        #include <logdepthbuf_fragment>
        vec3 n = normalize(vNormal);
        vec3 v = normalize(-vViewPosition);
        float ndl = dot(n, sunDirection);
        vec3 day = texture2D(dayMap, vUv).rgb;

        // Water reads as dark and blue-dominant in Blue Marble; use that as a glint mask.
        float water = smoothstep(0.01, 0.05, day.b - max(day.r, day.g)) * (1.0 - smoothstep(0.12, 0.3, max(day.r, day.g)));
        vec3 h = normalize(sunDirection + v);
        float glint = pow(max(dot(n, h), 0.0), 80.0) * water * 0.55;

        float light = max(ndl, 0.0);
        vec3 lit = day * light * 1.1 + vec3(1.0, 0.94, 0.82) * glint * step(0.0, ndl);

        // Black Marble's land has a blue-grey base; keep only the brighter, warmer city lights.
        vec3 night = texture2D(nightMap, vUv).rgb;
        vec3 cities = max(night - vec3(0.13, 0.12, 0.18), 0.0) * vec3(1.6, 1.35, 1.0) * hasNight;
        float nightSide = 1.0 - smoothstep(-0.12, 0.05, ndl);

        // Thin blue haze towards the limb on the day side.
        float fresnel = pow(1.0 - max(dot(n, v), 0.0), 3.0);
        vec3 haze = vec3(0.32, 0.55, 1.0) * fresnel * smoothstep(-0.15, 0.4, ndl) * 0.55;

        gl_FragColor = vec4(lit + cities * nightSide + haze, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  })
}

/**
 * A glowing shell just outside a body's surface, brightest at the limb and on the day side.
 * `innerRatio` is surface radius / shell radius.
 */
export function createAtmosphereMaterial(color: string, strength: number, innerRatio: number): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      glowColor: { value: new THREE.Color(color) },
      strength: { value: strength },
      // |cos| of the view angle at the shell's back face where the line of sight grazes the surface.
      limb: { value: Math.sqrt(1 - innerRatio * innerRatio) },
      sunDirection: { value: new THREE.Vector3(1, 0, 0) },
    },
    vertexShader: VERTEX,
    fragmentShader: /* glsl */ `
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform vec3 glowColor;
      uniform float strength;
      uniform float limb;
      uniform vec3 sunDirection;
      varying vec3 vNormal;
      varying vec3 vViewPosition;
      void main() {
        #include <logdepthbuf_fragment>
        vec3 n = normalize(vNormal);
        vec3 v = normalize(-vViewPosition);
        float t = clamp(abs(dot(n, v)) / limb, 0.0, 1.0);
        float glow = pow(t, 2.2) * smoothstep(-0.2, 0.5, dot(n, sunDirection));
        gl_FragColor = vec4(glowColor * glow * strength, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthWrite: false,
  })
}

/** Approximate star colour from the B−V index (Ballesteros 2012 temperature, then a blackbody fit). */
export function starColor(bv: number): THREE.Color {
  const t = 4600 * (1 / (0.92 * bv + 1.7) + 1 / (0.92 * bv + 0.62))
  const k = t / 100
  let r: number, g: number, b: number
  if (k <= 66) {
    r = 255
    g = 99.47 * Math.log(k) - 161.12
    b = k <= 19 ? 0 : 138.52 * Math.log(k - 10) - 305.04
  } else {
    r = 329.7 * Math.pow(k - 60, -0.1332)
    g = 288.12 * Math.pow(k - 60, -0.0755)
    b = 255
  }
  const clamp = (x: number) => Math.min(255, Math.max(0, x)) / 255
  // Soften towards white: the eye sees star colours as pale.
  return new THREE.Color(clamp(r), clamp(g), clamp(b)).lerp(new THREE.Color(1, 1, 1), 0.35)
}

/** Stars as points on the sky at infinity: only the camera's rotation matters. */
export function createStarMaterial(pixelRatio: number): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: { pixelRatio: { value: pixelRatio }, brightness: { value: 1 } },
    vertexShader: /* glsl */ `
      attribute float size;
      attribute float alpha;
      attribute vec3 color;
      uniform float pixelRatio;
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vColor = color;
        vAlpha = alpha;
        vec4 clip = projectionMatrix * vec4(mat3(viewMatrix) * position, 0.0);
        gl_Position = vec4(clip.xy, clip.w * 0.99999, clip.w); // just inside the far plane
        gl_PointSize = size * pixelRatio;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float brightness;
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vec2 p = gl_PointCoord - 0.5;
        float a = exp(-dot(p, p) * 18.0) * vAlpha * brightness;
        if (a < 0.003) discard;
        gl_FragColor = vec4(vColor * a, 1.0);
        #include <colorspace_fragment>
      }
    `,
    blending: THREE.AdditiveBlending,
    depthTest: false,
    depthWrite: false,
    // Drawn in the opaque pass (first, via renderOrder) so every body covers the stars;
    // additive blending still applies.
    transparent: false,
  })
}

/** A soft radial glow for the Sun. */
export function createGlowTexture(): THREE.Texture {
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')!
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  g.addColorStop(0, 'rgba(255,250,235,1)')
  g.addColorStop(0.08, 'rgba(255,236,190,0.9)')
  g.addColorStop(0.22, 'rgba(255,200,120,0.35)')
  g.addColorStop(0.5, 'rgba(255,170,80,0.08)')
  g.addColorStop(1, 'rgba(255,150,60,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}
