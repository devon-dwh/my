<script setup lang="ts">
import { gsap } from "gsap";
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from "vue";
import { CHINA_RINGS, WORLD_RINGS, type GeoRing } from "../data/worldGeo";

export interface MapGeoPoint {
  name: string;
  value: [number, number, number];
}

const props = defineProps<{
  chinaCities: MapGeoPoint[];
  geoPoints: MapGeoPoint[];
}>();

const rootRef = ref<HTMLElement | null>(null);
const scope = ref<"china" | "world">(props.chinaCities.length > 0 ? "china" : "world");
const mode = ref<"scatter" | "heatmap">("scatter");
const hoveredPoint = ref<{ name: string; count: number; lon: number; lat: number; x: number; y: number } | null>(null);

let mm: gsap.MatchMedia | null = null;

// Automatically switch to world view if China cities are empty but global points exist.
watch(
  () => [props.chinaCities.length, props.geoPoints.length] as const,
  ([cnLen, worldLen]) => {
    if (cnLen === 0 && worldLen > 0) {
      scope.value = "world";
    }
  },
  { immediate: true },
);

const VIEW_W = 640;
const VIEW_H = 360;

// Projection bounds
const project = (lon: number, lat: number, targetScope: "china" | "world") => {
  if (targetScope === "china") {
    // China bounding box: lon 72..137, lat 16..55
    const x = ((lon - 72) / (137 - 72)) * VIEW_W;
    const y = (1 - (lat - 16) / (55 - 16)) * VIEW_H;
    return [x, y] as const;
  }
  // World equirectangular clipped to lat -56..78 for crisp framing
  const x = ((lon + 180) / 360) * VIEW_W;
  const y = (1 - (lat + 56) / (78 + 56)) * VIEW_H;
  return [x, y] as const;
};

