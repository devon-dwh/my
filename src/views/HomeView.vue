<script setup lang="ts">
import {
  ArrowUpRight,
  Compass,
  Heart,
  Sparkles,
  Wrench,
} from "@lucide/vue";
import { gsap } from "gsap";
import { computed, onMounted, onUnmounted, reactive, ref } from "vue";
import { RouterLink } from "vue-router";
import { toast } from "vue-sonner";
import { onTiltLeave, onTiltMove } from "../composables/useSpotlight";
import { playLike, playTick } from "../composables/useSound";
import RoughlyHereGlobe from "../components/RoughlyHereGlobe.vue";
import { bookmarkService, messageService, type Message, type Website } from "../services/bookmarkService";
import { imageService, type GalleryImage } from "../services/imageService";
import { noteService, type NoteItem } from "../services/noteService";
import { statisticsService, type Statistics } from "../services/statisticsService";
import { visitAnalyticsService, type AccessAnalytics } from "../services/visitAnalyticsService";

const pageRef = ref<HTMLElement | null>(null);
const likeBtnRef = ref<HTMLButtonElement | null>(null);

const stats = ref<Statistics | null>(null);
const animatedStats = reactive({
  today: 0,
  total: 0,
  responseTime: 0,
  uptimeDays: 0,
});
const likes = ref<number>(0);
const likeBusy = ref(false);
const likedLocal = ref(false);

const recentImages = ref<GalleryImage[]>([]);
const recentNotes = ref<NoteItem[]>([]);
const recentMessages = ref<Message[]>([]);
const topBookmarks = ref<Website[]>([]);
const bookmarkTotal = ref(0);
const analytics = ref<AccessAnalytics | null>(null);

const clock = ref("");
let clockTimer = 0;
let mm: gsap.MatchMedia | null = null;

