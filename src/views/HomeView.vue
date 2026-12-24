<script setup lang="ts">
import { ArrowUpRight } from "@lucide/vue";
import { onMounted, onUnmounted, ref } from "vue";
import { RouterLink } from "vue-router";
import SignalCanvas from "../components/SignalCanvas.vue";
import { onTiltLeave, onTiltMove } from "../composables/useSpotlight";
import { statisticsService, type Statistics } from "../services/statisticsService";

const stats = ref<Statistics | null>(null);
const clock = ref("");
let clockTimer = 0;

const updateClock = () => {
  clock.value = new Date().toLocaleTimeString("zh-CN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
};

const formatCount = (n: number) =>
  n >= 1000000 ? `${(n / 1000000).toFixed(1)}M`
  : n >= 1000 ? `${(n / 1000).toFixed(1)}K`
  : String(n);

onMounted(async () => {
  updateClock();
  clockTimer = window.setInterval(updateClock, 1000);
  try {
    const result = await statisticsService.getStatistics();
    if (result.success && result.data) {
      stats.value = result.data;
    }
  } catch {
    // Telemetry stays unobtrusive when offline
  }
});

onUnmounted(() => {
  window.clearInterval(clockTimer);
});
</script>

<template>
  <div class="home-page">
    <section class="container stage">
      <div class="stage-top">
        <div class="stage-identity">
          <div class="signature-wrap">
            <h1 class="stage-wordmark art-script">Devon</h1>
            <svg class="signature-flourish" viewBox="0 0 220 18" fill="none" aria-hidden="true">
              <path
                d="M4 13C56 5 138 3 214 9"
                stroke="var(--accent)"
                stroke-width="2"
                stroke-linecap="round"
              />
            </svg>
          </div>
          <span class="live-pill mono">
            <span class="live-led" aria-hidden="true" />
            <span>ONLINE</span>
            <span class="sep">/</span>
            <span class="tabular">{{ clock }}</span>
          </span>
        </div>

        <RouterLink v-if="stats" class="telemetry-strip mono tabular" to="/visits">
          <span>今日 <strong>{{ formatCount(stats.todayVisitors) }}</strong></span>
          <span>累计 <strong>{{ formatCount(stats.totalVisitors) }}</strong></span>
          <span>延迟 <strong>{{ stats.responseTime }}ms</strong></span>
          <span>运行 <strong>{{ stats.uptime.days }}d</strong></span>
        </RouterLink>
      </div>

      <SignalCanvas class="stage-signal" />
    </section>

    <section class="container bento-section" aria-label="空间导航">
      <div class="bento-grid">
        <!-- Row 1: 图片 (5) + 收藏 (4) + 留言 (3) -->
        <RouterLink
          class="bento-tile span-5 tile-tall spotlight-card tilt-card"
          to="/image"
          @pointermove="onTiltMove"
          @pointerleave="onTiltLeave"
        >
          <div class="tile-art" aria-hidden="true">
            <svg viewBox="0 0 240 120" fill="none">
              <rect x="24" y="18" width="124" height="84" rx="8" stroke="currentColor" stroke-width="1.2" opacity="0.4" />
              <rect x="64" y="32" width="144" height="72" rx="8" stroke="currentColor" stroke-width="1.4" />
              <circle cx="94" cy="56" r="9" stroke="var(--accent)" stroke-width="1.5" />
              <path d="M68 96l38-30 28 22 24-18 46 28" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" opacity="0.7" />
            </svg>
          </div>
          <div class="tile-foot">
            <div>
              <h2>图片</h2>
              <span class="mono tile-path">/image</span>
            </div>
            <span class="tile-arrow" aria-hidden="true">
              <ArrowUpRight :size="15" :stroke-width="1.8" />
            </span>
          </div>
        </RouterLink>

        <RouterLink
          class="bento-tile span-4 tile-tall spotlight-card tilt-card"
          to="/bookmarks"
          @pointermove="onTiltMove"
          @pointerleave="onTiltLeave"
        >
          <div class="tile-art" aria-hidden="true">
            <svg viewBox="0 0 200 120" fill="none">
              <rect x="20" y="20" width="72" height="34" rx="6" stroke="currentColor" stroke-width="1.3" />
              <rect x="104" y="20" width="76" height="34" rx="6" stroke="var(--accent)" stroke-width="1.4" />
              <rect x="20" y="66" width="102" height="34" rx="6" stroke="currentColor" stroke-width="1.2" opacity="0.55" />
              <rect x="134" y="66" width="46" height="34" rx="6" stroke="currentColor" stroke-width="1.2" opacity="0.4" />
            </svg>
          </div>
          <div class="tile-foot">
            <div>
              <h2>收藏</h2>
              <span class="mono tile-path">/bookmarks</span>
            </div>
            <span class="tile-arrow" aria-hidden="true">
              <ArrowUpRight :size="15" :stroke-width="1.8" />
            </span>
          </div>
        </RouterLink>

        <RouterLink
          class="bento-tile span-3 tile-tall spotlight-card tilt-card"
          to="/messages"
          @pointermove="onTiltMove"
          @pointerleave="onTiltLeave"
        >
          <div class="tile-art" aria-hidden="true">
            <svg viewBox="0 0 160 120" fill="none">
              <rect x="18" y="24" width="96" height="44" rx="10" stroke="currentColor" stroke-width="1.3" />
              <path d="M36 44h48M36 54h32" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" opacity="0.6" />
              <rect x="52" y="56" width="90" height="40" rx="10" stroke="var(--accent)" stroke-width="1.4" fill="var(--bg-elevated)" />
              <path d="M68 74h44M68 83h24" stroke="var(--accent)" stroke-width="1.3" stroke-linecap="round" />
            </svg>
          </div>
          <div class="tile-foot">
            <div>
              <h2>留言</h2>
              <span class="mono tile-path">/messages</span>
            </div>
            <span class="tile-arrow" aria-hidden="true">
              <ArrowUpRight :size="15" :stroke-width="1.8" />
            </span>
          </div>
        </RouterLink>

        <!-- Row 2: 短链 (4) + 密钥 (4) + 访问 (4) -->
        <RouterLink
          class="bento-tile span-4 spotlight-card tilt-card"
          to="/links"
          @pointermove="onTiltMove"
          @pointerleave="onTiltLeave"
        >
          <div class="tile-art compact" aria-hidden="true">
            <svg viewBox="0 0 200 76" fill="none">
              <circle cx="34" cy="38" r="10" stroke="currentColor" stroke-width="1.3" />
              <path d="M44 38h112" stroke="var(--accent)" stroke-width="1.4" stroke-dasharray="4 4" />
              <circle cx="166" cy="38" r="10" stroke="var(--accent)" stroke-width="1.5" />
              <circle cx="166" cy="38" r="3.5" fill="var(--accent)" />
            </svg>
          </div>
          <div class="tile-foot">
            <div>
              <h2>短链</h2>
              <span class="mono tile-path">/links</span>
            </div>
            <span class="tile-arrow" aria-hidden="true">
              <ArrowUpRight :size="15" :stroke-width="1.8" />
            </span>
          </div>
        </RouterLink>

        <RouterLink
          class="bento-tile span-4 spotlight-card tilt-card"
          to="/apikeys"
          @pointermove="onTiltMove"
          @pointerleave="onTiltLeave"
        >
          <div class="tile-art compact" aria-hidden="true">
            <svg viewBox="0 0 200 76" fill="none">
              <circle cx="62" cy="38" r="16" stroke="var(--accent)" stroke-width="1.4" />
              <circle cx="62" cy="38" r="5" stroke="currentColor" stroke-width="1.2" opacity="0.6" />
              <path d="M78 38h84M138 38v11M154 38v8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
            </svg>
          </div>
          <div class="tile-foot">
            <div>
              <h2>密钥</h2>
              <span class="mono tile-path">/apikeys</span>
            </div>
            <span class="tile-arrow" aria-hidden="true">
              <ArrowUpRight :size="15" :stroke-width="1.8" />
            </span>
          </div>
        </RouterLink>

        <RouterLink
          class="bento-tile span-4 spotlight-card tilt-card"
          to="/visits"
          @pointermove="onTiltMove"
          @pointerleave="onTiltLeave"
        >
          <div class="tile-art compact" aria-hidden="true">
            <svg viewBox="0 0 200 76" fill="none">
              <path d="M22 58h156" stroke="currentColor" stroke-width="1" opacity="0.3" />
              <rect x="34" y="42" width="12" height="16" rx="2" fill="currentColor" opacity="0.25" />
              <rect x="58" y="32" width="12" height="26" rx="2" fill="currentColor" opacity="0.35" />
              <rect x="82" y="38" width="12" height="20" rx="2" fill="currentColor" opacity="0.3" />
              <rect x="106" y="20" width="12" height="38" rx="2" fill="var(--accent)" />
              <rect x="130" y="28" width="12" height="30" rx="2" fill="currentColor" opacity="0.4" />
              <rect x="154" y="16" width="12" height="42" rx="2" fill="var(--accent)" opacity="0.7" />
            </svg>
          </div>
          <div class="tile-foot">
            <div>
              <h2>访问</h2>
              <span class="mono tile-path">/visits</span>
            </div>
            <span class="tile-arrow" aria-hidden="true">
              <ArrowUpRight :size="15" :stroke-width="1.8" />
            </span>
          </div>
        </RouterLink>

        <!-- Row 3: External Projects & Admin -->
        <a
          class="bento-tile span-5 tile-strip spotlight-card tilt-card"
          href="https://qq.jisoolove.top"
          target="_blank"
          rel="noopener noreferrer"
          @pointermove="onTiltMove"
          @pointerleave="onTiltLeave"
        >
          <div class="tile-foot">
            <div>
              <h2>QQ群解析</h2>
              <span class="mono tile-path">qq.jisoolove.top</span>
            </div>
            <span class="tile-arrow" aria-hidden="true">
              <ArrowUpRight :size="15" :stroke-width="1.8" />
            </span>
          </div>
        </a>

        <a
          class="bento-tile span-4 tile-strip spotlight-card tilt-card"
          href="https://remind.jisoolove.top"
          target="_blank"
          rel="noopener noreferrer"
          @pointermove="onTiltMove"
          @pointerleave="onTiltLeave"
        >
          <div class="tile-foot">
            <div>
              <h2>提醒中心</h2>
              <span class="mono tile-path">remind.jisoolove.top</span>
            </div>
            <span class="tile-arrow" aria-hidden="true">
              <ArrowUpRight :size="15" :stroke-width="1.8" />
            </span>
          </div>
        </a>

        <RouterLink
          class="bento-tile span-3 tile-strip spotlight-card tilt-card"
          to="/admin"
          @pointermove="onTiltMove"
          @pointerleave="onTiltLeave"
        >
          <div class="tile-foot">
            <div>
              <h2>后台</h2>
              <span class="mono tile-path">/admin</span>
            </div>
            <span class="tile-arrow" aria-hidden="true">
              <ArrowUpRight :size="15" :stroke-width="1.8" />
            </span>
          </div>
        </RouterLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-page {
  padding: 44px 0 84px;
}

.stage {
  display: grid;
  gap: 20px;
}

.stage-top {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
}

.stage-identity {
  display: flex;
  align-items: center;
  gap: 22px;
  flex-wrap: wrap;
}

.signature-wrap {
  position: relative;
  display: inline-block;
  padding-bottom: 6px;
}

.stage-wordmark {
  font-size: clamp(3.9rem, 8.8vw, 6.2rem);
  line-height: 0.92;
  color: var(--ink);
  padding-right: 12px;
}

.signature-flourish {
  position: absolute;
  left: 6px;
  right: 8px;
  bottom: -2px;
  width: calc(100% - 14px);
  height: 16px;
  overflow: visible;
}

.signature-flourish path {
  stroke-dasharray: 240;
  stroke-dashoffset: 240;
  animation: draw-stroke 1.1s var(--ease-out) 0.15s forwards;
}

@keyframes draw-stroke {
  to {
    stroke-dashoffset: 0;
  }
}

.live-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 12px;
  border: 1px solid var(--border);
  border-radius: 999px;
  background-color: var(--bg-elevated);
  color: var(--ink-muted);
  font-size: 0.72rem;
}

