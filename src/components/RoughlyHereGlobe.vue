<script setup lang="ts">
// Authentic Three.js WebGL 3D Globe adapted from GBerghoff/roughly-here (MIT License)
// Features: NASA Black Marble city lights, real-time day/night terminator, Fresnel atmosphere,
// 293 real OpenStreetMap undersea submarine cables with GLSL optical pulses, and RTT probe arcs.
import { gsap } from "gsap";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { onMounted, onUnmounted, ref, watch } from "vue";

interface AnchorLike {
  lat: number;
  lon: number;
}

interface ProbeMeasurement {
  anchor: AnchorLike;
  status: "idle" | "probing" | "done" | "failed";
  rttMs: number | null;
}

interface LocationEstimate {
  lat: number;
  lon: number;
  uncertaintyKm: number;
}

interface VisitorGeoPoint {
  name: string;
  value: [number, number, number];
}

const props = withDefaults(
  defineProps<{
    measurements?: ProbeMeasurement[];
    estimate?: LocationEstimate | null;
    gpsCoord?: { lat: number; lon: number; errorKm: number } | null;
    visitorArcs?: VisitorGeoPoint[];
    compact?: boolean;
    autoRotate?: boolean;
  }>(),
  {
    measurements: () => [],
    estimate: null,
    gpsCoord: null,
    visitorArcs: () => [],
    compact: false,
    autoRotate: true,
  },
);

const containerRef = ref<HTMLElement | null>(null);

const DEG = Math.PI / 180;
const EARTH_RADIUS_KM = 6371;
const GLOBE_RADIUS = 1;
const MAX_STEP_RAD = (1.5 * Math.PI) / 180;
const COMPACT_STEP_RAD = (3.6 * Math.PI) / 180;

// ---------- Spherical & Subsolar Math (from GBerghoff/roughly-here) ----------
function latLonToVec3(latDeg: number, lonDeg: number, r = GLOBE_RADIUS, out = new THREE.Vector3()): THREE.Vector3 {
  const phi = (90 - latDeg) * DEG;
  const theta = (lonDeg + 180) * DEG;
  const sp = Math.sin(phi);
  return out.set(-r * sp * Math.cos(theta), r * Math.cos(phi), r * sp * Math.sin(theta));
}

function subsolarDirection(date = new Date(), out = new THREE.Vector3()): THREE.Vector3 {
  const start = Date.UTC(date.getUTCFullYear(), 0, 0);
  const day = (date.getTime() - start) / 86400000;
  const g = ((2 * Math.PI) / 365.24) * (day - 81);
  const lat = 23.44 * Math.sin(g);
  const eot = 9.87 * Math.sin(2 * g) - 7.53 * Math.cos(g) - 1.5 * Math.sin(g);
  const hours = date.getUTCHours() + date.getUTCMinutes() / 60 + date.getUTCSeconds() / 3600;
  const rawLon = -15 * (hours - 12 + eot / 60);
  const lon = ((((rawLon + 180) % 360) + 360) % 360) - 180;
  return latLonToVec3(lat, lon, 1, out);
}

// ---------- GLSL Shaders (from GBerghoff/roughly-here, MIT) ----------
const oceanVert = /* glsl */ `
varying vec3 vNormalV;
varying vec3 vViewPos;
varying vec2 vUv;
varying vec3 vSurface;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vSurface = normalize(position);
  vViewPos = mv.xyz;
  vNormalV = normalize(normalMatrix * normal);
  vUv = uv;
  gl_Position = projectionMatrix * mv;
}`;

const oceanFrag = /* glsl */ `
uniform sampler2D uLand;
uniform vec3 uColor;
uniform vec3 uLandColor;
uniform vec3 uCoastColor;
uniform float uCoastOpacity;
uniform vec3 uRimColor;
uniform float uShade;
uniform float uRim;
uniform sampler2D uLights;
uniform vec3 uLightsColor;
uniform float uLightsStrength;
uniform float uLightsByDay;
uniform float uDayBoost;
uniform vec3 uSunDir;
varying vec3 vNormalV;
varying vec3 vViewPos;
varying vec2 vUv;
varying vec3 vSurface;
void main() {
  vec3 n = normalize(vNormalV);
  vec3 v = normalize(-vViewPos);

  vec2 lm = texture2D(uLand, vUv).rg;
  float land = smoothstep(0.35, 0.65, lm.r);
  float coast = clamp(lm.g * 1.4, 0.0, 1.0) * uCoastOpacity;

  vec3 base = mix(uColor, uLandColor, land);
  base = mix(base, uCoastColor, coast);

  float light = dot(n, normalize(vec3(-0.55, 0.6, 0.58))) * 0.5 + 0.5;
  float shade = mix(1.0, 0.25 + 1.15 * light * light, uShade);
  float fres = pow(max(clamp(1.0 - dot(n, v), 0.0, 1.0), 1e-6), 3.2) * step(1e-5, 1.0 - dot(n, v));
  float night = 1.0 - smoothstep(-0.18, 0.12, dot(normalize(vSurface), uSunDir));
  vec3 col = base * shade * (1.0 + uDayBoost * (1.0 - night)) + uRimColor * fres * uRim;
  float lightTex = texture2D(uLights, vUv).r;
  float lights = lightTex > 1e-5 ? pow(lightTex, 0.75) : 0.0;
  col += uLightsColor * lights * uLightsStrength * mix(uLightsByDay, 1.0, night);
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
  #include <dithering_fragment>
}`;

