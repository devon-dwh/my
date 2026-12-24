<script setup lang="ts">
const projects = [
  {
    id: "qq-parser",
    title: "QQ群解析",
    desc: "输入群号即可完成解析与快速跳转，轻量直接。",
    url: "https://qq.jisoolove.top",
    domain: "qq.jisoolove.top",
    tag: "Web Tool",
  },
  {
    id: "remind-center",
    title: "提醒中心",
    desc: "将周期订阅、日程提醒与重要节点收纳进统一的时间线。",
    url: "https://remind.jisoolove.top",
    domain: "remind.jisoolove.top",
    tag: "Tracker",
  },
];
</script>

<template>
  <section id="projects" class="projects-section">
    <div class="container">
      <div class="projects-head">
        <h2 class="section-heading">独立项目</h2>
        <p class="projects-sub">正在持续维护的两个线上小工具，各自独立部署。</p>
      </div>

      <div class="project-list">
        <a
          v-for="project in projects"
          :key="project.id"
          class="project-row"
          :href="project.url"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div class="project-main">
            <div class="project-title-line">
              <h3>{{ project.title }}</h3>
              <span class="badge mono">{{ project.tag }}</span>
            </div>
            <p>{{ project.desc }}</p>
          </div>

          <div class="project-side">
            <span class="project-domain mono">{{ project.domain }}</span>
            <span class="project-arrow" aria-hidden="true">
              <svg viewBox="0 0 16 16">
                <path d="M5 11L11 5M11 5H6M11 5v5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </span>
          </div>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.projects-section {
  padding: 64px 0;
  border-bottom: 1px solid var(--border);
}

.projects-head {
  margin-bottom: 24px;
}

.projects-sub {
  margin-top: 8px;
  color: var(--ink-secondary);
  font-size: 0.92rem;
}

.project-list {
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}

.project-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 24px 16px;
  transition: background-color var(--t-fast);
}

.project-row + .project-row {
  border-top: 1px solid var(--border);
}

.project-row:hover {
  background-color: var(--bg-subtle);
}

.project-main {
  min-width: 0;
}

.project-title-line {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.project-row h3 {
  font-size: 1.2rem;
  font-weight: 700;
}

.project-row p {
  margin-top: 6px;
  color: var(--ink-secondary);
  font-size: 0.92rem;
}

.project-side {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.project-domain {
  color: var(--ink-muted);
  font-size: 0.82rem;
}

.project-arrow {
  width: 32px;
  height: 32px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--border);
  border-radius: var(--radius-xs);
  color: var(--ink-secondary);
  background-color: var(--bg-elevated);
  transition: border-color var(--t-fast), color var(--t-fast), transform var(--t-fast);
}

.project-arrow svg {
  width: 15px;
  height: 15px;
}

.project-row:hover .project-arrow {
  border-color: var(--accent);
  color: var(--accent);
  transform: translate(2px, -2px);
}

@media (max-width: 720px) {
  .projects-section {
    padding: 48px 0;
  }

  .project-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 14px;
    padding: 20px 8px;
  }
}
</style>
