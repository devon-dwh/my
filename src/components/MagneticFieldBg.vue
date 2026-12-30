<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from "vue";
import { playRipple } from "../composables/useSound";
import { useTheme } from "../composables/useTheme";

const props = withDefaults(
  defineProps<{
    paused?: boolean;
  }>(),
  {
    paused: false,
  },
);

const canvasRef = ref<HTMLCanvasElement | null>(null);
const fallbackCss = ref(false);
const { theme } = useTheme();

const VERT_SRC = `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision highp float;

uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uMouseActive;
uniform float uLight;
uniform vec3 uRipple0;
uniform vec3 uRipple1;
uniform vec3 uRipple2;

float rippleWave(vec2 p, vec3 rip, out vec2 push) {
  push = vec2(0.0);
  if (rip.z <= 0.0 || rip.z > 1.65) return 0.0;
  vec2 d = p - rip.xy;
  float dist = length(d);
  float radius = rip.z * 540.0;
  float band = exp(-pow((dist - radius) / 48.0, 2.0));
  float decay = (1.0 - smoothstep(0.0, 1.65, rip.z));
  float energy = band * decay;
  if (dist > 0.001) {
    push = (d / dist) * energy * 9.5;
  }
  return energy;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);

  // Base editorial stage backdrop with soft top radial luminance
  vec3 bgDarkCenter = vec3(0.068, 0.078, 0.105);
  vec3 bgDarkEdge = vec3(0.031, 0.035, 0.043);
  vec3 bgLightCenter = vec3(1.0, 1.0, 1.0);
  vec3 bgLightEdge = vec3(0.961, 0.965, 0.973);

  float topDist = length((uv - vec2(0.5, 1.0)) * vec2(1.0, 1.25));
  float stageT = smoothstep(0.0, 1.05, topDist);
  vec3 bg = mix(
    mix(bgDarkCenter, bgDarkEdge, stageT),
    mix(bgLightCenter, bgLightEdge, stageT),
    uLight
  );

  // Magnetic field displacement around spring-damped pointer
  vec2 toMouse = p - uMouse;
  float mDist = length(toMouse);
  float mField = exp(-(mDist * mDist) / 36000.0) * uMouseActive;
  vec2 mDir = mDist > 0.001 ? toMouse / mDist : vec2(0.0);

  // Sum up to 3 active click shockwave ripples
  vec2 rPush0, rPush1, rPush2;
  float rE0 = rippleWave(p, uRipple0, rPush0);
  float rE1 = rippleWave(p, uRipple1, rPush1);
  float rE2 = rippleWave(p, uRipple2, rPush2);
  float rippleEnergy = clamp(rE0 + rE1 + rE2, 0.0, 1.2);
  vec2 ripplePush = rPush0 + rPush1 + rPush2;

  // Subtle slow ambient magnetic breathing wave
  vec2 breath = vec2(
    sin(p.y * 0.0045 + uTime * 0.45),
    cos(p.x * 0.0045 - uTime * 0.38)
  ) * 1.4;

  // Warp sampling grid by magnetic pull + ripple push
  vec2 warped = p - mDir * (mField * 11.0) - ripplePush + breath;

  float spacing = 28.0;
  vec2 cell = fract(warped / spacing) - 0.5;
  float dotDist = length(cell * spacing);

  // Dot radius expands subtly under magnetic focus or passing ripple
  float dotRadius = 1.05 + mField * 0.85 + rippleEnergy * 0.95;
  float dotMask = 1.0 - smoothstep(dotRadius - 0.45, dotRadius + 0.45, dotDist);

  // Gentle vignette so dots stay refined and never noisy at far corners
  float vig = 1.0 - smoothstep(0.28, 1.08, length((uv - vec2(0.5, 0.72)) * vec2(1.0, 1.15)));
  float baseAlpha = mix(0.085, 0.095, uLight) * (0.28 + 0.72 * vig);

  vec3 dotNeutral = mix(vec3(0.84, 0.87, 0.95), vec3(0.08, 0.1, 0.15), uLight);
  vec3 accent = mix(vec3(0.424, 0.533, 1.0), vec3(0.184, 0.333, 1.0), uLight);

  float excite = clamp(mField * 1.15 + rippleEnergy * 1.25, 0.0, 1.0);
  vec3 dotCol = mix(dotNeutral, accent, excite);
  float dotAlpha = clamp(baseAlpha + excite * mix(0.44, 0.36, uLight), 0.0, 0.72);

  // Very subtle atmospheric cursor aura
  float aura = exp(-(mDist * mDist) / 72000.0) * uMouseActive * mix(0.065, 0.04, uLight);
  vec3 col = bg + accent * aura;
  col = mix(col, dotCol, dotMask * dotAlpha);

  // Faint ripple crest sheen
  col += accent * rippleEnergy * mix(0.035, 0.025, uLight);

  gl_FragColor = vec4(col, 1.0);
}
`;

