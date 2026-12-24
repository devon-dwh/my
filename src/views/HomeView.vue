<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { RouterLink } from "vue-router";
import ProjectLinks from "../components/ProjectLinks.vue";
import WebsiteStatistics from "../components/WebsiteStatistics.vue";
import { statisticsService } from "../services/statisticsService";

const todayVisitors = ref<number | null>(null);
const now = new Date();

const greeting = computed(() => {
  const hour = now.getHours();
  if (hour >= 22 || hour < 5) return "夜深了";
  if (hour < 8) return "清晨好";
  if (hour < 12) return "早上好";
  if (hour < 14) return "午安";
  if (hour < 18) return "下午好";
  return "晚上好";
});

const dateLine = now.toLocaleDateString("zh-CN", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  weekday: "short",
});

const updatedLabel = computed(() => {
  const stamp = new Date(document.lastModified);
  if (Number.isNaN(stamp.getTime())) return "";
  return stamp.toLocaleDateString("zh-CN", { month: "2-digit", day: "2-digit" });
});

const quickTools = [
  { name: "AI 生图工作室", path: "/generate-image", meta: "文生图" },
  { name: "网站收藏", path: "/bookmarks", meta: "常用工具" },
  { name: "短链中心", path: "/links", meta: "短码与统计" },
  { name: "API 密钥", path: "/apikeys", meta: "余额管理" },
  { name: "访问分析", path: "/visits", meta: "日志与日报" },
];

const scrollToSection = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

onMounted(async () => {
  try {
    const result = await statisticsService.getStatistics();
    if (result.success && result.data) {
      todayVisitors.value = result.data.todayVisitors;
    }
  } catch {
    // Keep neutral copy when statistics fail to load.
  }
});
</script>

<template>
  <div class="home-view">
    <section id="home" class="hero">
      <div class="container hero-grid">
        <div class="hero-main">
          <p class="hero-meta mono">
            <span>{{ dateLine }}</span>
            <span class="sep" aria-hidden="true">/</span>
            <span>{{ greeting }}</span>
            <template v-if="updatedLabel">
              <span class="sep" aria-hidden="true">/</span>
              <span>更新于 {{ updatedLabel }}</span>
            </template>
          </p>

          <h1 class="hero-title">
            这里是 Devon。<br />
            写后端，也做自己顺手的小工具。
          </h1>

          <p class="hero-copy">
            一个安静、克制的个人空间。这里放着正在维护的两个独立项目、日常使用的效率工作台、实时运行记录，以及一面随时欢迎留言的墙。
          </p>

          <div class="hero-actions">
            <button class="btn" type="button" @click="scrollToSection('projects')">查看作品</button>
            <RouterLink class="btn btn-secondary" to="/messages">写封留言</RouterLink>
            <button class="btn btn-ghost" type="button" @click="scrollToSection('status')">站点状态</button>
          </div>
        </div>

        <aside class="hero-index surface" aria-label="常用工作台">
          <div class="index-head">
            <h2>工作台目录</h2>
            <span class="mono index-count">{{ quickTools.length }} 项</span>
          </div>

          <ul class="index-list">
            <li v-for="item in quickTools" :key="item.path">
              <RouterLink class="index-link" :to="item.path">
                <span class="index-name">{{ item.name }}</span>
                <span class="index-right">
                  <span class="index-meta">{{ item.meta }}</span>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M5 11L11 5M11 5H6M11 5v5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </span>
              </RouterLink>
            </li>
          </ul>

          <div class="index-foot">
            <span v-if="todayVisitors !== null" class="tabular">
              今天已有 <strong>{{ todayVisitors }}</strong> 次来访
            </span>
            <span v-else>按 ⌘K 可在全站快速跳转</span>
          </div>
        </aside>
      </div>
    </section>

    <ProjectLinks />

    <section id="status" class="status-section">
      <div class="container">
        <div class="section-top">
          <div>
            <h2 class="section-heading">站点状态</h2>
            <p class="section-desc">来自 Cloudflare D1 的实时访问、响应延迟与持续运行时长。</p>
          </div>
          <RouterLink class="btn btn-secondary btn-sm" to="/visits">查看完整访问分析</RouterLink>
        </div>

        <WebsiteStatistics />
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero {
  padding: 72px 0 64px;
  border-bottom: 1px solid var(--border);
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(280px, 0.9fr);
  gap: 56px;
  align-items: start;
}

.hero-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  color: var(--ink-muted);
  font-size: 0.78rem;
  margin-bottom: 24px;
}

.hero-meta .sep {
  color: var(--border-strong);
}

.hero-title {
  font-size: clamp(2.15rem, 4.4vw, 3.45rem);
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -0.035em;
  color: var(--ink);
}

.hero-copy {
  max-width: 54ch;
  margin-top: 22px;
  color: var(--ink-secondary);
  font-size: 1rem;
  line-height: 1.72;
}

.hero-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 32px;
}

.hero-index {
  overflow: hidden;
}

.index-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 18px;
  border-bottom: 1px solid var(--border);
  background-color: var(--bg-subtle);
}

.index-head h2 {
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0;
}

.index-count {
  color: var(--ink-muted);
  font-size: 0.76rem;
}

.index-list {
  list-style: none;
}

.index-list li + li {
  border-top: 1px solid var(--border);
}

.index-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 13px 18px;
  transition: background-color var(--t-fast);
}

.index-link:hover {
  background-color: var(--bg-subtle);
}

.index-name {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--ink);
}

.index-right {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--ink-muted);
  font-size: 0.8rem;
}

.index-right svg {
  width: 14px;
  height: 14px;
  transition: transform var(--t-fast), color var(--t-fast);
}

.index-link:hover .index-right svg {
  color: var(--accent);
  transform: translate(2px, -2px);
}

.index-foot {
  padding: 12px 18px;
  border-top: 1px solid var(--border);
  color: var(--ink-muted);
  font-size: 0.8rem;
  background-color: var(--bg-subtle);
}

.index-foot strong {
  color: var(--ink);
  font-family: var(--font-mono);
}

.status-section {
  padding: 64px 0 88px;
}

.section-top {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 24px;
}

.section-desc {
  margin-top: 8px;
  color: var(--ink-secondary);
  font-size: 0.92rem;
}

@media (max-width: 900px) {
  .hero {
    padding: 44px 0 48px;
  }

  .hero-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .status-section {
    padding: 48px 0 64px;
  }
}
</style>