const updateClock = () => {
  clock.value = new Date().toLocaleTimeString("zh-CN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
};

const formatCount = (n: number) => {
  const rounded = Math.round(n);
  return rounded >= 1000000
    ? `${(rounded / 1000000).toFixed(1)}M`
    : rounded >= 1000
      ? `${(rounded / 1000).toFixed(1)}K`
      : String(rounded);
};

const hourlyBars = computed(() => {
  const list = analytics.value?.hourly ?? [];
  if (!list.length) return [];
  const max = Math.max(1, ...list.map((i) => i.value));
  return list.map((i) => ({
    hour: i.hour,
    value: i.value,
    pct: Math.max(10, Math.round((i.value / max) * 100)),
  }));
});

const topRegionLabel = computed(() => {
  const top = analytics.value?.countries?.[0];
  return top ? `${top.name} · ${top.value}` : "";
});

const burstLikeSparks = () => {
  const btn = likeBtnRef.value;
  if (!btn) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;

  gsap.fromTo(
    btn,
    { scale: 0.9 },
    { scale: 1, duration: 0.5, ease: "elastic.out(1.2, 0.45)", clearProps: "transform" },
  );

  const sparks = btn.querySelectorAll<HTMLElement>(".like-spark");
  sparks.forEach((el, idx) => {
    const angle = (idx / sparks.length) * Math.PI * 2;
    const dist = 22 + (idx % 2) * 8;
    gsap.fromTo(
      el,
      { x: 0, y: 0, scale: 1, autoAlpha: 1 },
      {
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist,
        scale: 0,
        autoAlpha: 0,
        duration: 0.58,
        ease: "power2.out",
      },
    );
  });
};

const handleLike = async () => {
  if (likeBusy.value) return;
  likeBusy.value = true;
  likedLocal.value = true;
  likes.value += 1;
  playLike();
  burstLikeSparks();
  const res = await statisticsService.addLike();
  if (res.success && res.data) {
    likes.value = res.data.likes;
  } else {
    toast.success("已收到你的点赞");
  }
  likeBusy.value = false;
};

onMounted(async () => {
  updateClock();
  clockTimer = window.setInterval(updateClock, 1000);

  if (pageRef.value) {
    mm = gsap.matchMedia();
    mm.add(
      { reduce: "(prefers-reduced-motion: reduce)" },
      (context) => {
        const reduce = Boolean(context.conditions?.reduce);
        if (reduce) return;

        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from(".hero-word", { y: 20, autoAlpha: 0, duration: 0.6, clearProps: "all" })
          .fromTo(
            ".signature-flourish path",
            { strokeDashoffset: 240 },
            { strokeDashoffset: 0, duration: 0.85, ease: "power2.inOut" },
            "-=0.35",
          )
          .from(".hero-meta", { y: 12, autoAlpha: 0, stagger: 0.07, duration: 0.42, clearProps: "all" }, "-=0.5")
          .from(
            ".bento-tile",
            {
              y: 22,
              scale: 0.98,
              autoAlpha: 0,
              duration: 0.52,
              stagger: { amount: 0.36, from: "start" },
              clearProps: "all",
            },
            "-=0.3",
          );
      },
      pageRef.value,
    );
  }

  // Parallel non-blocking hydration for live Bento tiles
  const [statsRes, likesRes, imgRes, noteRes, msgRes, bmRes, anaRes] = await Promise.allSettled([
    statisticsService.getStatistics(),
    statisticsService.getLikes(),
    imageService.getImages(),
    noteService.list(),
    messageService.getAllMessages(),
    bookmarkService.getAllBookmarks(),
    visitAnalyticsService.getAnalytics(),
  ]);

  if (statsRes.status === "fulfilled" && statsRes.value.success && statsRes.value.data) {
    const s = statsRes.value.data;
    stats.value = s;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      animatedStats.today = s.todayVisitors;
      animatedStats.total = s.totalVisitors;
      animatedStats.responseTime = s.responseTime;
      animatedStats.uptimeDays = s.uptime.days;
    } else {
      gsap.to(animatedStats, {
        today: s.todayVisitors,
        total: s.totalVisitors,
        responseTime: s.responseTime,
        uptimeDays: s.uptime.days,
        duration: 0.9,
        ease: "power2.out",
      });
    }
  }

  if (likesRes.status === "fulfilled" && likesRes.value.success && likesRes.value.data) {
    likes.value = likesRes.value.data.likes;
  }

  if (imgRes.status === "fulfilled" && imgRes.value.success && imgRes.value.data?.images) {
    recentImages.value = imgRes.value.data.images.slice(0, 3);
  }

  if (noteRes.status === "fulfilled" && noteRes.value.success && noteRes.value.data) {
    recentNotes.value = noteRes.value.data.slice(0, 2);
  }

  if (msgRes.status === "fulfilled" && msgRes.value.success && msgRes.value.data?.messages) {
    recentMessages.value = msgRes.value.data.messages.slice(0, 2);
  }

  if (bmRes.status === "fulfilled" && bmRes.value.success && bmRes.value.data) {
    bookmarkTotal.value = bmRes.value.data.length;
    topBookmarks.value = bmRes.value.data.slice(0, 4);
  }

  if (anaRes.status === "fulfilled" && anaRes.value.success && anaRes.value.data) {
    analytics.value = anaRes.value.data;
  }
});

onUnmounted(() => {
  window.clearInterval(clockTimer);
  mm?.revert();
});
</script>