let gl: WebGLRenderingContext | null = null;
let program: WebGLProgram | null = null;
let buffer: WebGLBuffer | null = null;
let rafId = 0;
let disposed = false;

const pointerTarget = { x: -999, y: -999, active: 0 };
const pointerSmooth = { x: -999, y: -999, active: 0 };
let themeTarget = theme.value === "light" ? 1 : 0;
let themeSmooth = themeTarget;

interface RippleState {
  x: number;
  y: number;
  age: number;
}
const ripples: [RippleState, RippleState, RippleState] = [
  { x: 0, y: 0, age: 99 },
  { x: 0, y: 0, age: 99 },
  { x: 0, y: 0, age: 99 },
];
let rippleSlot = 0;
let scrolling = false;
let scrollTimer = 0;

let uResLoc: WebGLUniformLocation | null = null;
let uTimeLoc: WebGLUniformLocation | null = null;
let uMouseLoc: WebGLUniformLocation | null = null;
let uMouseActiveLoc: WebGLUniformLocation | null = null;
let uLightLoc: WebGLUniformLocation | null = null;
let uRippleLocs: Array<WebGLUniformLocation | null> = [];

watch(theme, (next) => {
  themeTarget = next === "light" ? 1 : 0;
});

const compileShader = (ctx: WebGLRenderingContext, type: number, src: string): WebGLShader | null => {
  const s = ctx.createShader(type);
  if (!s) return null;
  ctx.shaderSource(s, src);
  ctx.compileShader(s);
  if (!ctx.getShaderParameter(s, ctx.COMPILE_STATUS)) {
    ctx.deleteShader(s);
    return null;
  }
  return s;
};

const onPointerMove = (ev: PointerEvent) => {
  pointerTarget.x = ev.clientX;
  pointerTarget.y = ev.clientY;
  pointerTarget.active = 1;
};

const onPointerLeave = () => {
  pointerTarget.active = 0;
};

const onPointerDown = (ev: PointerEvent) => {
  if (props.paused) return;
  const target = ev.target as HTMLElement | null;
  // Spawn magnetic ripple on clicks; only play soft ripple sound on non-control canvas clicks
  const slot = ripples[rippleSlot];
  slot.x = ev.clientX;
  slot.y = ev.clientY;
  slot.age = 0.001;
  rippleSlot = (rippleSlot + 1) % 3;

  const isInteractive = Boolean(target?.closest("a, button, input, textarea, select, [role='dialog']"));
  if (!isInteractive) {
    playRipple();
  }
};

const onScroll = () => {
  scrolling = true;
  window.clearTimeout(scrollTimer);
  scrollTimer = window.setTimeout(() => {
    scrolling = false;
  }, 110);
};