const atmoVert = /* glsl */ `
varying vec3 vWorld;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}`;

const atmoFrag = /* glsl */ `
uniform vec3 uColor;
uniform float uIntensity;
uniform float uFalloff;
uniform float uSize;
uniform float uRadius;
varying vec3 vWorld;
void main() {
  vec3 rd = normalize(vWorld - cameraPosition);
  float b = length(cross(cameraPosition, rd));
  float h = clamp((b - uRadius) / max(uSize - uRadius, 0.0001), 0.0, 1.0);
  float rem = 1.0 - h;
  float a = (rem > 1e-5 ? pow(rem, uFalloff) : 0.0) * uIntensity;
  gl_FragColor = vec4(uColor, a);
  #include <colorspace_fragment>
}`;

const cableVert = /* glsl */ `
attribute float aDist;
attribute float aPhase;
uniform float uRadius;
varying float vDist;
varying float vPhase;
void main() {
  vDist = aDist;
  vPhase = aPhase;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position * uRadius, 1.0);
}`;

const cableFrag = /* glsl */ `
uniform vec3 uLineColor;
uniform vec3 uPulseColor;
uniform float uLineOpacity;
uniform float uPulseBrightness;
uniform float uPulseLength;
uniform float uSpacing;
uniform float uShift;
uniform float uVariation;
varying float vDist;
varying float vPhase;

float hash(float x) { return fract(sin(x * 91.3458) * 47453.5453); }

void main() {
  float vary = 1.0 - uVariation * hash(vPhase + 0.37);
  vec3 col = uLineColor * uLineOpacity * vary;

  if (uSpacing > 0.0) {
    float dir = hash(vPhase + 0.11) < 0.5 ? -1.0 : 1.0;
    float f = fract(dir * vDist / uSpacing - uShift + vPhase);
    float u = f * uSpacing / max(uPulseLength, 1.0);
    float pulse = (u > 0.0 && u < 1.0) ? (u * u * sqrt(u)) * (1.0 - smoothstep(0.93, 1.0, u)) : 0.0;
    float pv = 1.0 - 0.6 * uVariation * hash(vPhase + 0.71);
    col += uPulseColor * pulse * uPulseBrightness * pv;
    float p2 = pulse * pulse;
    col += vec3(1.0) * (p2 * p2) * uPulseBrightness * 0.28;
  }
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`;

const routeVert = /* glsl */ `
attribute float aU;
attribute float aLen;
attribute float aPeriod;
attribute float aSeed;
attribute float aOrder;
varying float vU;
varying float vLen;
varying float vPeriod;
varying float vSeed;
varying float vOrder;
void main() {
  vU = aU;
  vLen = aLen;
  vPeriod = aPeriod;
  vSeed = aSeed;
  vOrder = aOrder;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const routeFrag = /* glsl */ `
