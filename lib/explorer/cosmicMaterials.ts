import * as THREE from 'three'

/**
 * Shaders for the scene beyond the Solar System. Distances are in light-years and span from
 * a few AU to tens of billions of light-years, so everything uses the logarithmic depth buffer
 * and works in view space.
 */

const GAUSSIAN_FRAGMENT = /* glsl */ `
  #include <common>
  #include <logdepthbuf_pars_fragment>
  varying vec3 vColor;
  varying float vAlpha;
  uniform float sharpness;
  void main() {
    #include <logdepthbuf_fragment>
    vec2 p = gl_PointCoord - 0.5;
    // Gaussian, cut off smoothly before the edge of the point so no square corners show.
    float a = exp(-dot(p, p) * sharpness) * (1.0 - smoothstep(0.4, 0.5, length(p))) * vAlpha;
    if (a < 0.002) discard;
    gl_FragColor = vec4(vColor * a, 1.0);
    #include <colorspace_fragment>
  }
`

/**
 * Stars at their real positions, drawn as they would appear from the camera: apparent
 * magnitude from absolute magnitude and distance, then the same size and brightness mapping as
 * the Solar System scene's sky, so the two match where the views hand over. `magLimit` sets how
 * faint a star can be and still be drawn (6.5 is roughly the naked-eye limit).
 */
export function createStarFieldMaterial(pixelRatio: number): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      pixelRatio: { value: pixelRatio },
      magLimit: { value: 6.5 },
      opacity: { value: 1 },
      sharpness: { value: 18 },
      highlight: { value: -1 },
    },
    vertexShader: /* glsl */ `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      attribute float absMag;
      attribute vec3 color;
      attribute float starIndex;
      uniform float pixelRatio;
      uniform float magLimit;
      uniform float opacity;
      uniform float highlight;
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        float d = max(length(mv.xyz), 1e-6);
        // Apparent magnitude: m = M + 5 log10(d / 10 pc).
        float m = absMag + 5.0 * log(d / 32.61563777) / log(10.0);
        float b = pow(10.0, -0.4 * (m + 1.46)); // relative to Sirius seen from Earth
        float size = min(1.5 + 6.0 * pow(b, 0.28), 56.0);
        float alpha = min(1.0, 0.22 + 1.1 * pow(b, 0.3));
        alpha *= (1.0 - smoothstep(magLimit - 1.0, magLimit + 0.5, m)) * opacity;
        if (abs(starIndex - highlight) < 0.5) { size = max(size, 9.0); alpha = max(alpha, 0.95 * opacity); }
        vColor = color;
        vAlpha = alpha;
        gl_PointSize = size * pixelRatio;
        gl_Position = projectionMatrix * mv;
        if (alpha <= 0.002) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); // cull
        #include <logdepthbuf_vertex>
      }
    `,
    fragmentShader: GAUSSIAN_FRAGMENT,
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  })
}

/** Bright stars whose distances are not well measured: kept on the sky, as in the Solar System scene. */
export function createDistantSkyMaterial(pixelRatio: number): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: { pixelRatio: { value: pixelRatio }, opacity: { value: 1 }, sharpness: { value: 18 } },
    vertexShader: /* glsl */ `
      attribute float size;
      attribute float alpha;
      attribute vec3 color;
      uniform float pixelRatio;
      uniform float opacity;
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vColor = color;
        vAlpha = alpha * opacity;
        vec4 clip = projectionMatrix * vec4(mat3(viewMatrix) * position, 0.0);
        gl_Position = vec4(clip.xy, clip.w * 0.99999, clip.w);
        gl_PointSize = size * pixelRatio;
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vColor;
      varying float vAlpha;
      uniform float sharpness;
      void main() {
        vec2 p = gl_PointCoord - 0.5;
        float a = exp(-dot(p, p) * sharpness) * vAlpha;
        if (a < 0.003) discard;
        gl_FragColor = vec4(vColor * a, 1.0);
        #include <colorspace_fragment>
      }
    `,
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  })
}