onMounted(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canvas = canvasRef.value;
  if (reduce || !canvas) {
    fallbackCss.value = true;
    return;
  }

  gl = canvas.getContext("webgl", {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "low-power",
    preserveDrawingBuffer: false,
  });

  if (!gl) {
    fallbackCss.value = true;
    return;
  }

  const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
  if (!vs || !fs) {
    fallbackCss.value = true;
    return;
  }

  program = gl.createProgram();
  if (!program) {
    fallbackCss.value = true;
    return;
  }
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    fallbackCss.value = true;
    return;
  }

  gl.useProgram(program);
  buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW,
  );

  const posLoc = gl.getAttribLocation(program, "aPos");
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  uResLoc = gl.getUniformLocation(program, "uRes");
  uTimeLoc = gl.getUniformLocation(program, "uTime");
  uMouseLoc = gl.getUniformLocation(program, "uMouse");
  uMouseActiveLoc = gl.getUniformLocation(program, "uMouseActive");
  uLightLoc = gl.getUniformLocation(program, "uLight");
  uRippleLocs = [
    gl.getUniformLocation(program, "uRipple0"),
    gl.getUniformLocation(program, "uRipple1"),
    gl.getUniformLocation(program, "uRipple2"),
  ];

  const resize = () => {
    if (!canvas || !gl) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.max(1, Math.round(window.innerWidth * dpr));
    const h = Math.max(1, Math.round(window.innerHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  };
  resize();

  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("pointerleave", onPointerLeave, { passive: true });
  window.addEventListener("pointerdown", onPointerDown, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });

  let prevMs = performance.now();
  let lastDrawMs = 0;

  const render = (nowMs: number) => {
    if (disposed) return;
    rafId = requestAnimationFrame(render);
    if (document.hidden || props.paused || !gl || !canvas) return;

    // Yield GPU bandwidth while scrolling; run 60fps when pointer/ripple active, 30fps ambient idle
    const hasRipple = ripples.some((r) => r.age > 0 && r.age < 1.65);
    const isInteractive = pointerSmooth.active > 0.02 || hasRipple || Math.abs(themeTarget - themeSmooth) > 0.01;
    const minFrameMs = scrolling ? 48 : isInteractive ? 15 : 32;
    if (nowMs - lastDrawMs < minFrameMs) return;
    lastDrawMs = nowMs;

    const dt = Math.min(0.05, (nowMs - prevMs) / 1000);
    prevMs = nowMs;

    const dpr = canvas.width / Math.max(1, window.innerWidth);
    const lerpRate = 1 - Math.exp(-dt * 11);
    if (pointerSmooth.x < -500 && pointerTarget.x > -500) {
      pointerSmooth.x = pointerTarget.x;
      pointerSmooth.y = pointerTarget.y;
    } else {
      pointerSmooth.x += (pointerTarget.x - pointerSmooth.x) * lerpRate;
      pointerSmooth.y += (pointerTarget.y - pointerSmooth.y) * lerpRate;
    }
    pointerSmooth.active += (pointerTarget.active - pointerSmooth.active) * (1 - Math.exp(-dt * 6));
    themeSmooth += (themeTarget - themeSmooth) * (1 - Math.exp(-dt * 10));

    for (const r of ripples) {
      if (r.age < 2) r.age += dt;
    }

    gl.uniform2f(uResLoc, canvas.width, canvas.height);
    gl.uniform1f(uTimeLoc, nowMs * 0.001);
    gl.uniform2f(uMouseLoc, pointerSmooth.x * dpr, pointerSmooth.y * dpr);
    gl.uniform1f(uMouseActiveLoc, pointerSmooth.active);
    gl.uniform1f(uLightLoc, themeSmooth);
    for (let i = 0; i < 3; i += 1) {
      gl.uniform3f(uRippleLocs[i], ripples[i].x * dpr, ripples[i].y * dpr, ripples[i].age);
    }

    gl.drawArrays(gl.TRIANGLES, 0, 6);
  };

  rafId = requestAnimationFrame(render);

  onUnmounted(() => {
    window.removeEventListener("resize", resize);
  });
});

onUnmounted(() => {
  disposed = true;
  cancelAnimationFrame(rafId);
  window.clearTimeout(scrollTimer);
  window.removeEventListener("pointermove", onPointerMove);
  window.removeEventListener("pointerleave", onPointerLeave);
  window.removeEventListener("pointerdown", onPointerDown);
  window.removeEventListener("scroll", onScroll);
  if (gl) {
    if (buffer) gl.deleteBuffer(buffer);
    if (program) gl.deleteProgram(program);
  }
  gl = null;
  program = null;
  buffer = null;
});
</script>

<template>
  <div v-if="fallbackCss" class="bg-dots-fallback" aria-hidden="true" />
  <canvas v-else ref="canvasRef" class="magnetic-bg-canvas" aria-hidden="true" />
</template>

<style scoped>
.magnetic-bg-canvas,
.bg-dots-fallback {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
  transform: translateZ(0);
  contain: strict;
}

.bg-dots-fallback {
  background-image:
    radial-gradient(var(--dot-color) 1px, transparent 1px),
    var(--bg-stage);
  background-size: 26px 26px, 100% 100%;
}
</style>