uniform vec3 uColor;
uniform float uTime;
uniform float uReveal;
uniform float uAnimate;
varying float vU;
varying float vLen;
varying float vPeriod;
varying float vSeed;
varying float vOrder;
void main() {
  float grow = clamp((uReveal * 1.6 - vOrder * 0.6 - vU * 0.4) / 0.25, 0.0, 1.0);
  float phase = fract(uTime / max(vPeriod, 0.12) + vSeed);
  float head = 1.0 - abs(2.0 * phase - 1.0);
  float km = abs(vU - head) * vLen;
  float width = clamp(vLen * 0.055, 70.0, 480.0);
  float pulse = exp(-(km * km) / (width * width)) * uAnimate;
  float a = (0.24 + pulse * 0.85) * grow;
  gl_FragColor = vec4(uColor + vec3(0.45) * pulse, min(a, 1.0));
  #include <colorspace_fragment>
}`;

const meteorVert = /* glsl */ `
attribute float aU;
attribute float aPhase;
attribute float aSpeed;
varying float vU;
varying float vPhase;
varying float vSpeed;
void main() {
  vU = aU;
  vPhase = aPhase;
  vSpeed = aSpeed;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const meteorFrag = /* glsl */ `
uniform float uTime;
uniform vec3 uTrailColor;
uniform vec3 uHeadColor;
uniform float uAnimate;
varying float vU;
varying float vPhase;
varying float vSpeed;
void main() {
  float baseTrack = 0.14;
  float meteor = 0.0;
  float core = 0.0;
  if (uAnimate > 0.5) {
    // Meteor sweeps from visitor (0.0) to home hub (1.0) with brief quiet gap
    float cycle = fract(uTime * vSpeed + vPhase);
    float head = cycle * 1.45 - 0.15;
    float d = head - vU;
    if (d > 0.0 && d < 0.28) {
      float t = 1.0 - d / 0.28;
      meteor = t * t * t;
      core = pow(t, 7.0);
    }
  }
  vec3 col = mix(uTrailColor, uHeadColor, clamp(meteor * 0.85, 0.0, 1.0)) + vec3(1.0) * core * 0.7;
  float alpha = clamp(baseTrack + meteor * 0.88, 0.0, 1.0);
  gl_FragColor = vec4(col, alpha);
  #include <colorspace_fragment>
}`;

interface CableRecord {
  id: string;
  lines: number[][];
}

// Module-level cache for cables.json so switching between Home and /locate is instant
let cachedCablesPromise: Promise<CableRecord[]> | null = null;
function fetchCablesOnce(): Promise<CableRecord[]> {
  if (!cachedCablesPromise) {
    cachedCablesPromise = fetch(`${import.meta.env.BASE_URL}roughly-here/data/cables.json`)
      .then((res) => (res.ok ? res.json() : { cables: [] }))
      .then((data: { cables?: CableRecord[] }) => data.cables || [])
      .catch(() => []);
  }
  return cachedCablesPromise;
}

function buildCableGeometry(cables: CableRecord[], maxStepRad: number): THREE.BufferGeometry {
  const pos: number[] = [];
  const dist: number[] = [];
  const phase: number[] = [];
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const p = new THREE.Vector3();
  const q = new THREE.Vector3();

  for (let cIdx = 0; cIdx < cables.length; cIdx += 1) {
    const cable = cables[cIdx];
    const cablePhase = ((Math.sin(cIdx * 12.9898 + 78.233) * 43758.5453) % 1 + 1) % 1;

    for (const line of cable.lines) {
      let accKm = 0;
      for (let i = 0; i + 3 < line.length; i += 2) {
        latLonToVec3(line[i + 1], line[i], 1, a);
        latLonToVec3(line[i + 3], line[i + 2], 1, b);
        const angle = a.angleTo(b);
        if (angle < 1e-6) continue;
        const segKm = angle * EARTH_RADIUS_KM;
        const steps = Math.max(1, Math.ceil(angle / maxStepRad));
        const sinA = Math.sin(angle);

        for (let s = 0; s < steps; s += 1) {
          const t0 = s / steps;
          const t1 = (s + 1) / steps;
          if (sinA > 1e-5) {
            const w0a = Math.sin((1 - t0) * angle) / sinA;
            const w0b = Math.sin(t0 * angle) / sinA;
            const w1a = Math.sin((1 - t1) * angle) / sinA;
            const w1b = Math.sin(t1 * angle) / sinA;
            p.set(w0a * a.x + w0b * b.x, w0a * a.y + w0b * b.y, w0a * a.z + w0b * b.z).normalize();
            q.set(w1a * a.x + w1b * b.x, w1a * a.y + w1b * b.y, w1a * a.z + w1b * b.z).normalize();
          } else {
            p.copy(a).lerp(b, t0).normalize();
            q.copy(a).lerp(b, t1).normalize();
          }
          pos.push(p.x, p.y, p.z, q.x, q.y, q.z);
          dist.push(accKm + t0 * segKm, accKm + t1 * segKm);
          phase.push(cablePhase, cablePhase);
        }
        accKm += segKm;
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("aDist", new THREE.Float32BufferAttribute(dist, 1));
  geo.setAttribute("aPhase", new THREE.Float32BufferAttribute(phase, 1));
  return geo;
}

function buildGraticuleGeometry(): THREE.BufferGeometry {
  const pos: number[] = [];
  const r = GLOBE_RADIUS * 1.0012;
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();

  for (let lat = -60; lat <= 60; lat += 30) {
    for (let lon = -180; lon < 180; lon += 4) {
      latLonToVec3(lat, lon, r, a);
      latLonToVec3(lat, lon + 4, r, b);
      pos.push(a.x, a.y, a.z, b.x, b.y, b.z);
    }
  }
  for (let lon = -180; lon < 180; lon += 30) {
    for (let lat = -84; lat < 84; lat += 4) {
      latLonToVec3(lat, lon, r, a);
      latLonToVec3(lat + 4, lon, r, b);
      pos.push(a.x, a.y, a.z, b.x, b.y, b.z);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  return geo;
}

function buildGeodesicCircle(latDeg: number, lonDeg: number, radiusKm: number, altitude = 1.006): THREE.BufferGeometry {
  const angularRad = Math.min(Math.PI * 0.45, Math.max(0.014, radiusKm / EARTH_RADIUS_KM));
  const center = latLonToVec3(latDeg, lonDeg, 1);
  const up = Math.abs(center.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
  const tangent1 = new THREE.Vector3().crossVectors(up, center).normalize();
  const tangent2 = new THREE.Vector3().crossVectors(center, tangent1).normalize();

  const segments = 72;
  const pts: number[] = [];
  const cosA = Math.cos(angularRad);
  const sinA = Math.sin(angularRad);

  for (let i = 0; i <= segments; i += 1) {
    const theta = (i / segments) * Math.PI * 2;
    const ct = Math.cos(theta);
    const st = Math.sin(theta);
    const x = (center.x * cosA + (tangent1.x * ct + tangent2.x * st) * sinA) * altitude;
    const y = (center.y * cosA + (tangent1.y * ct + tangent2.y * st) * sinA) * altitude;
    const z = (center.z * cosA + (tangent1.z * ct + tangent2.z * st) * sinA) * altitude;
    pts.push(x, y, z);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
  return geo;
}

// ---------- Scene lifecycle handles ----------
let renderer: THREE.WebGLRenderer | null = null;
let scene: THREE.Scene | null = null;
let camera: THREE.PerspectiveCamera | null = null;
let controls: OrbitControls | null = null;
let resizeObserver: ResizeObserver | null = null;
let intersectionObserver: IntersectionObserver | null = null;
let isInViewport = true;
let isPageScrolling = false;
let scrollEndTimer = 0;
let onWindowScroll: (() => void) | null = null;
let rafId = 0;
let disposed = false;

let cableMat: THREE.ShaderMaterial | null = null;
let oceanMat: THREE.ShaderMaterial | null = null;
let routeMat: THREE.ShaderMaterial | null = null;
let meteorMat: THREE.ShaderMaterial | null = null;
let meteorLines: THREE.LineSegments | null = null;
let visitorDots: THREE.Points | null = null;
let anchorPoints: THREE.Points | null = null;
let routeLines: THREE.LineSegments | null = null;
let estimateGroup: THREE.Group | null = null;
let sonarRing: THREE.Line | null = null;
let gpsMesh: THREE.Mesh | null = null;
let routeRevealStart = 0;
let lastEstKey = "";

const cameraTweenState = { lat: 25, lon: 112, dist: props.compact ? 2.9 : 2.9 };
let flyTween: gsap.core.Tween | null = null;

function disposeObject(obj: THREE.Object3D | null) {
  if (!obj) return;
  obj.traverse((child) => {
    const mesh = child as THREE.Mesh;
    mesh.geometry?.dispose?.();
    if (Array.isArray(mesh.material)) {
      mesh.material.forEach((m) => m.dispose());
    } else {
      mesh.material?.dispose?.();
    }
  });
}

// Home hub coordinates (Shenzhen / Guangdong) & fallback showcase origins if D1 analytics are empty
const HUB_LAT = 22.54;
const HUB_LON = 114.06;
const FALLBACK_VISITOR_POINTS: VisitorGeoPoint[] = [
  { name: "Tokyo", value: [139.69, 35.68, 8] },
  { name: "Singapore", value: [103.82, 1.35, 6] },
  { name: "Los Angeles", value: [-118.24, 34.05, 5] },
  { name: "Frankfurt", value: [8.68, 50.11, 4] },
  { name: "Shanghai", value: [121.47, 31.23, 9] },
  { name: "Sydney", value: [151.21, -33.87, 3] },
];

function updateVisitorMeteorArcs() {
  if (!scene || !meteorMat) return;
  if (meteorLines) {
    scene.remove(meteorLines);
    meteorLines.geometry.dispose();
    meteorLines = null;
  }
  if (visitorDots) {
    scene.remove(visitorDots);
    visitorDots.geometry.dispose();
    (visitorDots.material as THREE.Material).dispose();
    visitorDots = null;
  }

  const rawPoints = props.visitorArcs.length ? props.visitorArcs : props.compact ? FALLBACK_VISITOR_POINTS : [];
  if (!rawPoints.length) return;

  const hubVec = latLonToVec3(HUB_LAT, HUB_LON, 1);
  const srcVec = new THREE.Vector3();
  const p = new THREE.Vector3();
  const q = new THREE.Vector3();

  const pos: number[] = [];
  const aU: number[] = [];
  const aPhase: number[] = [];
  const aSpeed: number[] = [];
  const dotPos: number[] = [];

  // Hub dot
  dotPos.push(hubVec.x * 1.012, hubVec.y * 1.012, hubVec.z * 1.012);

  const selected = rawPoints.slice(0, 12);
  selected.forEach((pt, idx) => {
    const [lon, lat] = pt.value;
    if (!Number.isFinite(lon) || !Number.isFinite(lat)) return;
    latLonToVec3(lat, lon, 1, srcVec);
    const angle = srcVec.angleTo(hubVec);
    if (angle < 0.03) return;

    dotPos.push(srcVec.x * 1.012, srcVec.y * 1.012, srcVec.z * 1.012);

    const steps = Math.max(14, Math.min(36, Math.ceil(angle / (3.2 * DEG))));
    const sinA = Math.sin(angle);
    const liftMax = Math.min(0.22, 0.045 + (angle / Math.PI) * 0.18);
    const phase = (idx * 0.273) % 1;
    const speed = 0.2 + (idx % 4) * 0.055;

    for (let s = 0; s < steps; s += 1) {
      const t0 = s / steps;
      const t1 = (s + 1) / steps;
      const r0 = GLOBE_RADIUS * (1.008 + Math.sin(t0 * Math.PI) * liftMax);
      const r1 = GLOBE_RADIUS * (1.008 + Math.sin(t1 * Math.PI) * liftMax);

      if (sinA > 1e-5) {
        const w0a = Math.sin((1 - t0) * angle) / sinA;
        const w0b = Math.sin(t0 * angle) / sinA;
        const w1a = Math.sin((1 - t1) * angle) / sinA;
        const w1b = Math.sin(t1 * angle) / sinA;
        p.set(w0a * srcVec.x + w0b * hubVec.x, w0a * srcVec.y + w0b * hubVec.y, w0a * srcVec.z + w0b * hubVec.z)
          .normalize()
          .multiplyScalar(r0);
        q.set(w1a * srcVec.x + w1b * hubVec.x, w1a * srcVec.y + w1b * hubVec.y, w1a * srcVec.z + w1b * hubVec.z)
          .normalize()
          .multiplyScalar(r1);
      } else {
        p.copy(srcVec).lerp(hubVec, t0).normalize().multiplyScalar(r0);
        q.copy(srcVec).lerp(hubVec, t1).normalize().multiplyScalar(r1);
      }

      pos.push(p.x, p.y, p.z, q.x, q.y, q.z);
      aU.push(t0, t1);
      aPhase.push(phase, phase);
      aSpeed.push(speed, speed);
    }
  });

  if (pos.length) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute("aU", new THREE.Float32BufferAttribute(aU, 1));
    geo.setAttribute("aPhase", new THREE.Float32BufferAttribute(aPhase, 1));
    geo.setAttribute("aSpeed", new THREE.Float32BufferAttribute(aSpeed, 1));
    meteorLines = new THREE.LineSegments(geo, meteorMat);
    meteorLines.renderOrder = 4;
    scene.add(meteorLines);
  }

  if (dotPos.length) {
    const dGeo = new THREE.BufferGeometry();
    dGeo.setAttribute("position", new THREE.Float32BufferAttribute(dotPos, 3));
    const dMat = new THREE.PointsMaterial({
      size: props.compact ? 0.042 : 0.036,
      color: "#5eead4",
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    visitorDots = new THREE.Points(dGeo, dMat);
    visitorDots.renderOrder = 5;
    scene.add(visitorDots);
  }
}

function updateAnchorDots() {
  if (!scene) return;
  if (anchorPoints) {
    scene.remove(anchorPoints);
    anchorPoints.geometry.dispose();
    (anchorPoints.material as THREE.Material).dispose();
    anchorPoints = null;
  }
  if (!props.measurements.length) return;

  const positions: number[] = [];
  const colors: number[] = [];
  const v = new THREE.Vector3();
  const cIdle = new THREE.Color("#94a3b8");
  const cProbing = new THREE.Color("#fbbf24");
  const cDone = new THREE.Color("#60a5fa");
  const cFailed = new THREE.Color("#334155");

  for (const m of props.measurements) {
    latLonToVec3(m.anchor.lat, m.anchor.lon, GLOBE_RADIUS * 1.007, v);
    positions.push(v.x, v.y, v.z);
    const col =
      m.status === "done" ? cDone : m.status === "probing" ? cProbing : m.status === "failed" ? cFailed : cIdle;
    colors.push(col.r, col.g, col.b);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));

  const mat = new THREE.PointsMaterial({
    size: props.compact ? 0.025 : 0.036,
    vertexColors: true,
    transparent: true,
    opacity: 0.95,
    sizeAttenuation: true,
  });

  anchorPoints = new THREE.Points(geo, mat);
  scene.add(anchorPoints);
}

function updateProbeRoutes() {
  if (!scene) return;
  if (routeLines) {
    scene.remove(routeLines);
    routeLines.geometry.dispose();
    routeLines = null;
  }
  const est = props.estimate;
  if (!est) return;

  const valid = props.measurements
    .filter((m): m is ProbeMeasurement & { rttMs: number } => m.status === "done" && m.rttMs !== null)
    .sort((a, b) => a.rttMs - b.rttMs)
    .slice(0, 12);

  if (!valid.length) return;

  const pos: number[] = [];
  const aU: number[] = [];
  const aLen: number[] = [];
  const aPeriod: number[] = [];
  const aSeed: number[] = [];
  const aOrder: number[] = [];

  const startV = latLonToVec3(est.lat, est.lon, 1);
  const endV = new THREE.Vector3();
  const p = new THREE.Vector3();
  const q = new THREE.Vector3();

  valid.forEach((m, idx) => {
    latLonToVec3(m.anchor.lat, m.anchor.lon, 1, endV);
    const angle = startV.angleTo(endV);
    if (angle < 1e-4) return;
    const km = angle * EARTH_RADIUS_KM;
    const steps = Math.max(12, Math.ceil(angle / MAX_STEP_RAD));
    const sinA = Math.sin(angle);
    const period = Math.max(0.8, m.rttMs * 0.028);
    const seed = (idx * 0.37) % 1;
    const order = idx / Math.max(1, valid.length - 1);
    const liftMax = Math.min(0.06, 0.012 + (angle / Math.PI) * 0.045);

    for (let s = 0; s < steps; s += 1) {
      const t0 = s / steps;
      const t1 = (s + 1) / steps;
      const r0 = GLOBE_RADIUS * (1.005 + Math.sin(t0 * Math.PI) * liftMax);
      const r1 = GLOBE_RADIUS * (1.005 + Math.sin(t1 * Math.PI) * liftMax);

      if (sinA > 1e-5) {
        const w0a = Math.sin((1 - t0) * angle) / sinA;
        const w0b = Math.sin(t0 * angle) / sinA;
        const w1a = Math.sin((1 - t1) * angle) / sinA;
        const w1b = Math.sin(t1 * angle) / sinA;
        p.set(w0a * startV.x + w0b * endV.x, w0a * startV.y + w0b * endV.y, w0a * startV.z + w0b * endV.z)
          .normalize()
          .multiplyScalar(r0);
        q.set(w1a * startV.x + w1b * endV.x, w1a * startV.y + w1b * endV.y, w1a * startV.z + w1b * endV.z)
          .normalize()
          .multiplyScalar(r1);
      } else {
        p.copy(startV).lerp(endV, t0).normalize().multiplyScalar(r0);
        q.copy(startV).lerp(endV, t1).normalize().multiplyScalar(r1);
      }

      pos.push(p.x, p.y, p.z, q.x, q.y, q.z);
      aU.push(t0, t1);
      aLen.push(km, km);
      aPeriod.push(period, period);
      aSeed.push(seed, seed);
      aOrder.push(order, order);
    }
  });

  if (!pos.length || !routeMat) return;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("aU", new THREE.Float32BufferAttribute(aU, 1));
  geo.setAttribute("aLen", new THREE.Float32BufferAttribute(aLen, 1));
  geo.setAttribute("aPeriod", new THREE.Float32BufferAttribute(aPeriod, 1));
  geo.setAttribute("aSeed", new THREE.Float32BufferAttribute(aSeed, 1));
  geo.setAttribute("aOrder", new THREE.Float32BufferAttribute(aOrder, 1));

  routeLines = new THREE.LineSegments(geo, routeMat);
  scene.add(routeLines);
}

function updateEstimateVisuals() {
  if (!scene) return;
  if (estimateGroup) {
    scene.remove(estimateGroup);
    disposeObject(estimateGroup);
    estimateGroup = null;
    sonarRing = null;
  }

  const est = props.estimate;
  if (!est) {
    lastEstKey = "";
    updateProbeRoutes();
    return;
  }

  estimateGroup = new THREE.Group();

  // Core glowing emerald beacon
  const beaconGeo = new THREE.SphereGeometry(0.017, 16, 16);
  const beaconMat = new THREE.MeshBasicMaterial({ color: "#34d399" });
  const beacon = new THREE.Mesh(beaconGeo, beaconMat);
  latLonToVec3(est.lat, est.lon, GLOBE_RADIUS * 1.01, beacon.position);
  estimateGroup.add(beacon);

  // Outer uncertainty ring on the curved sphere
  const ringGeo = buildGeodesicCircle(est.lat, est.lon, est.uncertaintyKm, GLOBE_RADIUS * 1.008);
  const ringMat = new THREE.LineBasicMaterial({
    color: "#34d399",
    transparent: true,
    opacity: 0.78,
  });
  estimateGroup.add(new THREE.Line(ringGeo, ringMat));

  // Animated sonar ring
  const sonarGeo = buildGeodesicCircle(est.lat, est.lon, Math.max(240, est.uncertaintyKm * 1.35), GLOBE_RADIUS * 1.009);
  const sonarMat = new THREE.LineBasicMaterial({
    color: "#6ee7b7",
    transparent: true,
    opacity: 0.65,
  });
  sonarRing = new THREE.Line(sonarGeo, sonarMat);
  estimateGroup.add(sonarRing);

  scene.add(estimateGroup);
  updateProbeRoutes();

  const estKey = `${est.lat.toFixed(1)},${est.lon.toFixed(1)}`;
  if (estKey !== lastEstKey) {
    lastEstKey = estKey;
    routeRevealStart = performance.now() / 1000;
    flyTo(est.lat, est.lon, props.compact ? 2.58 : 2.55);
  }
}

function updateGpsPin() {
  if (!scene) return;
  if (gpsMesh) {
    scene.remove(gpsMesh);
    gpsMesh.geometry.dispose();
    (gpsMesh.material as THREE.Material).dispose();
    gpsMesh = null;
  }
  if (!props.gpsCoord) return;
  const geo = new THREE.SphereGeometry(0.015, 16, 16);
  const mat = new THREE.MeshBasicMaterial({ color: "#f43f5e" });
  gpsMesh = new THREE.Mesh(geo, mat);
  latLonToVec3(props.gpsCoord.lat, props.gpsCoord.lon, GLOBE_RADIUS * 1.012, gpsMesh.position);
  scene.add(gpsMesh);
}

function flyTo(lat: number, lon: number, targetDist = 2.55) {
  if (!camera || !controls) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const currentPos = camera.position.clone();
  const currentDist = currentPos.length();
  const currentUnit = currentPos.normalize();
  const curLat = Math.asin(Math.max(-1, Math.min(1, currentUnit.y))) / DEG;
  const curLon = Math.atan2(currentUnit.z, -currentUnit.x) / DEG - 180;
  const normCurLon = ((((curLon + 180) % 360) + 360) % 360) - 180;

  let dLon = lon - normCurLon;
  if (dLon > 180) dLon -= 360;
  if (dLon < -180) dLon += 360;

  cameraTweenState.lat = curLat;
  cameraTweenState.lon = normCurLon;
  cameraTweenState.dist = currentDist;

  flyTween?.kill();
  if (reduce) {
    latLonToVec3(lat, lon, targetDist, camera.position);
    controls.update();
    return;
  }

  flyTween = gsap.to(cameraTweenState, {
    lat: Math.max(-70, Math.min(70, lat)),
    lon: normCurLon + dLon,
    dist: targetDist,
    duration: 1.25,
    ease: "power3.out",
    onUpdate: () => {
      if (!camera || !controls) return;
      latLonToVec3(cameraTweenState.lat, cameraTweenState.lon, cameraTweenState.dist, camera.position);
      controls.update();
    },
  });
}

defineExpose({ flyTo });

onMounted(() => {
  const el = containerRef.value;
  if (!el) return;
  disposed = false;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, props.compact ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.domElement.style.display = "block";
  renderer.domElement.style.width = "100%";
  renderer.domElement.style.height = "100%";
  renderer.domElement.style.touchAction = props.compact ? "pan-y" : "none";
  el.appendChild(renderer.domElement);

  scene = new THREE.Scene();
  scene.background = null;

  const startDist = props.compact ? 2.92 : 2.95;
  camera = new THREE.PerspectiveCamera(42, 1, 0.1, 20);
  latLonToVec3(26, 114, startDist, camera.position);
  camera.lookAt(0, 0, 0);

  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.enablePan = false;
  controls.enableZoom = !props.compact;
  controls.enableRotate = !props.compact;
  controls.minDistance = 1.45;
  controls.maxDistance = 4.6;
  controls.minPolarAngle = THREE.MathUtils.degToRad(12);
  controls.maxPolarAngle = THREE.MathUtils.degToRad(168);
  controls.autoRotate = props.autoRotate && !reduceMotion;
  controls.autoRotateSpeed = props.compact ? 0.55 : 0.28;
  controls.target.set(0, 0, 0);
  controls.addEventListener("start", () => {
    flyTween?.kill();
  });

  // 1x1 black fallback textures until land.png and lights.jpg finish loading
  const fallbackTex = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
  fallbackTex.needsUpdate = true;

  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  oceanMat = new THREE.ShaderMaterial({
    vertexShader: oceanVert,
    fragmentShader: oceanFrag,
    uniforms: {
      uLand: { value: fallbackTex },
      uColor: { value: new THREE.Color("#161b22") },
      uLandColor: { value: new THREE.Color("#2f343c") },
      uCoastColor: { value: new THREE.Color("#738091") },
      uCoastOpacity: { value: 0.72 },
      uRimColor: { value: new THREE.Color("#8abbff") },
      uShade: { value: 0.35 },
      uRim: { value: 0.14 },
      uLights: { value: fallbackTex },
      uLightsColor: { value: new THREE.Color("#cfe0ff") },
      uLightsStrength: { value: 0.88 },
      uLightsByDay: { value: 0.32 },
      uDayBoost: { value: 0.2 },
      uSunDir: { value: subsolarDirection(new Date()) },
    },
  });

  const sphereGeo = new THREE.SphereGeometry(GLOBE_RADIUS, props.compact ? 48 : 72, props.compact ? 32 : 48);
  const earthMesh = new THREE.Mesh(sphereGeo, oceanMat);
  scene.add(earthMesh);

  // Atmospheric Fresnel glow shell
  const atmoSize = 1.085;
  const atmoGeo = new THREE.SphereGeometry(GLOBE_RADIUS * atmoSize, props.compact ? 32 : 48, props.compact ? 24 : 32);
  const atmoMat = new THREE.ShaderMaterial({
    vertexShader: atmoVert,
    fragmentShader: atmoFrag,
    uniforms: {
      uColor: { value: new THREE.Color("#8abbff") },
      uIntensity: { value: 0.22 },
      uFalloff: { value: 4.8 },
      uSize: { value: GLOBE_RADIUS * atmoSize },
      uRadius: { value: GLOBE_RADIUS },
    },
    transparent: true,
    depthWrite: false,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
  });
  scene.add(new THREE.Mesh(atmoGeo, atmoMat));

  // Subtle lat/lon graticule
  const graticuleGeo = buildGraticuleGeometry();
  const graticuleMat = new THREE.LineBasicMaterial({
    color: "#ffffff",
    transparent: true,
    opacity: 0.04,
  });
  scene.add(new THREE.LineSegments(graticuleGeo, graticuleMat));

  // Load real land.png + NASA Black Marble lights.jpg
  const texLoader = new THREE.TextureLoader();
  texLoader.load(`${import.meta.env.BASE_URL}roughly-here/data/land.png`, (tex) => {
    if (disposed || !oceanMat) {
      tex.dispose();
      return;
    }
    tex.colorSpace = THREE.NoColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.anisotropy = maxAniso;
    oceanMat.uniforms.uLand.value = tex;
  });

  texLoader.load(`${import.meta.env.BASE_URL}roughly-here/data/lights.jpg`, (tex) => {
    if (disposed || !oceanMat) {
      tex.dispose();
      return;
    }
    tex.colorSpace = THREE.NoColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.anisotropy = maxAniso;
    oceanMat.uniforms.uLights.value = tex;
  });

  // Load 293 real OpenStreetMap submarine fiber cables with GLSL travelling optical pulses
  cableMat = new THREE.ShaderMaterial({
    vertexShader: cableVert,
    fragmentShader: cableFrag,
    uniforms: {
      uRadius: { value: GLOBE_RADIUS * 1.003 },
      uLineColor: { value: new THREE.Color("#4b6482") },
      uPulseColor: { value: new THREE.Color("#9fb8d6") },
      uLineOpacity: { value: 0.14 },
      uPulseBrightness: { value: 0.42 },
      uPulseLength: { value: 520.0 },
      uSpacing: { value: reduceMotion ? 0.0 : 9500.0 },
      uShift: { value: 0.0 },
      uVariation: { value: 0.3 },
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  fetchCablesOnce().then((cables) => {
    if (disposed || !scene || !cableMat || !cables.length) return;
    const cableGeo = buildCableGeometry(cables, props.compact ? COMPACT_STEP_RAD : MAX_STEP_RAD);
    const cableSegments = new THREE.LineSegments(cableGeo, cableMat);
    scene.add(cableSegments);
  });

  // Probe route arcs shader material
  routeMat = new THREE.ShaderMaterial({
    vertexShader: routeVert,
    fragmentShader: routeFrag,
    uniforms: {
      uColor: { value: new THREE.Color("#60a5fa") },
      uTime: { value: 0 },
      uReveal: { value: 1 },
      uAnimate: { value: reduceMotion ? 0 : 1 },
    },
    transparent: true,
    depthWrite: false,
  });

  // Visitor meteor arcs shader material
  meteorMat = new THREE.ShaderMaterial({
    vertexShader: meteorVert,
    fragmentShader: meteorFrag,
    uniforms: {
      uTime: { value: 0 },
      uTrailColor: { value: new THREE.Color("#6c88ff") },
      uHeadColor: { value: new THREE.Color("#5eead4") },
      uAnimate: { value: reduceMotion ? 0 : 1 },
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  updateAnchorDots();
  updateEstimateVisuals();
  updateGpsPin();
  updateVisitorMeteorArcs();

  // Resize handling
  const updateSize = () => {
    if (!el || !renderer || !camera) return;
    const w = Math.max(120, el.clientWidth);
    const h = Math.max(120, el.clientHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  updateSize();
  resizeObserver = new ResizeObserver(updateSize);
  resizeObserver.observe(el);

  // Pause WebGL rendering when scrolled out of view so scrolling stays locked at 60/120fps
  if (typeof IntersectionObserver !== "undefined") {
    intersectionObserver = new IntersectionObserver(
      (entries) => {
        isInViewport = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.01 },
    );
    intersectionObserver.observe(el);
  }

  onWindowScroll = () => {
    isPageScrolling = true;
    window.clearTimeout(scrollEndTimer);
    scrollEndTimer = window.setTimeout(() => {
      isPageScrolling = false;
    }, 100);
  };
  window.addEventListener("scroll", onWindowScroll, { passive: true });

  // Render loop
  let prevMs = performance.now();
  let lastRenderMs = 0;
  let lastSunUpdate = 0;

  const animate = (nowMs: number) => {
    if (disposed) return;
    rafId = requestAnimationFrame(animate);
    if (document.hidden || !isInViewport) return;

    // While actively scrolling the page, throttle compact WebGL redraws to avoid GPU contention
    if (isPageScrolling && props.compact && nowMs - lastRenderMs < 50) return;
    lastRenderMs = nowMs;

    const dt = Math.min(0.05, (nowMs - prevMs) / 1000);
    prevMs = nowMs;
    const tSec = nowMs / 1000;

    if (nowMs - lastSunUpdate > 60000 && oceanMat) {
      subsolarDirection(new Date(), oceanMat.uniforms.uSunDir.value as THREE.Vector3);
      lastSunUpdate = nowMs;
    }

    if (cableMat && !reduceMotion) {
      const spacing = cableMat.uniforms.uSpacing.value as number;
      if (spacing > 0) {
        cableMat.uniforms.uShift.value = ((cableMat.uniforms.uShift.value as number) + (950 * dt) / spacing) % 1;
      }
    }

    if (routeMat) {
      routeMat.uniforms.uTime.value = tSec;
      routeMat.uniforms.uReveal.value = Math.min(1, (tSec - routeRevealStart) / 1.8);
    }

    if (meteorMat) {
      meteorMat.uniforms.uTime.value = tSec;
    }

    if (sonarRing && !reduceMotion) {
      const pulse = (tSec * 0.55) % 1;
      const mat = sonarRing.material as THREE.LineBasicMaterial;
      mat.opacity = (1 - pulse) * 0.72;
      const s = 0.996 + pulse * 0.015;
      sonarRing.scale.setScalar(s);
    }

    controls?.update();
    if (renderer && scene && camera) {
      renderer.render(scene, camera);
    }
  };

  rafId = requestAnimationFrame(animate);
});

watch(
  () => props.autoRotate,
  (val) => {
    if (controls) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      controls.autoRotate = Boolean(val) && !reduce;
    }
  },
);

watch(
  () => props.measurements,
  () => {
    updateAnchorDots();
    if (props.estimate) updateProbeRoutes();
  },
  { deep: true },
);

watch(
  () => props.estimate,
  () => {
    updateEstimateVisuals();
  },
  { deep: true },
);

watch(
  () => props.gpsCoord,
  () => {
    updateGpsPin();
  },
  { deep: true },
);

watch(
  () => props.visitorArcs,
  () => {
    updateVisitorMeteorArcs();
  },
  { deep: true },
);

onUnmounted(() => {
  disposed = true;
  cancelAnimationFrame(rafId);
  flyTween?.kill();
  resizeObserver?.disconnect();
  intersectionObserver?.disconnect();
  if (onWindowScroll) {
    window.removeEventListener("scroll", onWindowScroll);
    onWindowScroll = null;
  }
  window.clearTimeout(scrollEndTimer);
  controls?.dispose();
  if (scene) {
    scene.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      mesh.geometry?.dispose?.();
      if (Array.isArray(mesh.material)) {
        mesh.material.forEach((m) => m.dispose());
      } else {
        const m = mesh.material as THREE.ShaderMaterial | undefined;
        if (m?.uniforms) {
          Object.values(m.uniforms).forEach((u) => {
            const val = u?.value as THREE.Texture | undefined;
            if (val && typeof val.dispose === "function" && val.isTexture) {
              val.dispose();
            }
          });
        }
        m?.dispose?.();
      }
    });
  }
  renderer?.dispose();
  renderer?.domElement?.remove();
  renderer = null;
  scene = null;
  camera = null;
  controls = null;
  oceanMat = null;
  cableMat = null;
  routeMat = null;
  meteorMat = null;
  meteorLines = null;
  visitorDots = null;
});
</script>

<template>
  <div ref="containerRef" class="webgl-globe-host" :class="{ compact }" />
</template>

<style scoped>
.webgl-globe-host {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 360px;
  border-radius: var(--radius-sm);
  overflow: hidden;
  background: transparent;
  contain: strict;
  transform: translateZ(0);
  cursor: grab;
}

.webgl-globe-host:active {
  cursor: grabbing;
}

.webgl-globe-host.compact {
  min-height: 158px;
  height: 158px;
  background: transparent;
  cursor: pointer;
  filter: drop-shadow(0 12px 22px rgba(15, 23, 42, 0.16));
}
</style>