const ringToPath = (ring: GeoRing, targetScope: "china" | "world"): string => {
  if (ring.length < 3) return "";
  return (
    ring
      .map(([lon, lat], idx) => {
        const [x, y] = project(lon, lat, targetScope);
        return `${idx === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ") + " Z"
  );
};

const landPaths = computed(() => {
  const rings = scope.value === "china" ? CHINA_RINGS : WORLD_RINGS;
  return rings.map((r) => ringToPath(r, scope.value)).filter(Boolean);
});

const referenceCities = computed(() => {
  if (scope.value !== "china") return [];
  const refs = [
    { name: "北京", lon: 116.41, lat: 39.9 },
    { name: "上海", lon: 121.47, lat: 31.23 },
    { name: "广州", lon: 113.26, lat: 23.13 },
    { name: "成都", lon: 104.07, lat: 30.57 },
    { name: "乌鲁木齐", lon: 87.62, lat: 43.82 },
  ];
  return refs.map((city) => {
    const [x, y] = project(city.lon, city.lat, "china");
    return { ...city, x, y };
  });
});

const activeSource = computed(() =>
  scope.value === "china" ? props.chinaCities : props.geoPoints,
);

const plottedPoints = computed(() => {
  const list = activeSource.value;
  const maxVal = Math.max(1, ...list.map((p) => p.value[2]));
  return list
    .map((item) => {
      const [lon, lat, count] = item.value;
      const [x, y] = project(lon, lat, scope.value);
      const ratio = count / maxVal;
      return {
        name: item.name,
        lon,
        lat,
        count,
        x: Math.max(12, Math.min(VIEW_W - 12, x)),
        y: Math.max(12, Math.min(VIEW_H - 12, y)),
        radius: mode.value === "heatmap" ? 14 + ratio * 24 : 4.5 + ratio * 6.5,
        opacity: mode.value === "heatmap" ? 0.28 + ratio * 0.44 : 0.92,
      };
    })
    .filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y));
});

const animatePoints = async () => {
  await nextTick();
  mm?.revert();
  if (!rootRef.value) return;

  mm = gsap.matchMedia();
  mm.add(
    { reduce: "(prefers-reduced-motion: reduce)" },
    (context) => {
      const reduce = context.conditions?.reduce;
      if (reduce) return;
      gsap.from(".map-pin", {
        scale: 0,
        autoAlpha: 0,
        duration: 0.55,
        stagger: { amount: 0.35, from: "start" },
        ease: "back.out(1.9)",
        transformOrigin: "center center",
      });
      gsap.to(".map-pulse", {
        scale: 2.3,
        opacity: 0,
        duration: 1.9,
        repeat: -1,
        stagger: { each: 0.22, from: "random" },
        ease: "power2.out",
        transformOrigin: "center center",
      });
    },
    rootRef.value,
  );
};

onMounted(() => {
  animatePoints();
});

watch([scope, mode, () => activeSource.value.length], () => {
  hoveredPoint.value = null;
  animatePoints();
});

onUnmounted(() => {
  mm?.revert();
});
</script>

<template>
  <div ref="rootRef" class="geo-map-wrap">
    <div class="geo-controls">
      <div class="segmented">
        <button type="button" :class="{ active: scope === 'world' }" @click="scope = 'world'">
          全球 ({{ geoPoints.length }})
        </button>
        <button type="button" :class="{ active: scope === 'china' }" @click="scope = 'china'">
          中国 ({{ chinaCities.length }})
        </button>
      </div>
      <div class="segmented">
        <button type="button" :class="{ active: mode === 'scatter' }" @click="mode = 'scatter'">散点</button>
        <button type="button" :class="{ active: mode === 'heatmap' }" @click="mode = 'heatmap'">热力</button>
      </div>
    </div>

    <div class="geo-stage">
      <svg
        :viewBox="`0 0 ${VIEW_W} ${VIEW_H}`"
        class="geo-svg"
        role="img"
        :aria-label="scope === 'china' ? '中国城市访问地图' : '全球访问地图'"
      >
        <defs>
          <radialGradient id="geo-heat-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.85" />
            <stop offset="55%" stop-color="var(--accent)" stop-opacity="0.28" />
            <stop offset="100%" stop-color="var(--accent)" stop-opacity="0" />
          </radialGradient>
        </defs>

        <!-- Graticule lines -->
        <g class="geo-graticule" aria-hidden="true">
          <line v-for="i in 5" :key="`h-${i}`" x1="0" :y1="(VIEW_H / 6) * i" :x2="VIEW_W" :y2="(VIEW_H / 6) * i" />
          <line v-for="i in 7" :key="`v-${i}`" :x1="(VIEW_W / 8) * i" y1="0" :x2="(VIEW_W / 8) * i" :y2="VIEW_H" />
        </g>

        <!-- Real vector landmass paths -->
        <g class="geo-land">
          <path v-for="(d, idx) in landPaths" :key="`${scope}-${idx}`" :d="d" />
        </g>

        <!-- Reference anchor labels in China mode -->
        <g v-if="scope === 'china'" class="geo-ref-cities" aria-hidden="true">
          <g v-for="refCity in referenceCities" :key="refCity.name" :transform="`translate(${refCity.x}, ${refCity.y})`">
            <circle r="1.8" />
            <text x="5" y="3">{{ refCity.name }}</text>
          </g>
        </g>

        <!-- Plotted visit points -->
        <g class="geo-points">
          <g
            v-for="pt in plottedPoints"
            :key="`${scope}-${mode}-${pt.name}-${pt.lon}-${pt.lat}`"
            :transform="`translate(${pt.x}, ${pt.y})`"
            class="geo-pt-group"
            @mouseenter="hoveredPoint = pt"
            @mouseleave="hoveredPoint = null"
          >
            <circle
              v-if="mode === 'scatter'"
              class="map-pulse"
              :r="pt.radius + 2"
              fill="none"
              stroke="var(--accent)"
              stroke-width="1.2"
              opacity="0.65"
            />
            <circle
              class="map-pin"
              :r="pt.radius"
              :fill="mode === 'heatmap' ? 'url(#geo-heat-grad)' : 'var(--accent)'"
              :opacity="pt.opacity"
            />
            <circle
              v-if="mode === 'scatter'"
              class="map-pin"
              r="2"
              fill="var(--bg-elevated)"
            />
          </g>
        </g>
      </svg>

      <div
        v-if="hoveredPoint"
        class="geo-tooltip mono tabular"
        :style="{
          left: `${Math.min(78, Math.max(12, (hoveredPoint.x / VIEW_W) * 100))}%`,
          top: `${Math.max(14, (hoveredPoint.y / VIEW_H) * 100 - 12)}%`,
        }"
      >
        <strong>{{ hoveredPoint.name }}</strong>
        <span>{{ hoveredPoint.count }} 次 · {{ hoveredPoint.lat.toFixed(1) }}°, {{ hoveredPoint.lon.toFixed(1) }}°</span>
      </div>

      <div v-if="!plottedPoints.length" class="geo-empty-overlay">
        <span>{{ scope === "china" ? "当前样本暂无中国城市坐标，可切换查看「全球」" : "暂无地理坐标样本" }}</span>
      </div>
    </div>

    <div v-if="plottedPoints.length" class="geo-tags">
      <button
        v-for="pt in plottedPoints.slice(0, 8)"
        :key="pt.name"
        type="button"
        class="badge mono tabular geo-tag-btn"
        @mouseenter="hoveredPoint = pt"
        @mouseleave="hoveredPoint = null"
      >
        {{ pt.name }} {{ pt.count }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.geo-map-wrap {
  display: grid;
  gap: 12px;
}

.geo-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}

.segmented {
  display: inline-flex;
  padding: 2px;
  border: 1px solid var(--border);
  border-radius: 999px;
  background-color: var(--bg-subtle);
}

.segmented button {
  padding: 4px 11px;
  border-radius: 999px;
  color: var(--ink-secondary);
  font-size: 0.74rem;
  font-weight: 500;
  transition: background-color var(--t-fast), color var(--t-fast);
}

.segmented button.active {
  background-color: var(--bg-elevated);
  color: var(--ink);
  font-weight: 600;
  box-shadow: var(--shadow-sm);
}

.geo-stage {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  min-height: 220px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: radial-gradient(circle at 50% 45%, var(--bg-elevated) 0%, var(--bg) 100%);
  overflow: hidden;
}

.geo-svg {
  width: 100%;
  height: 100%;
  display: block;
}

.geo-graticule line {
  stroke: var(--border);
  stroke-width: 0.7;
  stroke-dasharray: 2 4;
  opacity: 0.75;
}

.geo-land path {
  fill: var(--bg-subtle);
  stroke: var(--border-strong);
  stroke-width: 0.9;
  vector-effect: non-scaling-stroke;
  transition: fill var(--t-fast);
}

.geo-ref-cities circle {
  fill: var(--ink-muted);
  opacity: 0.55;
}

.geo-ref-cities text {
  fill: var(--ink-muted);
  font-size: 9px;
  font-family: var(--font-sans);
  opacity: 0.75;
}

.geo-pt-group {
  cursor: pointer;
}

.geo-tooltip {
  position: absolute;
  transform: translate(-50%, -100%);
  pointer-events: none;
  display: grid;
  gap: 2px;
  padding: 6px 10px;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-xs);
  background-color: var(--bg-elevated);
  box-shadow: var(--shadow-md);
  font-size: 0.72rem;
  white-space: nowrap;
  z-index: 4;
}

.geo-tooltip strong {
  color: var(--ink);
  font-family: var(--font-sans);
}

.geo-tooltip span {
  color: var(--ink-muted);
}

.geo-empty-overlay {
  position: absolute;
  left: 12px;
  right: 12px;
  bottom: 12px;
  display: flex;
  justify-content: center;
  pointer-events: none;
}

.geo-empty-overlay span {
  padding: 5px 12px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background-color: var(--bg-elevated);
  color: var(--ink-muted);
  font-size: 0.74rem;
}

.geo-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.geo-tag-btn {
  cursor: pointer;
  transition: border-color var(--t-fast), color var(--t-fast);
}

.geo-tag-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}
</style>