<template>
  <div ref="pageRef" class="home-page">
    <section class="container stage">
      <div class="stage-top">
        <div class="stage-identity">
          <div class="signature-wrap hero-word">
            <h1 class="stage-wordmark art-script">Devon</h1>
            <svg class="signature-flourish" viewBox="0 0 220 18" fill="none" aria-hidden="true">
              <path
                d="M4 13C56 5 138 3 214 9"
                stroke="var(--accent)"
                stroke-width="2"
                stroke-linecap="round"
                stroke-dasharray="240"
                stroke-dashoffset="0"
              />
            </svg>
          </div>

          <div class="hero-pills">
            <span class="live-pill mono hero-meta">
              <span class="live-led" aria-hidden="true" />
              <span>ONLINE</span>
              <span class="sep">/</span>
              <span class="tabular">{{ clock }}</span>
            </span>

            <button
              ref="likeBtnRef"
              type="button"
              class="like-pill mono tabular hero-meta"
              :class="{ liked: likedLocal }"
              aria-label="点个赞"
              @click="handleLike"
            >
              <Heart :size="13" :stroke-width="2" :fill="likedLocal ? 'currentColor' : 'none'" />
              <span>{{ likes }}</span>
              <span v-for="n in 8" :key="n" class="like-spark" aria-hidden="true" />
            </button>
          </div>
        </div>

        <RouterLink v-if="stats" class="telemetry-strip mono tabular hero-meta" to="/visits">
          <span>今日 <strong>{{ formatCount(animatedStats.today) }}</strong></span>
          <span>累计 <strong>{{ formatCount(animatedStats.total) }}</strong></span>
          <span>延迟 <strong>{{ Math.round(animatedStats.responseTime) }}ms</strong></span>
          <span>运行 <strong>{{ Math.round(animatedStats.uptimeDays) }}d</strong></span>
        </RouterLink>
      </div>
    </section>

    <section class="container bento-section" aria-label="空间导航">
      <div class="bento-grid" @click="playTick">
        <!-- Row 1: 光速定位 (5) + 闪念笔记 (4) + 图片 (3) -->
        <RouterLink
          class="bento-tile span-5 tile-tall tile-globe spotlight-card tilt-card"
          to="/locate"
          @pointermove="onTiltMove"
          @pointerleave="onTiltLeave"
        >
          <div class="tile-live-head">
            <span class="mini-tag mono">
              <Compass :size="12" :stroke-width="2" />
              <span>ROUGHLY HERE · 实时访客轨线</span>
            </span>
          </div>
          <div class="mini-globe-wrap" aria-hidden="true">
            <RoughlyHereGlobe
              compact
              :auto-rotate="true"
              :visitor-arcs="analytics?.geoPoints ?? []"
            />
          </div>
          <div class="tile-foot">
            <div>
              <h2>光速定位</h2>
              <span class="mono tile-path">/locate · 无 GPS 物理测距</span>
            </div>
            <span class="tile-arrow" aria-hidden="true">
              <ArrowUpRight :size="15" :stroke-width="1.8" />
            </span>
          </div>
        </RouterLink>

        <RouterLink
          class="bento-tile span-4 tile-tall spotlight-card tilt-card"
          to="/notes"
          @pointermove="onTiltMove"
          @pointerleave="onTiltLeave"
        >
          <div class="tile-live-head">
            <span class="mini-tag mono">
              <Sparkles :size="12" :stroke-width="2" />
              <span>FLASH NOTES</span>
            </span>
            <span v-if="recentNotes.length" class="mono tile-count">{{ recentNotes.length }}+</span>
          </div>
          <div class="live-feed">
            <template v-if="recentNotes.length">
              <div v-for="note in recentNotes" :key="note.id" class="feed-line">
                <strong v-if="note.title">{{ note.title }}</strong>
                <p>{{ note.content }}</p>
              </div>
            </template>
            <div v-else class="feed-placeholder">
              <p>记录开发碎片、随想与云端备忘。</p>
              <span class="mono">点击进入写下第一条闪念 →</span>
            </div>
          </div>
          <div class="tile-foot">
            <div>
              <h2>闪念</h2>
              <span class="mono tile-path">/notes</span>
            </div>
            <span class="tile-arrow" aria-hidden="true">
              <ArrowUpRight :size="15" :stroke-width="1.8" />
            </span>
          </div>
        </RouterLink>

        <RouterLink
          class="bento-tile span-3 tile-tall spotlight-card tilt-card"
          to="/image"
          @pointermove="onTiltMove"
          @pointerleave="onTiltLeave"
        >
          <div v-if="recentImages.length" class="thumb-stack" aria-hidden="true">
            <img
              v-for="(img, idx) in recentImages"
              :key="img.id"
              :src="img.url"
              :alt="img.alt || img.title"
              :class="`thumb-item thumb-${idx}`"
              loading="lazy"
            />
          </div>
          <div v-else class="tile-art" aria-hidden="true">
            <svg viewBox="0 0 180 110" fill="none">
              <rect x="18" y="16" width="102" height="72" rx="8" stroke="currentColor" stroke-width="1.2" opacity="0.4" />
              <rect x="46" y="28" width="116" height="66" rx="8" stroke="currentColor" stroke-width="1.4" />
              <circle cx="72" cy="50" r="8" stroke="var(--accent)" stroke-width="1.5" />
              <path d="M50 86l30-24 22 18 20-14 36 22" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" opacity="0.7" />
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

        <!-- Row 2: 访问趋势 (5) + 留言墙预览 (4) + 工具箱 (3) -->
        <RouterLink
          class="bento-tile span-5 spotlight-card tilt-card"
          to="/visits"
          @pointermove="onTiltMove"
          @pointerleave="onTiltLeave"
        >
          <div class="tile-live-head">
            <span class="mini-tag mono">24H TRAFFIC &amp; MAP</span>
            <span v-if="topRegionLabel" class="mono tile-count">{{ topRegionLabel }}</span>
          </div>
          <div v-if="hourlyBars.length" class="mini-bars" aria-hidden="true">
            <span
              v-for="bar in hourlyBars"
              :key="bar.hour"
              class="mini-bar"
              :style="{ height: `${bar.pct}%` }"
            />
          </div>
          <div v-else class="mini-bars" aria-hidden="true">
            <span v-for="n in 16" :key="n" class="mini-bar" :style="{ height: `${22 + ((n * 19) % 68)}%` }" />
          </div>
          <div class="tile-foot">
            <div>
              <h2>访问</h2>
              <span class="mono tile-path">/visits · 全球 / 中国地图</span>
            </div>
            <span class="tile-arrow" aria-hidden="true">
              <ArrowUpRight :size="15" :stroke-width="1.8" />
            </span>
          </div>
        </RouterLink>

        <RouterLink
          class="bento-tile span-4 spotlight-card tilt-card"
          to="/messages"
          @pointermove="onTiltMove"
          @pointerleave="onTiltLeave"
        >
          <div class="live-feed compact">
            <template v-if="recentMessages.length">
              <div v-for="msg in recentMessages" :key="msg.id" class="msg-snippet">
                <span class="msg-author">{{ msg.name }}</span>
                <p>{{ msg.content }}</p>
              </div>
            </template>
            <div v-else class="feed-placeholder">
              <p>欢迎随时留下一句话。</p>
            </div>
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

        <RouterLink
          class="bento-tile span-3 spotlight-card tilt-card"
          to="/tools"
          @pointermove="onTiltMove"
          @pointerleave="onTiltLeave"
        >
          <div class="tool-chips-preview" aria-hidden="true">
            <span class="mono">IP / 线路</span>
            <span class="mono">JSON</span>
            <span class="mono">Unix</span>
            <span class="mono">JWT</span>
            <span class="mono">SHA256</span>
          </div>
          <div class="tile-foot">
            <div>
              <h2>工具</h2>
              <span class="mono tile-path">/tools</span>
            </div>
            <span class="tile-arrow" aria-hidden="true">
              <Wrench :size="14" :stroke-width="1.8" />
            </span>
          </div>
        </RouterLink>

        <!-- Row 3: 收藏 (4) + 短链 (4) + 密钥 (4) -->
        <RouterLink
          class="bento-tile span-4 spotlight-card tilt-card"
          to="/bookmarks"
          @pointermove="onTiltMove"
          @pointerleave="onTiltLeave"
        >
          <div v-if="topBookmarks.length" class="bm-chips" aria-hidden="true">
            <span v-for="bm in topBookmarks" :key="bm.id" class="bm-chip">{{ bm.name }}</span>
          </div>
          <div v-else class="tile-art compact" aria-hidden="true">
            <svg viewBox="0 0 200 62" fill="none">
              <rect x="22" y="10" width="68" height="20" rx="5" stroke="currentColor" stroke-width="1.2" opacity="0.55" />
              <rect x="100" y="10" width="76" height="20" rx="5" stroke="var(--accent)" stroke-width="1.3" />
              <rect x="22" y="36" width="96" height="18" rx="5" stroke="currentColor" stroke-width="1.2" opacity="0.4" />
              <rect x="128" y="36" width="48" height="18" rx="5" stroke="currentColor" stroke-width="1.2" opacity="0.35" />
            </svg>
          </div>
          <div class="tile-foot">
            <div>
              <h2>收藏</h2>
              <span class="mono tile-path">/bookmarks{{ bookmarkTotal ? ` · ${bookmarkTotal} 项` : "" }}</span>
            </div>
            <span class="tile-arrow" aria-hidden="true">
              <ArrowUpRight :size="15" :stroke-width="1.8" />
            </span>
          </div>
        </RouterLink>

        <RouterLink
          class="bento-tile span-4 spotlight-card tilt-card"
          to="/links"
          @pointermove="onTiltMove"
          @pointerleave="onTiltLeave"
        >
          <div class="tile-art compact" aria-hidden="true">
            <svg viewBox="0 0 200 62" fill="none">
              <circle cx="34" cy="31" r="9" stroke="currentColor" stroke-width="1.3" />
              <path d="M43 31h114" stroke="var(--accent)" stroke-width="1.4" stroke-dasharray="4 4" />
              <circle cx="166" cy="31" r="9" stroke="var(--accent)" stroke-width="1.5" />
              <circle cx="166" cy="31" r="3" fill="var(--accent)" />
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
            <svg viewBox="0 0 200 62" fill="none">
              <circle cx="62" cy="31" r="14" stroke="var(--accent)" stroke-width="1.4" />
              <circle cx="62" cy="31" r="4.5" stroke="currentColor" stroke-width="1.2" opacity="0.6" />
              <path d="M76 31h86M138 31v10M154 31v7" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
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

        <!-- Row 4: External Projects & Admin -->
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
  padding: 40px 0 84px;
}