export interface CloudOptions {
  blending?: THREE.Blending
  /**
   * Hand-over between a galaxy's particles and a single glow standing in for it: 'particles'
   * fade out, and 'glow' fades in, as the galaxy (`galaxy` uniform: centre and radius) shrinks
   * below a few tens of pixels. Thousands of faint particles would otherwise fall below what
   * an 8-bit framebuffer can add up.
   */
  sizeFade?: 'particles' | 'glow'
  /** Fade particles closer than this range to the camera (light-years), to avoid giant blobs. */
  nearFade?: [number, number]
  /** Below one pixel, dim the particle instead of shrinking it, keeping the total light the same. */
  fluxConserving?: boolean
  /** Lowest brightness a particle keeps, however small it gets (for objects that must stay visible). */
  minAlpha?: number
  maxSize?: number
  sharpness?: number
}

/**
 * Particles with a physical size (light-years): the Milky Way model, other galaxies and the
 * galaxy survey. `pixelScale` is (viewport height / 2) / tan(fov / 2) × pixel ratio.
 */
export function createCloudMaterial(options: CloudOptions = {}): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      pixelScale: { value: 1000 },
      pixelRatio: { value: 1 },
      opacity: { value: 1 },
      nearFade: { value: new THREE.Vector2(...(options.nearFade ?? [0, 0])) },
      fluxConserving: { value: options.fluxConserving === false ? 0 : 1 },
      minAlpha: { value: options.minAlpha ?? 0 },
      maxSize: { value: options.maxSize ?? 28 },
      sharpness: { value: options.sharpness ?? 10 },
      sizeFade: { value: options.sizeFade === 'particles' ? 1 : options.sizeFade === 'glow' ? -1 : 0 },
      galaxy: { value: new THREE.Vector4(0, 0, 0, 1) }, // centre (world, ly), radius (ly)
    },
    vertexShader: /* glsl */ `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      attribute vec3 color;
      attribute float size;
      uniform float pixelScale;
      uniform float pixelRatio;
      uniform float opacity;
      uniform vec2 nearFade;
      uniform float fluxConserving;
      uniform float minAlpha;
      uniform float maxSize;
      uniform float sizeFade;
      uniform vec4 galaxy;
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        float d = max(length(mv.xyz), 1e-9);
        float px = size * pixelScale / d;
        float a = opacity;
        if (nearFade.y > 0.0) a *= smoothstep(nearFade.x, nearFade.y, d);
        if (sizeFade != 0.0) {
          // How large the whole galaxy appears, in pixels.
          float gd = max(length((modelViewMatrix * vec4(galaxy.xyz, 1.0)).xyz), 1e-9);
          float galaxyPx = galaxy.w * pixelScale / gd;
          float particles = smoothstep(14.0, 40.0, galaxyPx);
          a *= sizeFade > 0.0 ? particles : 1.0 - particles;
        }
        float floorPx = 1.6 * pixelRatio;
        if (px < floorPx) {
          if (fluxConserving > 0.5) a *= max((px * px) / (floorPx * floorPx), minAlpha);
          px = floorPx;
        }
        vColor = color;
        vAlpha = a;
        gl_PointSize = min(px, maxSize * pixelRatio);
        gl_Position = projectionMatrix * mv;
        if (a <= 1e-6) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        #include <logdepthbuf_vertex>
      }
    `,
    fragmentShader: GAUSSIAN_FRAGMENT,
    blending: options.blending ?? THREE.AdditiveBlending,
    // Subtractive blending (dust) works on premultiplied colours, which this shader writes.
    premultipliedAlpha: options.blending === THREE.SubtractiveBlending,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  })
}

/**
 * The inside of a sphere painted with a sky map (Galactic coordinates): only the far half is
 * drawn, so the centre stays visible from outside.
 */
export function createSkySphereMaterial(map: THREE.Texture): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: { map: { value: map }, opacity: { value: 0 } },
    vertexShader: /* glsl */ `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vView = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
        #include <logdepthbuf_vertex>
      }
    `,
    fragmentShader: /* glsl */ `
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform sampler2D map;
      uniform float opacity;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        #include <logdepthbuf_fragment>
        vec3 c = texture2D(map, vUv).rgb;
        // Darken towards the rim so the sphere reads as a bowl seen from outside.
        float facing = abs(dot(normalize(vNormal), normalize(vView)));
        gl_FragColor = vec4(c * (0.35 + 0.65 * facing) * opacity, 1.0);
        #include <colorspace_fragment>
      }
    `,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  })
}
