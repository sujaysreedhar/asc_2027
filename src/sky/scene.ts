/**
 * The hero background: Earth from orbit at night, over the camp's city.
 *
 * Lazy-loaded after first paint (this chunk carries three/webgpu). The camera is in orbit over the
 * Indian Ocean, south-west of the venue, looking north-north-east across India. The dark ocean fills
 * the foreground, where the headline sits. The lights of Indian cities run towards the curved limb,
 * dawn breaks on the atmosphere to the east, and plain stars sit above. Each batch is a "mission": a
 * launch arc climbs from the venue and hands over to a satellite on its orbit. Scrolling climbs away
 * from Earth (state.altitudeKm).
 *
 * Shaders are TSL (WGSL on WebGPU, GLSL on the automatic WebGL 2 fallback). No post-processing: the
 * glows are done in the materials, which is cheaper than a bloom pass on mobile.
 *
 * Stylised, not a map. There are no coastlines, the city lights are clusters at real city coordinates,
 * and the Sun is placed for the look (dawn on the eastern limb), not for a date.
 */
import * as THREE from 'three/webgpu'
import {
  Fn, uniform, attribute, instancedBufferAttribute, uv, vec3, vec4, float, mix, smoothstep, length, exp, pow, normalize,
  time, hash, max, min, dot, saturate, fract, step, positionWorld, cameraPosition, instanceIndex, screenCoordinate,
} from 'three/tsl'
import { DEG, equatorialVector } from './astro.ts'

export type SkyTier = 'high' | 'mobile'
/** One per batch: the launch heading from the venue (degrees from north) and the orbit it reaches. */
export type Mission = { heading: number; orbitKm: number; label: string }
export type SkyOptions = {
  container: HTMLElement
  labels: HTMLElement
  /** The venue: the launch site, and the point the view is built around. */
  latitude: number
  longitude: number
  siteLabel: string
  missions: Mission[]
  /** The viewpoint's starting height above Earth, km. */
  altitudeKm: number
  tier: SkyTier
  /** Real asset progress for the preloader: every sky asset goes through one THREE.LoadingManager. */
  onProgress?: (loaded: number, total: number) => void
  forceWebGL?: boolean
  /** Screen rectangle (viewport px) labels must not overlap, e.g. the hero headline block. */
  labelExclusion?: () => { left: number; top: number; right: number; bottom: number } | null
}

const KM = 1 / 100 // scene units per km
const RE = 6371 * KM // Earth radius
const ATM = 140 * KM // drawn thickness of the atmosphere's glow
const STAR_R = 1500 // star sphere radius; it travels with the camera
const VIEW_HEADING = 10 // degrees from north: the camera looks north across India
const BACK_DEG = 15 // the camera's ground point is this far (great-circle degrees) behind the venue, over the ocean
const THETA_INS = 20 * DEG // downrange angle from lift-off to orbit insertion
const SAT_RATE = 1 / 60 // orbits per second for the satellite (a real one takes ~95 minutes)

const floatUniform = (v: number) => uniform(v)

/** Major cities of India and its neighbours: [latitude, longitude, relative size]. Lights only, no names shown. */
const CITIES: ReadonlyArray<readonly [number, number, number]> = [
  [28.61, 77.21, 1], [19.08, 72.88, 1], [22.57, 88.36, 0.85], [12.97, 77.59, 0.9], [13.08, 80.27, 0.8], [17.39, 78.49, 0.8],
  [23.02, 72.57, 0.6], [18.52, 73.86, 0.6], [21.17, 72.83, 0.45], [26.91, 75.79, 0.45], [26.85, 80.95, 0.45], [26.45, 80.33, 0.35],
  [21.15, 79.09, 0.35], [22.72, 75.86, 0.35], [23.26, 77.41, 0.3], [25.59, 85.14, 0.35], [17.69, 83.22, 0.3], [9.93, 76.27, 0.35],
  [8.52, 76.94, 0.3], [11.02, 76.96, 0.35], [9.93, 78.12, 0.3], [12.3, 76.64, 0.25], [12.91, 74.86, 0.2], [16.51, 80.65, 0.3],
  [20.3, 85.82, 0.25], [15.5, 73.83, 0.2], [30.73, 76.78, 0.3], [26.14, 91.74, 0.25], [21.25, 81.63, 0.25], [23.34, 85.31, 0.2],
  [25.32, 82.97, 0.25], [31.63, 74.87, 0.25], [15.36, 75.12, 0.2], [14.47, 78.82, 0.15], [11.66, 78.15, 0.2], [10.79, 78.7, 0.2],
  [6.93, 79.86, 0.35], [23.81, 90.41, 0.8], [24.86, 67.01, 0.8], [31.55, 74.34, 0.6], [27.72, 85.32, 0.25], [22.31, 73.18, 0.3],
]

/**
 * Rough outlines of the lit land of South Asia, [longitude, latitude]: the Indus and Ganges plains, the
 * peninsula, Bangladesh and Sri Lanka. Only used to scatter faint town lights, so the coastline shows
 * the subcontinent's shape the way it does from orbit at night. Not a map, and not a border.
 */