.stage {
  display: grid;
  gap: 16px;
}

.stage-top {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
}

.stage-identity {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
}

.signature-wrap {
  position: relative;
  display: inline-block;
  padding-bottom: 6px;
}

.stage-wordmark {
  font-size: clamp(3.9rem, 8.6vw, 6rem);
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

.hero-pills {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.live-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 12px;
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

.like-pill {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border: 1px solid var(--border);
  border-radius: 999px;
  background-color: var(--bg-elevated);
  color: var(--ink-secondary);
  font-size: 0.72rem;
  transition: border-color var(--t-fast), color var(--t-fast), background-color var(--t-fast);
}

.like-pill:hover,
.like-pill.liked {
  border-color: var(--accent);
  color: var(--accent);
  background-color: var(--accent-soft);
}

.like-spark {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background-color: var(--accent);
  opacity: 0;
  pointer-events: none;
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

.bento-section {
  margin-top: 26px;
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
  padding: 20px 22px;
  min-height: 168px;
  overflow: hidden;
  gap: 12px;
}

.tile-tall {
  min-height: 242px;
}

.tile-strip {
  min-height: 92px;
  justify-content: center;
}

.tile-live-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.mini-tag {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.68rem;
  color: var(--accent);
  letter-spacing: 0.04em;
}

.tile-count {
  font-size: 0.72rem;
  color: var(--ink-muted);
}

.mini-globe-wrap {
  flex: 1;
  min-height: 126px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.mini-globe-canvas {
  width: 100%;
  height: 132px;
  display: block;
}

.live-feed {
  flex: 1;
  display: grid;
  gap: 8px;
  align-content: start;
}

.feed-line,
.msg-snippet {
  padding: 9px 11px;
  border-radius: var(--radius-xs);
  border: 1px solid var(--border);
  background-color: var(--bg);
}

.feed-line strong {
  display: block;
  font-size: 0.82rem;
  margin-bottom: 2px;
  color: var(--ink);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.feed-line p,
.msg-snippet p {
  font-size: 0.78rem;
  color: var(--ink-secondary);
  line-height: 1.45;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.msg-author {
  display: block;
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--accent);
  margin-bottom: 2px;
}

.feed-placeholder {
  display: grid;
  gap: 6px;
  align-content: center;
  padding: 12px 0;
  color: var(--ink-muted);
  font-size: 0.82rem;
}

.feed-placeholder span {
  font-size: 0.72rem;
  color: var(--accent);
}

.thumb-stack {
  position: relative;
  flex: 1;
  min-height: 136px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.thumb-item {
  position: absolute;
  width: 92px;
  height: 92px;
  object-fit: cover;
  border-radius: var(--radius-sm);
  border: 2px solid var(--bg-elevated);
  box-shadow: var(--shadow-md);
  transition: transform 360ms var(--ease-out);
}

.thumb-0 {
  z-index: 3;
  transform: rotate(-4deg);
}

.thumb-1 {
  z-index: 2;
  transform: translate(34px, -6px) rotate(7deg);
}

.thumb-2 {
  z-index: 1;
  transform: translate(-34px, 6px) rotate(-10deg);
}

.bento-tile:hover .thumb-0 {
  transform: scale(1.06) rotate(-1deg);
}

.bento-tile:hover .thumb-1 {
  transform: translate(44px, -8px) rotate(11deg);
}

.bento-tile:hover .thumb-2 {
  transform: translate(-44px, 8px) rotate(-13deg);
}

.mini-bars {
  flex: 1;
  min-height: 64px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(4px, 1fr));
  align-items: end;
  gap: 4px;
  padding: 6px 2px 2px;
}

.mini-bar {
  border-radius: 3px 3px 0 0;
  background-color: var(--accent);
  opacity: 0.55;
  transition: opacity var(--t-fast), transform var(--t-fast);
}

.bento-tile:hover .mini-bar {
  opacity: 0.9;
}

.tool-chips-preview,
.bm-chips {
  flex: 1;
  display: flex;
  flex-wrap: wrap;
  align-content: center;
  gap: 6px;
}

.tool-chips-preview span,
.bm-chip {
  padding: 5px 10px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background-color: var(--bg);
  color: var(--ink-secondary);
  font-size: 0.72rem;
}

.tile-art {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--ink-secondary);
  transition: transform 420ms var(--ease-out);
}

.tile-art svg {
  width: 100%;
  max-height: 100px;
}

.tile-art.compact svg {
  max-height: 58px;
}

.bento-tile:hover .tile-art {
  transform: scale(1.04);
}

.tile-foot {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
}

.bento-tile h2 {
  font-size: 1.15rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.tile-path {
  display: block;
  margin-top: 3px;
  color: var(--ink-muted);
  font-size: 0.73rem;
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
    padding: 26px 0 64px;
  }

  .span-5,
  .span-4,
  .span-3,
  .bento-tile:last-child {
    grid-column: span 12;
  }

  .tile-tall {
    min-height: 204px;
  }

  .telemetry-strip {
    width: 100%;
    justify-content: space-between;
    gap: 10px;
    border-radius: var(--radius-sm);
  }
}
</style>