.live-led {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: var(--led);
  box-shadow: 0 0 8px var(--led);
}

.live-pill .sep {
  opacity: 0.4;
}

.telemetry-strip {
  display: inline-flex;
  align-items: center;
  gap: 18px;
  flex-wrap: wrap;
  padding: 9px 16px;
  border: 1px solid var(--border);
  border-radius: 999px;
  background-color: var(--bg-elevated);
  color: var(--ink-muted);
  font-size: 0.76rem;
  transition: border-color var(--t-fast), transform var(--t-fast);
}

.telemetry-strip:hover {
  border-color: var(--border-strong);
  transform: translateY(-1px);
}

.telemetry-strip strong {
  color: var(--ink);
  font-weight: 600;
}

.stage-signal {
  margin-top: 2px;
}

.bento-section {
  margin-top: 22px;
}

.bento-grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 14px;
}

.span-5 {
  grid-column: span 5;
}

.span-4 {
  grid-column: span 4;
}

.span-3 {
  grid-column: span 3;
}

.bento-tile {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 22px;
  min-height: 176px;
  overflow: hidden;
}

.tile-tall {
  min-height: 224px;
}

.tile-strip {
  min-height: 98px;
  justify-content: center;
}

.tile-art {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--ink-secondary);
  margin-bottom: 14px;
  transition: transform 420ms var(--ease-out);
}

