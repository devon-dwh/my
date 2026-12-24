<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import { useTheme } from "../composables/useTheme";

const canvasRef = ref<HTMLCanvasElement | null>(null);
const { theme } = useTheme();

let rafId = 0;
let pointerX = -1;

const onPointerMove = (event: PointerEvent) => {
  const canvas = canvasRef.value;
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  pointerX = event.clientX - rect.left;
};

const onPointerLeave = () => {
  pointerX = -1;
};

onMounted(() => {
  const canvas = canvasRef.value;
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 36;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height || 36;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
  };

  resize();
  window.addEventListener("resize", resize);

  const start = performance.now();
  const draw = (now: number) => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const isDark = theme.value === "dark";
    const midY = Math.round(height / 2) + 0.5;

    // Base hairline
    ctx.strokeStyle = isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(10, 11, 13, 0.1)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, midY);
    ctx.lineTo(width, midY);
    ctx.stroke();

    // Subtle ticks
    const step = 48;
    ctx.strokeStyle = isDark ? "rgba(255, 255, 255, 0.14)" : "rgba(10, 11, 13, 0.12)";
    for (let x = 0; x <= width; x += step) {
      const dist = pointerX >= 0 ? Math.abs(x - pointerX) : 999;
      const lift = dist < 110 ? (1 - dist / 110) * 6 : 0;
      ctx.beginPath();
      ctx.moveTo(x + 0.5, midY - 3 - lift);
      ctx.lineTo(x + 0.5, midY + 3 + lift);
      ctx.stroke();
    }

    if (!reduced && width > 0) {
      const cycle = 5200;
      const t = ((now - start) % cycle) / cycle;
      const pulseX = t * (width + 260) - 130;

      // Cobalt-to-rose traveling signal tail (inspired by mer3y signal baseline)
      const tailLen = 170;
      const grad = ctx.createLinearGradient(pulseX - tailLen, midY, pulseX + 10, midY);
      grad.addColorStop(0, "rgba(47, 85, 255, 0)");
      grad.addColorStop(0.55, isDark ? "rgba(255, 107, 148, 0.55)" : "rgba(194, 37, 92, 0.45)");
      grad.addColorStop(0.92, isDark ? "rgba(108, 136, 255, 0.95)" : "rgba(47, 85, 255, 0.95)");
      grad.addColorStop(1, "rgba(47, 85, 255, 0)");

      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(Math.max(0, pulseX - tailLen), midY);
      ctx.lineTo(Math.min(width, pulseX + 10), midY);
      ctx.stroke();

      // Lead node dot
      if (pulseX >= 0 && pulseX <= width) {
        ctx.fillStyle = isDark ? "#8aa2ff" : "#2f55ff";
        ctx.beginPath();
        ctx.arc(pulseX, midY, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Interactive pointer highlight
    if (pointerX >= 0 && pointerX <= width) {
      const pGrad = ctx.createRadialGradient(pointerX, midY, 0, pointerX, midY, 80);
      pGrad.addColorStop(0, isDark ? "rgba(108, 136, 255, 0.55)" : "rgba(47, 85, 255, 0.42)");
      pGrad.addColorStop(1, "rgba(47, 85, 255, 0)");
      ctx.strokeStyle = pGrad;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(Math.max(0, pointerX - 80), midY);
      ctx.lineTo(Math.min(width, pointerX + 80), midY);
      ctx.stroke();
    }

    if (!reduced) {
      rafId = window.requestAnimationFrame(draw);
    }
  };

  rafId = window.requestAnimationFrame(draw);

  onUnmounted(() => {
    window.cancelAnimationFrame(rafId);
    window.removeEventListener("resize", resize);
  });
});
</script>

<template>
  <canvas
    ref="canvasRef"
    class="signal-canvas"
    aria-hidden="true"
    @pointermove="onPointerMove"
    @pointerleave="onPointerLeave"
  />
</template>

<style scoped>
.signal-canvas {
  display: block;
  width: 100%;
  height: 36px;
}
</style>
