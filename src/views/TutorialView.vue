<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { tutorialService } from "../services/tutorialService";

const isAuthenticated = ref(false);
const password = ref("");
const loading = ref(false);
const error = ref<string | null>(null);
const selectedTutorial = ref<"storage" | "github-cli">("storage");
const activeSection = ref("overview");

const tutorials = {
  storage: {
    name: "轻量存储",
    desc: "记录站点数据如何通过 D1 与 KV 保存、读取、迁移与维护。",
    code: "await env.DB.prepare('SELECT * FROM bookmarks ORDER BY id ASC').all()",
    sections: [
      { id: "overview", title: "概览", body: "键值存储适合保存带 TTL 的冷却记录和访客去重标记；结构化业务数据（书签、留言、短链、统计报表）统一落在 Cloudflare D1。" },
      { id: "setup", title: "环境配置", body: "在 wrangler.toml 中声明 D1、KV 与 R2 绑定，并通过环境变量配置管理员密码和外部密钥，再部署至 Cloudflare Pages。" },
      { id: "usage", title: "读写方式", body: "高频统计更新优先采用 SQL 原子增量与单次 JOIN 查询，避免先读后写导致的并发覆盖与 N+1 请求放大。" },
      { id: "practice", title: "实践建议", body: "KV 键名使用稳定的命名空间前缀（如 stats:visitor:、message:cooldown:），并在写入时显式设置 expirationTtl，排查与清理都更可控。" },
    ],
  },
  "github-cli": {
    name: "GitHub CLI",
    desc: "命令行工作流笔记，整理仓库、PR 和 Issue 的常用操作。",
    code: "gh auth status && gh pr list --state open",
    sections: [
      { id: "overview", title: "概览", body: "GitHub CLI 将日常仓库协作收拢回终端，减少在浏览器标签页和编辑器之间频繁切换带来的上下文损耗。" },
      { id: "setup", title: "安装登录", body: "安装 gh 后执行 gh auth login 完成身份认证，随后通过 gh auth status 核对当前账号与权限范围。" },
      { id: "usage", title: "常用流程", body: "gh repo、gh issue、gh pr 覆盖仓库浏览、需求跟踪和合并请求审核，可配合 --json 与 jq 做结构化筛选。" },
      { id: "practice", title: "实践建议", body: "将重复出现的检查、发版与 PR 创建步骤沉淀为可复用脚本，避免人工漏步。" },
    ],
  },
};

const currentTutorial = computed(() => tutorials[selectedTutorial.value]);
const currentSection = computed(() =>
  currentTutorial.value.sections.find((section) => section.id === activeSection.value) ??
  currentTutorial.value.sections[0],
);

const authenticate = async () => {
  if (!password.value.trim()) {
    error.value = "请输入访问密码";
    return;
  }
  loading.value = true;
  error.value = null;
  try {
    const ok = await tutorialService.verifyTutorialPassword(password.value);
    if (ok) {
      tutorialService.setTutorialToken(password.value.trim());
      isAuthenticated.value = true;
    } else {
      error.value = "密码错误，请核对后重试。";
    }
  } catch {
    error.value = "验证失败，请稍后重试。";
  } finally {
    loading.value = false;
  }
};

const logout = () => {
  tutorialService.clearTutorialToken();
  isAuthenticated.value = false;
  password.value = "";
};

const changeTutorial = (key: "storage" | "github-cli") => {
  selectedTutorial.value = key;
  activeSection.value = "overview";
};

onMounted(async () => {
  isAuthenticated.value = await tutorialService.isAuthenticated();
});
</script>

<template>
  <div class="page-shell">
    <div class="container">
      <section v-if="!isAuthenticated" class="auth-gate">
        <div>
          <h1 class="page-title">技术笔记</h1>
          <p class="page-lead">私有文档归档，整理数据存储、仓库协作与日常工程流程。</p>
        </div>
        <form class="auth-card surface" @submit.prevent="authenticate">
          <h2>验证访问权限</h2>
          <label class="field">
            <span class="field-label">管理员密码</span>
            <input v-model="password" type="password" autocomplete="current-password" placeholder="输入密码" :disabled="loading" />
          </label>
          <p v-if="error" class="auth-error" role="alert">{{ error }}</p>
          <button class="btn" type="submit" :disabled="loading || !password.trim()">
            {{ loading ? "验证中…" : "进入阅读" }}
          </button>
        </form>
      </section>

      <template v-else>
        <header class="page-head">
          <div>
            <h1 class="page-title">技术笔记</h1>
            <p class="page-lead">{{ currentTutorial.desc }}</p>
          </div>
          <div class="page-actions">
            <div class="tab-group" role="tablist">
              <button
                type="button"
                :class="['chip', { active: selectedTutorial === 'storage' }]"
                @click="changeTutorial('storage')"
              >
                轻量存储
              </button>
              <button
                type="button"
                :class="['chip', { active: selectedTutorial === 'github-cli' }]"
                @click="changeTutorial('github-cli')"
              >
                GitHub CLI
              </button>
            </div>
            <button class="btn btn-secondary btn-sm" type="button" @click="logout">退出</button>
          </div>
        </header>

        <div class="reader-layout">
          <aside class="toc" aria-label="章节目录">
            <p class="toc-label">目录</p>
            <button
              v-for="section in currentTutorial.sections"
              :key="section.id"
              type="button"
              :class="['toc-item', { active: activeSection === section.id }]"
              @click="activeSection = section.id"
            >
              {{ section.title }}
            </button>
          </aside>

          <article class="article surface">
            <h2>{{ currentSection.title }}</h2>
            <p class="article-body">{{ currentSection.body }}</p>

            <div class="code-frame">
              <div class="code-head mono">{{ currentTutorial.name }}</div>
              <pre><code>{{ currentTutorial.code }}</code></pre>
            </div>
          </article>
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.tab-group {
  display: flex;
  align-items: center;
  gap: 6px;
}

.reader-layout {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  gap: 32px;
  align-items: start;
}

.toc {
  position: sticky;
  top: 84px;
  display: grid;
  gap: 4px;
}

.toc-label {
  padding: 0 10px 8px;
  color: var(--ink-muted);
  font-size: 0.78rem;
  font-weight: 600;
}

.toc-item {
  min-height: 36px;
  padding: 0 10px;
  border-radius: var(--radius-xs);
  color: var(--ink-secondary);
  font-size: 0.88rem;
  text-align: left;
  transition: background-color var(--t-fast), color var(--t-fast);
}

.toc-item:hover {
  background-color: var(--bg-subtle);
  color: var(--ink);
}

.toc-item.active {
  background-color: var(--bg-subtle);
  color: var(--accent);
  font-weight: 600;
}

.article {
  padding: 36px 40px;
  min-height: 400px;
}

.article h2 {
  font-size: 1.6rem;
  font-weight: 700;
}

.article-body {
  max-width: 68ch;
  margin-top: 16px;
  color: var(--ink-secondary);
  font-size: 0.98rem;
  line-height: 1.78;
}

.code-frame {
  margin-top: 28px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  overflow: hidden;
  background-color: var(--bg-subtle);
}

.code-head {
  padding: 8px 14px;
  border-bottom: 1px solid var(--border);
  color: var(--ink-muted);
  font-size: 0.76rem;
}

pre {
  margin: 0;
  padding: 16px;
  overflow-x: auto;
  font-size: 0.85rem;
  color: var(--ink);
}

@media (max-width: 820px) {
  .reader-layout {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .toc {
    position: static;
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .toc-label {
    display: none;
  }

  .article {
    padding: 24px 20px;
  }
}
</style>
