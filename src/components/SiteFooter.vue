<script setup lang="ts">
import { RouterLink } from "vue-router";

const toolLinks = [
  { label: "AI 生图", to: "/generate-image" },
  { label: "图片", to: "/image" },
  { label: "收藏", to: "/bookmarks" },
  { label: "短链", to: "/links" },
  { label: "密钥", to: "/apikeys" },
  { label: "访问", to: "/visits" },
  { label: "笔记", to: "/tutorial" },
  { label: "后台", to: "/admin" },
];
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-meta">
        <span class="footer-brand">Devon</span>
        <span class="footer-sep" aria-hidden="true">/</span>
        <span class="footer-domain mono">jisoolove.top</span>
      </div>

      <nav class="footer-links" aria-label="快捷入口">
        <RouterLink v-for="link in toolLinks" :key="link.to" class="footer-link" :to="link.to">
          {{ link.label }}
        </RouterLink>
      </nav>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  border-top: 1px solid var(--border);
  background-color: var(--bg);
}

.footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 24px 0;
  flex-wrap: wrap;
}

.footer-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--ink-muted);
  font-size: 0.84rem;
}

.footer-brand {
  font-family: var(--font-display);
  font-weight: 700;
  color: var(--ink);
}

.footer-sep {
  color: var(--border-strong);
}

.footer-domain {
  font-size: 0.78rem;
}

.footer-links {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px 16px;
}

.footer-link {
  color: var(--ink-muted);
  font-size: 0.84rem;
  transition: color var(--t-fast);
}

.footer-link:hover,
.footer-link.router-link-active {
  color: var(--ink);
}

.footer-link.router-link-active {
  font-weight: 600;
}
</style>