const LAND: ReadonlyArray<ReadonlyArray<readonly [number, number]>> = [
  [
    [66.9, 25.4], [67.4, 24.4], [68.3, 23.6], [69.1, 22.4], [69.7, 21.5], [70.8, 20.7], [72.1, 21.3], [72.6, 22.2],
    [72.7, 21.1], [72.85, 19.9], [72.8, 18.9], [73.1, 17.9], [73.3, 17.0], [73.7, 15.8], [73.9, 15.0], [74.4, 14.0],
    [74.8, 12.9], [75.4, 11.8], [75.8, 11.2], [76.2, 10.0], [76.6, 8.9], [77.1, 8.3], [77.55, 8.08], [78.1, 8.8],
    [78.9, 9.2], [79.3, 9.3], [79.85, 10.3], [79.85, 11.5], [80.2, 12.6], [80.3, 13.4], [80.2, 14.5], [80.6, 15.6],
    [81.3, 16.3], [82.3, 16.6], [83.3, 17.6], [84.2, 18.4], [85.1, 19.4], [85.9, 19.8], [86.7, 20.3], [87.0, 21.0],
    [87.6, 21.6], [88.6, 21.6], [89.5, 21.8], [90.4, 22.1], [91.0, 22.5], [91.8, 22.3], [92.2, 21.2], [92.6, 23.7],
    [93.3, 23.9], [94.3, 24.6], [95.0, 25.8], [95.4, 26.7], [92.5, 27.0], [89.8, 26.8], [88.2, 26.7], [86.0, 26.7],
    [84.0, 27.5], [82.0, 28.0], [80.5, 28.9], [79.5, 29.8], [78.3, 30.6], [77.0, 31.2], [76.0, 32.3], [75.0, 33.2],
    [74.0, 34.2], [72.8, 34.4], [71.5, 34.2], [70.5, 33.0], [70.0, 31.5], [69.3, 29.8], [68.0, 28.5], [67.3, 27.3],
    [67.2, 26.0],
  ],
  [[79.85, 9.8], [80.3, 9.8], [81.2, 8.6], [81.8, 7.4], [81.7, 6.4], [80.6, 5.95], [80.0, 6.3], [79.85, 7.5], [79.8, 8.5]],
]

function onLand(lon: number, lat: number): boolean {
  return LAND.some((poly) => {
    let inside = false
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i], [xj, yj] = poly[j]
      if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside
    }
    return inside
  })
}

/** B–V colour index → linear RGB (Ballesteros 2012 temperature, Helland blackbody fit), softened toward white as the eye sees it. */
function bvToRgb(bv: number): [number, number, number] {
  const t = 4600 * (1 / (0.92 * bv + 1.7) + 1 / (0.92 * bv + 0.62)) / 100
  let r: number, g: number, b: number
  if (t <= 66) {
    r = 255
    g = 99.47 * Math.log(t) - 161.12
    b = t <= 19 ? 0 : 138.52 * Math.log(t - 10) - 305.04
  } else {
    r = 329.7 * Math.pow(t - 60, -0.1332)
    g = 288.12 * Math.pow(t - 60, -0.0755)
    b = 255
  }
  const c = (v: number) => Math.min(1, Math.max(0, v / 255))
  const mixW = 0.5
  return [c(r) * (1 - mixW) + mixW, c(g) * (1 - mixW) + mixW, c(b) * (1 - mixW) + mixW]
}

/** sRGB hex → linear vec3 node (three's ColorManagement converts on construction). */
function lin(hex: string) {
  const c = new THREE.Color(hex)
  return vec3(c.r, c.g, c.b)
}

/** Let the browser handle input/paint between chunks of setup work. */
function yieldToMain(): Promise<void> {
  const sched = (globalThis as { scheduler?: { yield?: () => Promise<void> } }).scheduler
  return sched?.yield ? sched.yield() : new Promise((r) => setTimeout(r, 0))
}

function loadBinary(manager: THREE.LoadingManager, url: string): Promise<ArrayBuffer> {
  const loader = new THREE.FileLoader(manager).setResponseType('arraybuffer')
  return loader.loadAsync(url) as Promise<ArrayBuffer>
}

/** Small deterministic PRNG, so the city lights are the same on every load and in the posters. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/** Earth-fixed unit vector, +y = north pole. East is −z at longitude 0, so (east, north, up) is right-handed. */
function geo(latDeg: number, lonDeg: number): THREE.Vector3 {
  const la = latDeg * DEG, lo = lonDeg * DEG
  return new THREE.Vector3(Math.cos(la) * Math.cos(lo), Math.sin(la), -Math.cos(la) * Math.sin(lo))
}

/** Unit tangent at p pointing along a compass heading (degrees from north, clockwise). */
function headingDir(p: THREE.Vector3, headingDeg: number): THREE.Vector3 {
  const east = new THREE.Vector3(0, 1, 0).cross(p).normalize()
  const north = p.clone().cross(east).normalize()
  const h = headingDeg * DEG
  return north.multiplyScalar(Math.cos(h)).add(east.multiplyScalar(Math.sin(h))).normalize()
}

/** The point a great-circle distance away from p along a heading. */
function destination(p: THREE.Vector3, headingDeg: number, distDeg: number): THREE.Vector3 {
  const d = headingDir(p, headingDeg)
  const a = distDeg * DEG
  return p.clone().multiplyScalar(Math.cos(a)).add(d.multiplyScalar(Math.sin(a))).normalize()
}

/** Point sprites built on one instanced position attribute (stars, city lights, markers). */
function pointSprite(material: THREE.PointsNodeMaterial, count: number): THREE.Sprite {
  const s = new THREE.Sprite(material)
  s.count = count
  s.frustumCulled = false
  return s
}