.tile-art svg {
  width: 100%;
  max-height: 112px;
}

.tile-art.compact svg {
  max-height: 70px;
}

.bento-tile:hover .tile-art {
  transform: scale(1.035);
}

.tile-foot {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
}

.bento-tile h2 {
  font-size: 1.18rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.tile-path {
  display: block;
  margin-top: 3px;
  color: var(--ink-muted);
  font-size: 0.74rem;
}

.tile-arrow {
  width: 30px;
  height: 30px;
  flex-shrink: 0;
  display: inline-grid;
  place-items: center;
  border: 1px solid var(--border);
  border-radius: 999px;
  color: var(--ink-muted);
  transition: border-color var(--t-fast), color var(--t-fast), transform var(--t-fast), background-color var(--t-fast);
}

.bento-tile:hover .tile-arrow {
  border-color: var(--accent);
  background-color: var(--accent-soft);
  color: var(--accent);
  transform: translate(2px, -2px);
}

@media (max-width: 960px) {
  .span-5,
  .span-4,
  .span-3 {
    grid-column: span 6;
  }

  .bento-tile:last-child {
    grid-column: span 12;
  }
}

@media (max-width: 600px) {
  .home-page {
    padding: 28px 0 64px;
  }

  .span-5,
  .span-4,
  .span-3,
  .bento-tile:last-child {
    grid-column: span 12;
  }

  .tile-tall {
    min-height: 184px;
  }

  .telemetry-strip {
    width: 100%;
    justify-content: space-between;
    gap: 10px;
    border-radius: var(--radius-sm);
  }
}
</style>