export async function createSky(opts: SkyOptions) {
  const { container, labels, tier } = opts
  const manager = new THREE.LoadingManager()
  manager.onProgress = (_url, loaded, total) => opts.onProgress?.(loaded, total)
  manager.onError = (url) => console.error(`sky: failed to load ${url}`)
  const mobile = tier === 'mobile'

  const t0 = performance.now()
  const mark = (label: string) => import.meta.env.DEV && console.debug(`[sky] ${label} +${(performance.now() - t0).toFixed(0)}ms`)
  // ---------- Renderer ----------
  const renderer = new THREE.WebGPURenderer({ antialias: !mobile, alpha: false, forceWebGL: opts.forceWebGL ?? false, powerPreference: 'high-performance' })
  await renderer.init()
  mark('renderer.init')
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2))
  renderer.setClearColor(0x02040a, 1)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  const canvas = renderer.domElement
  canvas.setAttribute('aria-hidden', 'true')
  canvas.style.pointerEvents = 'none'
  container.prepend(canvas)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(56, 1, 1, 4000)

  // ---------- Shared uniforms (GSAP drives .value) ----------
  const u = {
    reveal: uniform(0), // stars and city lights come on
    draw: uniform(0), // the coordinate grid scans outward from the venue (to 1.4)
    launch: uniform(0), // 0 → 1: the launch arc climbs from the venue to orbit
    orbit: uniform(0), // the orbit draws on from the insertion point (to 1.4)
    ignite: uniform(0), // the preloader's ignition flash, settling into dawn on the limb
    linesOpacity: uniform(1), // the current mission's arc, orbit, rocket and satellite
    pointScale: uniform(1), // light sizes shrink as the view climbs
    sun: uniform(new THREE.Vector3(1, 0, 0)),
  }

  // ---------- The view: camera over the ocean, looking towards the venue ----------
  const site = geo(opts.latitude, opts.longitude)
  const sub = destination(site, VIEW_HEADING + 180, BACK_DEG)
  const up0 = sub.clone()
  const fwd0 = site.clone().sub(sub.clone().multiplyScalar(site.dot(sub))).normalize()
  const right0 = fwd0.clone().cross(up0).normalize()
  // The Sun sits just below the eastern limb: dawn breaks on the atmosphere at the right of the view.
  u.sun.value.copy(fwd0.clone().multiplyScalar(0.5).addScaledVector(right0, 0.8).addScaledVector(up0, -0.34).normalize())

  // ---------- Assets ----------
  const starBuf = await loadBinary(manager, '/sky/stars.bin')
  mark('assets loaded')

  // ---------- Grain (shared): interleaved gradient noise, doubles as dithering against banding ----------
  const ign = fract(fract(screenCoordinate.x.mul(0.06711056).add(screenCoordinate.y.mul(0.00583715))).mul(52.9829189))
  const grain = ign.sub(0.5).mul(0.004)

  // ---------- Earth: night side, ocean-dark, with haze towards the limb and dawn on the terminator ----------
  const earthMat = new THREE.MeshBasicNodeMaterial()
  {
    const n = normalize(positionWorld)
    const ndv = saturate(dot(n, normalize(cameraPosition.sub(positionWorld))))
    const rim = pow(float(1).sub(ndv), 2.5)
    const sd = dot(n, u.sun)
    const day = smoothstep(-0.08, 0.55, sd)
    const terminator = exp(sd.mul(sd).mul(-90)).mul(smoothstep(-0.25, 0.05, sd))
    const base = mix(lin('#010309'), lin('#0a1a38'), rim)
    const lit = lin('#173a66').mul(day).mul(rim.mul(0.7).add(0.3)).mul(0.5)
    const dawn = lin('#ff7a2e').mul(terminator).mul(pow(rim, 3)).mul(u.ignite.mul(0.6).add(0.3))
    earthMat.colorNode = base.add(lit).add(dawn).add(grain)
  }
  const earth = new THREE.Mesh(new THREE.SphereGeometry(RE, mobile ? 128 : 192, mobile ? 64 : 96), earthMat)
  earth.frustumCulled = false
  scene.add(earth)

  // ---------- Atmosphere: a glow band centred on the limb, from each view ray's closest approach ----------
  const atmoMat = new THREE.MeshBasicNodeMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })
  {
    const dir = normalize(positionWorld.sub(cameraPosition))
    const closest = cameraPosition.add(dir.mul(dot(cameraPosition.negate(), dir)))
    const h = length(closest).sub(RE).div(ATM) // 0 at the limb, < 0 where the ray meets the ground
    const glow = mix(exp(min(h, 0).mul(12)), exp(max(h, 0).mul(-3.4)), step(0, h))
    const sd = dot(normalize(closest), u.sun)
    const dayGlow = smoothstep(-0.3, 0.25, sd)
    const blue = mix(lin('#0f2f66').mul(0.6), lin('#4ea6ff').mul(1.3), dayGlow)
    // Dawn: layered like a sunrise seen from orbit, red-orange low on the limb, gold above, blue on top.
    const dawnAmount = exp(sd.mul(sd).mul(-60)).mul(smoothstep(-0.36, 0.0, sd)).mul(exp(max(h, 0).mul(-1.6)))
    const dawnCol = mix(lin('#ff5a1a'), lin('#ffc46b'), smoothstep(-0.1, 0.6, h)).mul(u.ignite.mul(1.2).add(1.1))
    atmoMat.colorNode = mix(blue, dawnCol, saturate(dawnAmount.mul(1.4)))
    atmoMat.opacityNode = glow.mul(0.9).mul(dawnAmount.mul(0.6).add(1))
  }
  const atmosphere = new THREE.Mesh(new THREE.SphereGeometry(RE + ATM, mobile ? 128 : 192, mobile ? 64 : 96), atmoMat)
  atmosphere.frustumCulled = false
  atmosphere.renderOrder = 2
  scene.add(atmosphere)

  // Fades anything on Earth's surface towards the limb, where it would crowd into a bright line.
  type Vec3Node = typeof positionWorld
  const limbFade = (p: Vec3Node) => smoothstep(0.04, 0.33, dot(normalize(p), normalize(cameraPosition.sub(p))))

  // ---------- Coordinate grid: scans outward from the venue as the scene comes on ----------
  {
    const step10 = 10, seg = mobile ? 3 : 2
    const rg = RE * 1.0015
    const pos: number[] = [], dist: number[] = []
    const push = (a: THREE.Vector3, b: THREE.Vector3) => {
      for (const p of [a, b]) {
        pos.push(p.x * rg, p.y * rg, p.z * rg)
        dist.push(Math.acos(Math.max(-1, Math.min(1, p.dot(site)))))
      }
    }
    for (let lat = -80; lat <= 80; lat += step10) for (let lon = 0; lon < 360; lon += seg) push(geo(lat, lon), geo(lat, lon + seg))
    for (let lon = 0; lon < 360; lon += step10) for (let lat = -88; lat < 88; lat += seg) push(geo(lat, lon), geo(lat + seg, lon))
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    g.setAttribute('aDist', new THREE.Float32BufferAttribute(dist, 1))
    const m = new THREE.LineBasicNodeMaterial({ transparent: true, depthWrite: false, depthTest: true, blending: THREE.AdditiveBlending })
    const aDist = attribute('aDist', 'float')
    const scan = u.draw.mul(1.7) // radians from the venue reached so far
    const revealed = float(1).sub(smoothstep(scan.sub(0.1), scan, aDist))
    const x = aDist.sub(scan).div(0.05)
    const front = exp(x.mul(x).negate()).mul(float(1).sub(smoothstep(1.1, 1.4, u.draw)))
    m.colorNode = lin('#7cc4ff')
    m.opacityNode = revealed.mul(0.07).add(front.mul(0.5)).mul(limbFade(positionWorld))
    const grid = new THREE.LineSegments(g, m)
    grid.frustumCulled = false
    scene.add(grid)
  }

  // ---------- City lights: clusters at real city coordinates, towns and villages over the land, switching on at random ----------
  let cityLights: THREE.Sprite
  {
    const rand = mulberry32(2027)
    const gauss = () => Math.sqrt(-2 * Math.log(1 - rand())) * Math.cos(2 * Math.PI * rand())
    const rc = RE * 1.0008
    const pos: number[] = [], bright: number[] = []
    const k = mobile ? 0.6 : 1
    const add = (lat: number, lon: number, b: number) => {
      const p = geo(lat, lon)
      pos.push(p.x * rc, p.y * rc, p.z * rc)
      bright.push(b)
    }
    for (const [lat, lon, w] of CITIES) {
      for (let i = 0; i < Math.round(70 * w * k); i++) {
        const la = lat + gauss() * (0.05 + 0.1 * w)
        add(la, lon + (gauss() * (0.05 + 0.1 * w)) / Math.cos(la * DEG), 0.6 + rand() * 0.4) // the city
      }
      for (let i = 0; i < Math.round(160 * w * k); i++) {
        const la = lat + gauss() * (0.3 + 0.6 * w)
        const lo = lon + (gauss() * (0.3 + 0.6 * w)) / Math.cos(la * DEG)
        if (onLand(lo, la)) add(la, lo, 0.2 + rand() * 0.35) // towns around it
      }
    }
    // Villages and small towns everywhere on the land, thinner over the Thar desert.
    for (let n = 0, target = Math.round(5200 * k); n < target; ) {
      const lo = 66 + rand() * 31, la = 5.5 + rand() * 29.5
      if (!onLand(lo, la)) continue
      const desert = Math.exp(-((lo - 71) ** 2 + (la - 26.5) ** 2) / 8)
      if (rand() < desert * 0.8) continue
      add(la, lo, 0.07 + rand() * 0.16)
      n++
    }
    const m = new THREE.PointsNodeMaterial({ transparent: true, depthWrite: false, depthTest: true, blending: THREE.AdditiveBlending, sizeAttenuation: false })
    const iPos = instancedBufferAttribute<'vec3'>(new THREE.InstancedBufferAttribute(new Float32Array(pos), 3), 'vec3')
    const iB = instancedBufferAttribute<'float'>(new THREE.InstancedBufferAttribute(new Float32Array(bright), 1), 'float')
    m.positionNode = iPos
    m.sizeNode = float(2.4).add(pow(iB, 1.6).mul(8.5)).mul(u.pointScale)
    m.colorNode = Fn(() => {
      const d = length(uv().sub(0.5)).mul(2)
      const core = exp(d.mul(d).mul(-6))
      const night = float(1).sub(smoothstep(-0.1, 0.2, dot(normalize(iPos), u.sun)))
      const seed = hash(instanceIndex)
      const on = smoothstep(seed.mul(0.85), seed.mul(0.85).add(0.15), u.reveal)
      const i = core.mul(iB.mul(0.85).add(0.15)).mul(limbFade(iPos)).mul(night).mul(on)
      return vec4(mix(lin('#ff9d4a'), lin('#ffd9a0'), core.mul(iB)).mul(i), i)
    })()
    cityLights = pointSprite(m, bright.length)
    scene.add(cityLights)
  }

  // ---------- The venue: an orange beacon with a slow ping ----------
  let beacon: THREE.Sprite
  {
    const sitePos = site.clone().multiplyScalar(RE * 1.001)
    const m = new THREE.PointsNodeMaterial({ transparent: true, depthWrite: false, depthTest: true, blending: THREE.AdditiveBlending, sizeAttenuation: false })
    m.positionNode = instancedBufferAttribute<'vec3'>(new THREE.InstancedBufferAttribute(new Float32Array([sitePos.x, sitePos.y, sitePos.z]), 3), 'vec3')
    m.sizeNode = float(64).mul(u.pointScale.mul(0.4).add(0.6))
    m.colorNode = Fn(() => {
      const d = length(uv().sub(0.5)).mul(2)
      const core = exp(d.mul(d).mul(-160))
      const glow = exp(d.mul(d).mul(-22)).mul(0.4)
      const pr = fract(time.mul(0.4))
      const rr = d.sub(pr.mul(0.85))
      const ring = exp(rr.mul(rr).mul(-500)).mul(float(1).sub(pr)).mul(0.9)
      const i = core.add(glow).add(ring).mul(u.reveal)
      return vec4(mix(lin('#ff8a1f'), lin('#fff1dc'), core).mul(i), i)
    })()
    beacon = pointSprite(m, 1)
    scene.add(beacon)
  }

  // ---------- Missions: one per batch, a launch arc into an orbit with a satellite on it ----------
  /** A bright moving point: the rocket while it climbs, or a satellite on its orbit. */
  function mover(color: string, white: string, size: number) {
    const pos = new THREE.InstancedBufferAttribute(new Float32Array(3), 3)
    const alpha = floatUniform(0)
    const m = new THREE.PointsNodeMaterial({ transparent: true, depthWrite: false, depthTest: true, blending: THREE.AdditiveBlending, sizeAttenuation: false })
    m.positionNode = instancedBufferAttribute<'vec3'>(pos, 'vec3')
    m.sizeNode = float(size)
    m.colorNode = Fn(() => {
      const d = length(uv().sub(0.5)).mul(2)
      const core = exp(d.mul(d).mul(-70))
      const glow = exp(d.mul(d).mul(-9)).mul(0.45)
      const i = core.add(glow).mul(alpha)
      return vec4(mix(lin(color), lin(white), core).mul(i), i)
    })()
    const sprite = pointSprite(m, 1)
    scene.add(sprite)
    return { pos, alpha, sprite }
  }

  const missions = opts.missions.map((mission) => {
    const d = headingDir(site, mission.heading)
    const ro = RE + mission.orbitKm * KM
    const at = (theta: number, r: number, out: THREE.Vector3) =>
      out.copy(site).multiplyScalar(Math.cos(theta)).addScaledVector(d, Math.sin(theta)).multiplyScalar(r)
    const ease = (t: number) => 1 - Math.pow(1 - t, 2.4) // altitude climbs fast, then levels into orbit
    const r0 = RE * 1.0008
    const arcAt = (t: number, out: THREE.Vector3) => at(t * THETA_INS, r0 + (ro - r0) * ease(t), out)
    const insPhase = THETA_INS / (2 * Math.PI)
    const active = floatUniform(0)
    const head = floatUniform(insPhase)
    const tmp = new THREE.Vector3()

    // Orbit: a dashed ring that draws on from the insertion point, with a bright trail behind the satellite.
    const sat = mover('#9fd3ff', '#ffffff', 26)
    {
      const N = mobile ? 360 : 720
      const pos: number[] = [], phase: number[] = []
      for (let i = 0; i < N; i++) {
        for (const j of [i, i + 1]) {
          at((j / N) * 2 * Math.PI, ro, tmp)
          pos.push(tmp.x, tmp.y, tmp.z)
          phase.push(j / N)
        }
      }
      const g = new THREE.BufferGeometry()
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
      g.setAttribute('aPhase', new THREE.Float32BufferAttribute(phase, 1))
      const m = new THREE.LineBasicNodeMaterial({ transparent: true, depthWrite: false, depthTest: true, blending: THREE.AdditiveBlending })
      const ph = attribute('aPhase', 'float')
      const rel = fract(ph.sub(insPhase))
      const drawn = float(1).sub(smoothstep(u.orbit.mul(0.75).sub(0.015), u.orbit.mul(0.75), rel))
      const dash = step(0.42, fract(ph.mul(150)))
      const trail = float(1).sub(smoothstep(0, 0.08, fract(head.sub(ph)))).mul(sat.alpha)
      m.colorNode = mix(lin('#7cc4ff'), lin('#eaf6ff'), trail)
      m.opacityNode = max(dash.mul(0.3).mul(drawn), trail.mul(0.85)).mul(active).mul(u.linesOpacity)
      const ring = new THREE.LineSegments(g, m)
      ring.frustumCulled = false
      scene.add(ring)
    }

    // Launch arc: from the venue up to the insertion point, hot at the climbing tip.
    {
      const M = 200
      const pos: number[] = [], along: number[] = []
      for (let i = 0; i < M; i++) {
        for (const j of [i, i + 1]) {
          arcAt(j / M, tmp)
          pos.push(tmp.x, tmp.y, tmp.z)
          along.push(j / M)
        }
      }
      const g = new THREE.BufferGeometry()
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
      g.setAttribute('aAlong', new THREE.Float32BufferAttribute(along, 1))
      const m = new THREE.LineBasicNodeMaterial({ transparent: true, depthWrite: false, depthTest: true, blending: THREE.AdditiveBlending })
      const a = attribute('aAlong', 'float')
      const tip = u.launch.mul(1.02)
      const drawn = float(1).sub(smoothstep(tip.sub(0.012), tip, a))
      const age = tip.sub(a)
      const hot = exp(age.mul(age).mul(-60))
      m.colorNode = mix(lin('#ff8a1f'), lin('#ffe6c4'), hot)
      m.opacityNode = drawn.mul(hot.mul(0.62).add(0.38)).mul(active).mul(u.linesOpacity)
      const arc = new THREE.LineSegments(g, m)
      arc.frustumCulled = false
      scene.add(arc)

      // A soft glow along the same arc, so the 1 px line reads as an exhaust trail.
      const G = 140
      const gPos = new Float32Array(G * 3), gAlong = new Float32Array(G)
      for (let i = 0; i < G; i++) {
        arcAt(i / (G - 1), tmp)
        gPos.set([tmp.x, tmp.y, tmp.z], i * 3)
        gAlong[i] = i / (G - 1)
      }
      const gm = new THREE.PointsNodeMaterial({ transparent: true, depthWrite: false, depthTest: true, blending: THREE.AdditiveBlending, sizeAttenuation: false })
      const ga = instancedBufferAttribute<'float'>(new THREE.InstancedBufferAttribute(gAlong, 1), 'float')
      gm.positionNode = instancedBufferAttribute<'vec3'>(new THREE.InstancedBufferAttribute(gPos, 3), 'vec3')
      gm.sizeNode = float(9)
      gm.colorNode = Fn(() => {
        const d = length(uv().sub(0.5)).mul(2)
        const soft = exp(d.mul(d).mul(-5))
        const gDrawn = float(1).sub(smoothstep(tip.sub(0.01), tip, ga))
        const gAge = tip.sub(ga)
        const gHot = exp(gAge.mul(gAge).mul(-40))
        const i = soft.mul(gDrawn).mul(gHot.mul(0.18).add(0.06)).mul(active).mul(u.linesOpacity)
        return vec4(mix(lin('#ff7a1a'), lin('#ffd08a'), gHot).mul(i), i)
      })()
      scene.add(pointSprite(gm, G))
    }

    return { mission, active, head, insPhase, sat, arcAt, orbitAt: (turns: number, out: THREE.Vector3) => at(turns * 2 * Math.PI, ro, out) }
  })
  const rocket = mover('#ff8a1f', '#fff4e0', 34)

  // ---------- Stars: plain points (no twinkle in space), sized by magnitude, coloured by B–V ----------
  const starGroup = new THREE.Group()
  scene.add(starGroup)
  let stars: THREE.Sprite
  {
    const view = new DataView(starBuf)
    if (view.getUint32(0, true) !== 0x31435341) throw new Error('sky: stars.bin has an unexpected header. Rebuild with npm run sky:data')
    const total = view.getUint32(4, true)
    const magCut = mobile ? 4.6 : 5.4
    let count = 0
    while (count < total && view.getInt16(8 + count * 8 + 4, true) / 1000 <= magCut) count++
    const sPos = new Float32Array(count * 3), sMag = new Float32Array(count), sCol = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const o = 8 + i * 8
      const v = equatorialVector((view.getUint16(o, true) / 65535) * 360, (view.getInt16(o + 2, true) / 32767) * 90)
      sPos.set([v[0] * STAR_R, v[2] * STAR_R, -v[1] * STAR_R], i * 3) // celestial north on +y, like the Earth
      sMag[i] = view.getInt16(o + 4, true) / 1000
      sCol.set(bvToRgb(view.getInt16(o + 6, true) / 1000), i * 3)
    }
    const m = new THREE.PointsNodeMaterial({ transparent: true, depthWrite: false, depthTest: true, blending: THREE.AdditiveBlending, sizeAttenuation: false })
    const iPos = instancedBufferAttribute<'vec3'>(new THREE.InstancedBufferAttribute(sPos, 3), 'vec3')
    const iMag = instancedBufferAttribute<'float'>(new THREE.InstancedBufferAttribute(sMag, 1), 'float')
    const iCol = instancedBufferAttribute<'vec3'>(new THREE.InstancedBufferAttribute(sCol, 3), 'vec3')
    const strength = saturate(float(5.6).sub(iMag).div(7))
    m.positionNode = iPos
    m.sizeNode = float(1.3).add(pow(strength, 1.7).mul(5)).mul(3)
    m.colorNode = Fn(() => {
      const d = length(uv().sub(0.5)).mul(2)
      const core = exp(d.mul(d).mul(-4.5))
      const halo = exp(d.mul(d).mul(-1.1)).mul(0.12).mul(saturate(float(1.8).sub(iMag).div(3)))
      const alpha = float(0.26).add(pow(strength, 1.1).mul(0.6))
      const threshold = iMag.add(2).div(8)
      const revealed = smoothstep(threshold.sub(0.06), threshold.add(0.06), u.reveal)
      const i = core.add(halo).mul(alpha).mul(revealed)
      return vec4(iCol.mul(i), i)
    })()
    stars = pointSprite(m, count)
    starGroup.add(stars)
  }

  // ---------- State ----------
  const state = {
    batch: 0,
    altitudeKm: opts.altitudeKm,
    /** Degrees added to the layout's pitch. */
    pitch: 0,
    basePitch: -40, // set in resize(): puts the limb at a fixed height on screen for this aspect ratio
    yaw: 0,
    pointerYaw: 0,
    pointerPitch: 0,
    layoutYaw: 0, // set in resize(): shifts the view so the venue clears the headline
    labelsOpacity: 1,
    /** Seconds the current satellite has flown since orbit insertion. */
    missionTime: 0,
    paused: false, // freezes the satellite (poster rendering)
  }

  // ---------- Labels (DOM, aria-hidden) ----------
  type Label = { el: HTMLElement; at: () => THREE.Vector3; visible: () => boolean; occludable: boolean }
  const labelList: Label[] = []
  function addLabel(text: string, cls: string, at: () => THREE.Vector3, visible: () => boolean, occludable: boolean) {
    const el = document.createElement('span')
    el.className = `sky-label ${cls}`
    el.textContent = text
    labels.appendChild(el)
    labelList.push({ el, at, visible, occludable })
  }
  const sitePoint = site.clone().multiplyScalar(RE)
  addLabel(opts.siteLabel, 'sky-label--site', () => sitePoint, () => true, false)
  missions.forEach((m, i) => {
    const p = new THREE.Vector3()
    addLabel(m.mission.label, 'sky-label--sat', () => p.set(m.sat.pos.getX(0), m.sat.pos.getY(0), m.sat.pos.getZ(0)), () => i === state.batch && m.sat.alpha.value > 0.5, true)
  })
  /** True when Earth is between the camera and p. */
  function behindEarth(p: THREE.Vector3): boolean {
    const c = camera.position
    const dx = p.x - c.x, dy = p.y - c.y, dz = p.z - c.z
    const a = dx * dx + dy * dy + dz * dz
    const b = 2 * (c.x * dx + c.y * dy + c.z * dz)
    const disc = b * b - 4 * a * (c.lengthSq() - RE * RE)
    if (disc < 0) return false
    const t = (-b - Math.sqrt(disc)) / (2 * a)
    return t > 0 && t < 1
  }
  const projVec = new THREE.Vector3()
  let viewW = 1, viewH = 1
  function updateLabels() {
    const ex = opts.labelExclusion?.()
    for (const l of labelList) {
      const p = l.at()
      projVec.copy(p).applyMatrix4(camera.matrixWorldInverse)
      const inFront = projVec.z < 0
      projVec.applyMatrix4(camera.projectionMatrix)
      const x = (projVec.x * 0.5 + 0.5) * viewW, y = (-projVec.y * 0.5 + 0.5) * viewH
      // Approximate label box (text is short uppercase); skip any label that would sit on the hero copy.
      const lw = (l.el.textContent?.length ?? 6) * 8 + 30
      const onScreen = inFront && x > 12 && x + lw < viewW - 8 && y > 70 && y < viewH * 0.82
      const blocked = ex ? x + lw > ex.left - 12 && x < ex.right + 12 && y + 10 > ex.top - 16 && y - 10 < ex.bottom : false
      const show = onScreen && !blocked && l.visible() && !(l.occludable && behindEarth(p)) && state.labelsOpacity > 0.5 && u.reveal.value > 0.6
      l.el.classList.toggle('is-visible', show)
      if (show) l.el.style.transform = `translate3d(${(x + 12).toFixed(1)}px, ${(y - 6).toFixed(1)}px, 0)`
    }
  }

  // ---------- Frame ----------
  let last = performance.now()
  let running = false
  let telemetryListener: ((altKm: number) => void) | null = null
  let lastAltReported = NaN

  function resize() {
    const r = container.getBoundingClientRect()
    viewW = Math.max(1, r.width)
    viewH = Math.max(1, r.height)
    renderer.setSize(viewW, viewH, false)
    camera.aspect = viewW / viewH
    // Portrait screens get a wider vertical field so the limb and a good slice of space both fit.
    camera.fov = camera.aspect < 0.8 ? 78 : camera.aspect < 1.2 ? 68 : 56
    camera.updateProjectionMatrix()
    const tanHalf = Math.tan((camera.fov * DEG) / 2)
    // Pitch so the limb sits at limbY of the height: high on portrait (the copy fills the lower half), lower on wide screens.
    const limbY = camera.aspect < 0.8 ? 0.2 : camera.aspect < 1.2 ? 0.32 : 0.42
    state.basePitch = -dip0 - Math.atan((0.5 - limbY) * 2 * tanHalf) / DEG
    // Wide layouts keep the headline on the left, so the venue sits at ~64 % of the width. Solved by
    // projecting, since the view looks down and a plain yaw offset would land it further in.
    const featureX = camera.aspect > 1.2 ? 0.64 : 0.5
    const halfW = Math.atan(tanHalf * camera.aspect) / DEG
    const saved = { yaw: state.yaw, pointerYaw: state.pointerYaw, pointerPitch: state.pointerPitch, pitch: state.pitch, altitudeKm: state.altitudeKm }
    Object.assign(state, { yaw: 0, pointerYaw: 0, pointerPitch: 0, pitch: 0, altitudeKm: opts.altitudeKm, layoutYaw: 0 })
    for (let i = 0; i < 6; i++) {
      placeCamera()
      projVec.copy(sitePoint).project(camera)
      state.layoutYaw += (projVec.x - (featureX * 2 - 1)) * halfW * 0.9
    }
    Object.assign(state, saved)
  }

  /** How far below level the horizon (Earth's limb) sits at this altitude, degrees. */
  const dip = (altKm: number) => Math.acos(RE / (RE + altKm * KM)) / DEG
  const dip0 = dip(opts.altitudeKm)
  const fwd = new THREE.Vector3()
  const look = new THREE.Vector3()
  const tmp = new THREE.Vector3()
  function placeCamera() {
    camera.position.copy(up0).multiplyScalar(RE + state.altitudeKm * KM)
    const yaw = (state.yaw + state.layoutYaw + state.pointerYaw) * DEG
    // As the view climbs, it tilts down after the sinking limb, so Earth stays in frame and shrinks into a globe.
    const follow = (dip(state.altitudeKm) - dip0) * 0.85
    const pitch = (state.basePitch - follow + state.pitch + state.pointerPitch) * DEG
    fwd.copy(fwd0).applyAxisAngle(up0, -yaw)
    look.copy(fwd).multiplyScalar(Math.cos(pitch)).addScaledVector(up0, Math.sin(pitch)).add(camera.position)
    camera.up.copy(up0)
    camera.lookAt(look)
    camera.updateMatrixWorld()
    starGroup.position.copy(camera.position)
  }

  function frame() {
    const now = performance.now()
    const dt = Math.min(0.1, (now - last) / 1000)
    last = now
    const k = 1 - Math.exp(-dt * 3)
    missions.forEach((m, i) => (m.active.value += ((i === state.batch ? 1 : 0) - m.active.value) * k))
    const L = u.launch.value
    if (L < 0.999) state.missionTime = 0
    else if (!state.paused) state.missionTime += dt

    u.pointScale.value = Math.min(1, Math.max(0.45, Math.sqrt(opts.altitudeKm / state.altitudeKm)))
    placeCamera()

    // The rocket rides the tip of the current launch arc; at insertion the satellite takes over.
    const cur = missions[state.batch]
    cur.arcAt(Math.min(1, Math.max(0, L)), tmp)
    rocket.pos.setXYZ(0, tmp.x, tmp.y, tmp.z)
    rocket.pos.needsUpdate = true
    const lines = u.linesOpacity.value
    rocket.alpha.value = smooth(0, 0.02, L) * (1 - smooth(0.96, 1, L)) * cur.active.value * lines
    missions.forEach((m, i) => {
      const turns = (m.insPhase + (i === state.batch ? state.missionTime * SAT_RATE : 0)) % 1
      m.head.value = turns
      m.orbitAt(turns, tmp)
      m.sat.pos.setXYZ(0, tmp.x, tmp.y, tmp.z)
      m.sat.pos.needsUpdate = true
      m.sat.alpha.value = i === state.batch ? smooth(0.97, 1, L) * m.active.value * lines : 0
    })

    updateLabels()
    renderer.render(scene, camera)
    govern(dt * 1000)
    const altRounded = Math.round(state.altitudeKm / 10) * 10
    if (telemetryListener && altRounded !== lastAltReported) {
      lastAltReported = altRounded
      telemetryListener(altRounded)
    }
  }

  /**
   * Frame-rate governor. A device that can't hold ~30 fps first loses resolution; one that
   * can't hold ~16 fps gets the poster of the same view back (via onTooSlow) instead of a janky,
   * battery-draining canvas. Warm-up frames (shader compile, first reveal) are ignored.
   */
  const frameTimes: number[] = []
  let warmup = 12
  let degradeStep = 0
  let tooSlowFired = false
  let onTooSlow: (() => void) | null = null
  const handBack = (median: number) => {
    if (tooSlowFired) return
    tooSlowFired = true
    console.info(`[sky] median frame ${median.toFixed(0)} ms, handing back to the poster`)
    onTooSlow?.()
  }
  function govern(ms: number) {
    if (warmup > 0 || document.hidden) return void warmup--
    frameTimes.push(ms)
    // Fast path: under ~10 fps the canvas only costs battery and input latency.
    if (frameTimes.length === 10) {
      const quick = [...frameTimes].sort((a, b) => a - b)[5]
      if (quick > 100) return handBack(quick)
    }
    if (frameTimes.length < 30) return
    const median = [...frameTimes].sort((a, b) => a - b)[15]
    frameTimes.length = 0
    if (median > 34 && degradeStep === 0) {
      degradeStep = 1
      renderer.setPixelRatio(1)
      resize()
      warmup = 6
      console.info(`[sky] median frame ${median.toFixed(0)} ms, rendering at 1× pixel ratio`)
    } else if (median > 60 && degradeStep === 1) {
      handBack(median)
    }
  }

  let disposed = false
  function setRunning(on: boolean) {
    if (disposed || on === running) return
    running = on
    last = performance.now()
    renderer.setAnimationLoop(on ? frame : null)
  }

  const onResize = () => resize()
  window.addEventListener('resize', onResize)
  const onVisibility = () => setRunning(!document.hidden && visibleOnScreen)
  document.addEventListener('visibilitychange', onVisibility)
  let visibleOnScreen = true

  mark('scene built')
  // Compile one object at a time and yield in between: shader generation is the heaviest
  // main-thread work here, and splitting it keeps every task short (input stays responsive).
  resize()
  placeCamera()
  for (const obj of [earth, atmosphere, stars, cityLights, beacon, ...scene.children.filter((o) => o !== earth && o !== atmosphere && o !== starGroup && o !== cityLights && o !== beacon)]) {
    await renderer.compileAsync(obj, camera, scene)
    await yieldToMain()
  }
  mark('compiled')
  missions.forEach((m, i) => (m.active.value = i === 0 ? 1 : 0))
  // First frame synchronously so the canvas never shows an empty clear colour when it fades in.
  frame()
  mark('first frame')

  return {
    renderer,
    uniforms: u,
    state,
    isWebGPU: (renderer.backend as { isWebGPUBackend?: boolean }).isWebGPUBackend === true,
    start: () => setRunning(!document.hidden),
    stop: () => setRunning(false),
    /** Called by an IntersectionObserver/ScrollTrigger when the sky is off-screen. */
    setOnScreen(on: boolean) {
      visibleOnScreen = on
      setRunning(on && !document.hidden)
    },
    /** Called with the viewpoint's altitude (km, rounded to 10) whenever it changes. */
    onTelemetry(fn: (altKm: number) => void) {
      telemetryListener = fn
      lastAltReported = NaN
    },
    /** Called once if this device can't render the scene smoothly (see govern()). */
    onTooSlow(fn: () => void) {
      onTooSlow = fn
    },
    /** Switch to a batch's mission. Its arc and orbit fade in; replay u.launch and u.orbit to fly it. */
    setBatch(i: number) {
      state.batch = Math.max(0, Math.min(missions.length - 1, i))
    },
    /** Snap the mission fades to the current batch (poster rendering). */
    settle() {
      missions.forEach((m, i) => (m.active.value = i === state.batch ? 1 : 0))
    },
    dispose() {
      setRunning(false)
      disposed = true
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
      scene.traverse((o) => {
        const mesh = o as THREE.Mesh
        mesh.geometry?.dispose()
        const mat = mesh.material as THREE.Material | THREE.Material[] | undefined
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose())
        else mat?.dispose()
      })
      renderer.dispose()
      canvas.remove()
      labels.replaceChildren()
    },
  }
}

export type Sky = Awaited<ReturnType<typeof createSky>>
