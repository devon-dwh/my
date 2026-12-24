<script setup lang="ts">
import { BarChart3, Check, Copy, ExternalLink, Lock, LogOut, Pencil, Plus, RefreshCw, Trash2, X } from "@lucide/vue";
import { computed, onMounted, onUnmounted, ref, watch } from "vue";
import { toast } from "vue-sonner";
import { onSpotlightMove } from "../composables/useSpotlight";
import shortLinkService, {
  type LinkRiskAssessment,
  type ShortLinkDailyStats,
  type ShortLinkInput,
  type ShortLinkStatsData,
  type ShortLinkSummary,
  type ShortLinkTotals,
} from "../services/shortLinkService";

const isAuthenticated = ref(false);
const password = ref("");
const loading = ref(false);
const refreshing = ref(false);
const error = ref<string | null>(null);
const showForm = ref(false);
const editingLink = ref<ShortLinkSummary | null>(null);
const selectedStats = ref<ShortLinkStatsData | null>(null);
const statsLoading = ref(false);
const riskLoading = ref(false);
const riskAssessment = ref<LinkRiskAssessment | null>(null);
const riskConfirmed = ref(false);
const copiedCode = ref<string | null>(null);
const links = ref<ShortLinkSummary[]>([]);
const totals = ref<ShortLinkTotals>({ totalLinks: 0, activeLinks: 0, totalClicks: 0, todayClicks: 0 });

const formData = ref<ShortLinkInput>({
  title: "",
  targetUrl: "",
  code: "",
  description: "",
  enabled: true,
  expiresAt: "",
});

const isFormValid = computed(() =>
  Boolean(
    formData.value.title.trim() &&
    formData.value.targetUrl.trim() &&
    !riskLoading.value &&
    riskAssessment.value &&
    riskAssessment.value.status !== "blocked" &&
    (riskAssessment.value.status !== "warning" || riskConfirmed.value),
  ),
);

const topReferrers = computed(() => mergeTopItems("referrers"));
const topCountries = computed(() => mergeTopItems("countries"));
const maxDailyClicks = computed(() =>
  Math.max(1, ...(selectedStats.value?.days.map((day) => day.clicks) ?? [1])),
);

const statusBadge = (link: ShortLinkSummary) =>
  shortLinkService.statusOf(link) === "active" ? "badge-success" : "badge-danger";

const riskBadge = (status?: string) => {
  if (status === "blocked") return "badge-danger";
  if (status === "warning") return "badge-warning";
  return "badge-success";
};

const authenticate = async () => {
  if (!password.value.trim()) {
    error.value = "请输入密码";
    return;
  }

  loading.value = true;
  error.value = null;
  try {
    const result = await shortLinkService.verifyAdminPassword(password.value);
    if (result.success && result.data) {
      isAuthenticated.value = true;
      links.value = result.data.links;
      totals.value = result.data.totals;
    } else {
      error.value = result.error || "密码错误";
    }
  } finally {
    loading.value = false;
  }
};

const loadLinks = async () => {
  loading.value = true;
  try {
    const result = await shortLinkService.getAllShortLinks();
    if (result.success && result.data) {
      links.value = result.data.links;
      totals.value = result.data.totals;
      error.value = null;
    } else {
      error.value = result.error || "加载失败";
    }
  } finally {
    loading.value = false;
  }
};

const refreshData = async () => {
  refreshing.value = true;
  await loadLinks();
  refreshing.value = false;
};

const resetForm = () => {
  formData.value = { title: "", targetUrl: "", code: "", description: "", enabled: true, expiresAt: "" };
  editingLink.value = null;
  riskAssessment.value = null;
  riskConfirmed.value = false;
  showForm.value = false;
};

const showAdd = () => {
  resetForm();
  showForm.value = true;
};

const showEdit = (link: ShortLinkSummary) => {
  editingLink.value = link;
  formData.value = {
    title: link.title,
    targetUrl: link.targetUrl,
    code: link.code,
    description: link.description || "",
    enabled: link.enabled,
    expiresAt: link.expiresAt ? link.expiresAt.split("T")[0] : "",
  };
  riskAssessment.value = link.risk || null;
  riskConfirmed.value = link.risk?.status !== "warning";
  showForm.value = true;
};

const runRiskCheck = async () => {
  const targetUrl = formData.value.targetUrl.trim();
  if (!targetUrl) {
    riskAssessment.value = null;
    return;
  }

  riskLoading.value = true;
  const result = await shortLinkService.assessTargetUrl(
    targetUrl,
    editingLink.value?.code || formData.value.code?.trim() || undefined,
  );
  if (result.success && result.data) {
    riskAssessment.value = result.data;
    if (result.data.status !== "warning") riskConfirmed.value = false;
  }
  riskLoading.value = false;
};

const submitForm = async () => {
  if (!isFormValid.value) return;

  try {
    const url = new URL(formData.value.targetUrl.trim());
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      toast.error("目标 URL 仅支持 http / https");
      return;
    }
  } catch {
    toast.error("无效 URL");
    return;
  }

  loading.value = true;
  const payload: ShortLinkInput = {
    title: formData.value.title.trim(),
    targetUrl: formData.value.targetUrl.trim(),
    description: formData.value.description?.trim() || undefined,
    enabled: formData.value.enabled,
    expiresAt: formData.value.expiresAt || null,
  };

  const result = editingLink.value
    ? await shortLinkService.updateShortLink(editingLink.value.code, payload)
    : await shortLinkService.createShortLink({ ...payload, code: formData.value.code?.trim() || undefined });

  if (result.success) {
    toast.success(editingLink.value ? "短链已更新" : "短链已创建");
    resetForm();
    await loadLinks();
  } else {
    toast.error(result.error || "保存失败");
  }
  loading.value = false;
};

const copyShortUrl = async (link: ShortLinkSummary) => {
  try {
    await navigator.clipboard.writeText(link.shortUrl || shortLinkService.buildShortUrl(link.code));
    copiedCode.value = link.code;
    toast.success("短链已复制");
    window.setTimeout(() => {
      if (copiedCode.value === link.code) copiedCode.value = null;
    }, 1800);
  } catch {
    toast.error("复制失败");
  }
};

const openShortUrl = (link: ShortLinkSummary) => {
  window.open(link.shortUrl || shortLinkService.buildShortUrl(link.code), "_blank", "noopener,noreferrer");
};

const showStats = async (link: ShortLinkSummary) => {
  statsLoading.value = true;
  selectedStats.value = null;
  const result = await shortLinkService.getShortLinkStats(link.code, 30);
  if (result.success && result.data) selectedStats.value = result.data;
  else toast.error(result.error || "统计加载失败");
  statsLoading.value = false;
};

const deleteLink = async (link: ShortLinkSummary) => {
  if (!confirm(`删除短链 ${link.code}？`)) return;
  loading.value = true;
  const result = await shortLinkService.deleteShortLink(link.code);
  if (result.success) {
    toast.success("短链已删除");
    if (selectedStats.value?.code === link.code) selectedStats.value = null;
    await loadLinks();
  } else {
    toast.error(result.error || "删除失败");
  }
  loading.value = false;
};

const logout = () => {
  shortLinkService.clearAdminToken();
  isAuthenticated.value = false;
  password.value = "";
  links.value = [];
  selectedStats.value = null;
  resetForm();
};

function mergeTopItems(key: "referrers" | "countries") {
  const counts = new Map<string, number>();
  selectedStats.value?.days.forEach((day: ShortLinkDailyStats) => {
    Object.entries(day[key]).forEach(([name, count]) => counts.set(name, (counts.get(name) || 0) + count));
  });
  return Array.from(counts.entries()).sort((left, right) => right[1] - left[1]).slice(0, 5);
}

let restoreBodyScroll: (() => void) | undefined;
watch(showForm, (isOpen) => {
  if (isOpen) {
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    restoreBodyScroll = () => {
      document.body.style.overflow = overflow;
    };
  } else {
    restoreBodyScroll?.();
    restoreBodyScroll = undefined;
  }
});

onUnmounted(() => {
  restoreBodyScroll?.();
});

let riskTimer: number | undefined;
watch(() => [formData.value.targetUrl, formData.value.code, editingLink.value?.code], () => {
  riskConfirmed.value = false;
  window.clearTimeout(riskTimer);
  riskTimer = window.setTimeout(runRiskCheck, 420);
});

onMounted(() => {
  const token = shortLinkService.getAdminToken();
  if (token) {
    password.value = token;
    isAuthenticated.value = true;
    loadLinks();
  }
});
</script>

<template>
  <div class="page-shell">
    <div class="container">
      <section v-if="!isAuthenticated" class="auth-gate">
        <form class="auth-card surface" @submit.prevent="authenticate">
          <div class="auth-title">
            <Lock :size="18" :stroke-width="1.8" />
            <h1>短链</h1>
          </div>
          <label class="field">
            <span class="field-label">密码</span>
            <input v-model="password" type="password" autocomplete="current-password" placeholder="输入访问密码" :disabled="loading" />
          </label>
          <p v-if="error" class="auth-error" role="alert">{{ error }}</p>
          <button class="btn" type="submit" :disabled="loading || !password.trim()">
            {{ loading ? "验证中…" : "解锁" }}
          </button>
        </form>
      </section>

      <template v-else>
        <header class="page-head">
          <div class="page-title-group">
            <h1 class="page-title">短链</h1>
            <span class="page-meta tabular">{{ totals.totalLinks }}</span>
          </div>
          <div class="page-actions">
            <button class="btn" type="button" @click="showAdd">
              <Plus :size="15" :stroke-width="2" />
              <span>新建</span>
            </button>
            <button class="btn btn-secondary btn-sm" type="button" :disabled="refreshing" @click="refreshData">
              <RefreshCw :size="14" :stroke-width="1.8" :class="{ spin: refreshing }" />
              <span>刷新</span>
            </button>
            <button class="btn btn-ghost btn-sm" type="button" @click="logout">
              <LogOut :size="14" :stroke-width="1.8" />
              <span>退出</span>
            </button>
          </div>
        </header>

        <dl class="metric-strip">
          <div class="metric-cell">
            <dt class="metric-label">总链接</dt>
            <dd class="metric-value">{{ totals.totalLinks }}</dd>
          </div>
          <div class="metric-cell">
            <dt class="metric-label">启用</dt>
            <dd class="metric-value">{{ totals.activeLinks }}</dd>
          </div>
          <div class="metric-cell">
            <dt class="metric-label">累计点击</dt>
            <dd class="metric-value">{{ totals.totalClicks }}</dd>
          </div>
          <div class="metric-cell">
            <dt class="metric-label">今日点击</dt>
            <dd class="metric-value">{{ totals.todayClicks }}</dd>
          </div>
        </dl>

        <div v-if="error" class="alert" role="alert">
          <span>{{ error }}</span>
          <button class="alert-dismiss" type="button" @click="error = null">关闭</button>
        </div>

        <div v-if="loading && !showForm" class="state-box surface">
          <div class="spinner" />
        </div>

        <section v-else-if="links.length" class="link-grid">
          <article
            v-for="link in links"
            :key="link.code"
            class="link-card spotlight-card"
            @pointermove="onSpotlightMove"
          >
            <header class="link-head">
              <div class="link-titles">
                <h2>{{ link.title }}</h2>
                <a class="mono" :href="link.targetUrl" target="_blank" rel="noopener noreferrer">
                  {{ link.targetUrl.replace(/^https?:\/\//, "") }}
                </a>
              </div>
              <div class="link-badges">
                <span :class="['badge', statusBadge(link)]">
                  {{ shortLinkService.statusLabel(shortLinkService.statusOf(link)) }}
                </span>
                <span :class="['badge', riskBadge(link.risk?.status)]">
                  {{ shortLinkService.riskLabel(link.risk?.status) }}
                </span>
              </div>
            </header>

            <div class="short-bar">
              <code class="mono">{{ link.shortUrl }}</code>
              <div class="short-bar-actions">
                <button type="button" aria-label="复制" @click="copyShortUrl(link)">
                  <Check v-if="copiedCode === link.code" :size="14" :stroke-width="2" />
                  <Copy v-else :size="14" :stroke-width="1.8" />
                </button>
                <button type="button" aria-label="打开" @click="openShortUrl(link)">
                  <ExternalLink :size="14" :stroke-width="1.8" />
                </button>
              </div>
            </div>

            <dl class="link-stats">
              <div>
                <dt>点击</dt>
                <dd class="mono tabular">{{ link.totalClicks }}</dd>
              </div>
              <div>
                <dt>今日</dt>
                <dd class="mono tabular">{{ link.todayClicks }}</dd>
              </div>
              <div>
                <dt>访客</dt>
                <dd class="mono tabular">{{ link.uniqueVisitors }}</dd>
              </div>
            </dl>

            <p v-if="link.description" class="link-desc">{{ link.description }}</p>

            <footer class="link-foot">
              <span class="mono last-seen">{{ shortLinkService.formatShortDate(link.lastAccessedAt) }}</span>
              <div class="link-actions">
                <button class="btn btn-secondary btn-sm" type="button" @click="showStats(link)">
                  <BarChart3 :size="13" :stroke-width="1.8" />
                  <span>统计</span>
                </button>
                <button class="btn btn-ghost btn-sm" type="button" aria-label="编辑" @click="showEdit(link)">
                  <Pencil :size="13" :stroke-width="1.8" />
                </button>
                <button class="btn btn-danger btn-sm" type="button" aria-label="删除" @click="deleteLink(link)">
                  <Trash2 :size="13" :stroke-width="1.8" />
                </button>
              </div>
            </footer>
          </article>
        </section>

        <div v-else class="state-box surface">
          <p>暂无短链</p>
        </div>

        <section v-if="statsLoading || selectedStats" class="stats-panel surface">
          <div v-if="statsLoading" class="state-box">
            <div class="spinner" />
          </div>
          <template v-else-if="selectedStats">
            <header class="stats-head">
              <div>
                <h2 class="mono">/s/{{ selectedStats.code }}</h2>
                <p class="stats-sub mono tabular">
                  点击 {{ selectedStats.total.totalClicks }} / 访客 {{ selectedStats.total.uniqueVisitors }} / {{ shortLinkService.formatDate(selectedStats.total.lastAccessedAt) }}
                </p>
              </div>
              <button class="btn btn-ghost btn-sm" type="button" @click="selectedStats = null">
                <X :size="15" :stroke-width="1.8" />
              </button>
            </header>

            <div class="daily-bars" aria-label="近30天点击">
              <div v-for="day in selectedStats.days" :key="day.date" class="bar-col" :title="`${day.date}: ${day.clicks}`">
                <span class="bar-fill" :style="{ height: `${Math.max(4, (day.clicks / maxDailyClicks) * 100)}%` }" />
              </div>
            </div>

            <div class="breakdown-grid">
              <div>
                <h3>来源</h3>
                <ul class="rank-list">
                  <li v-for="[name, count] in topReferrers" :key="name">
                    <span>{{ name }}</span>
                    <strong class="mono tabular">{{ count }}</strong>
                  </li>
                  <li v-if="!topReferrers.length" class="muted">暂无</li>
                </ul>
              </div>
              <div>
                <h3>地区</h3>
                <ul class="rank-list">
                  <li v-for="[name, count] in topCountries" :key="name">
                    <span>{{ name }}</span>
                    <strong class="mono tabular">{{ count }}</strong>
                  </li>
                  <li v-if="!topCountries.length" class="muted">暂无</li>
                </ul>
              </div>
            </div>
          </template>
        </section>
      </template>
    </div>

    <Teleport to="body">
      <div v-if="showForm" class="modal-backdrop" @click="resetForm">
        <form class="modal-card" role="dialog" aria-modal="true" aria-labelledby="shortlink-form-title" @click.stop @submit.prevent="submitForm">
          <div class="modal-head">
            <h2 id="shortlink-form-title">{{ editingLink ? "编辑短链" : "新建短链" }}</h2>
            <button class="btn btn-ghost btn-sm" type="button" @click="resetForm">
              <X :size="16" :stroke-width="1.8" />
            </button>
          </div>

          <div class="modal-body">
            <label class="field">
              <span class="field-label">标题</span>
              <input v-model="formData.title" required placeholder="名称" />
            </label>

            <label class="field">
              <span class="field-label">目标 URL</span>
              <input v-model="formData.targetUrl" type="url" required placeholder="https://example.com" />
            </label>

            <div v-if="riskLoading || riskAssessment" class="risk-box">
              <span v-if="riskLoading" class="badge">检测中…</span>
              <template v-else-if="riskAssessment">
                <div>
                  <span :class="['badge', riskBadge(riskAssessment.status)]">
                    {{ shortLinkService.riskLabel(riskAssessment.status) }} · {{ riskAssessment.score }}
                  </span>
                </div>
                <div class="risk-tags">
                  <span v-for="reason in riskAssessment.reasons" :key="reason.code" class="badge">{{ reason.message }}</span>
                  <span v-if="riskAssessment.reasons.length === 0" class="badge badge-success">通过</span>
                </div>
                <label v-if="riskAssessment.status === 'warning'" class="check-row">
                  <input v-model="riskConfirmed" type="checkbox" />
                  <span>确认保存提醒链接</span>
                </label>
              </template>
            </div>

            <div class="form-split">
              <label class="field">
                <span class="field-label">短码</span>
                <input v-model="formData.code" :disabled="!!editingLink" placeholder="留空自动生成" />
              </label>
              <label class="field">
                <span class="field-label">过期时间</span>
                <input v-model="formData.expiresAt" type="date" />
              </label>
            </div>

            <label class="field">
              <span class="field-label">备注</span>
              <textarea v-model="formData.description" rows="2" placeholder="可选" />
            </label>

            <label class="check-row">
              <input v-model="formData.enabled" type="checkbox" />
              <span>启用</span>
            </label>
          </div>

          <div class="modal-foot">
            <button class="btn btn-secondary" type="button" @click="resetForm">取消</button>
            <button class="btn" type="submit" :disabled="loading || !isFormValid">
              {{ loading ? "保存中…" : "保存" }}
            </button>
          </div>
        </form>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.spin {
  animation: spin 0.8s linear infinite;
}

.auth-title {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--ink);
}

.link-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 336px), 1fr));
  gap: 14px;
}

.link-card {
  display: flex;
  flex-direction: column;
  gap: 15px;
  padding: 20px;
  min-width: 0;
}

.link-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  min-width: 0;
}

.link-titles {
  min-width: 0;
  flex: 1;
}

.link-titles h2 {
  font-size: 1.02rem;
  font-weight: 700;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.link-titles a {
  display: block;
  margin-top: 2px;
  color: var(--ink-muted);
  font-size: 0.74rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.link-titles a:hover {
  color: var(--accent);
}

.link-badges {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

.short-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  border: 1px solid var(--border);
  border-radius: var(--radius-xs);
  background-color: var(--bg-subtle);
  min-width: 0;
}

.short-bar code {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 0.76rem;
  color: var(--ink);
}

.short-bar-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.short-bar-actions button {
  display: inline-grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border-radius: var(--radius-xs);
  color: var(--ink-secondary);
  transition: color var(--t-fast), background-color var(--t-fast);
}

.short-bar-actions button:hover {
  color: var(--accent);
  background-color: var(--bg-elevated);
}

.link-stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}

.link-stats > div {
  padding: 10px 0;
  display: grid;
  gap: 2px;
}

.link-stats dt {
  color: var(--ink-muted);
  font-size: 0.72rem;
}

.link-stats dd {
  color: var(--ink);
  font-size: 0.96rem;
  font-weight: 600;
}

.link-desc {
  color: var(--ink-secondary);
  font-size: 0.84rem;
}

.link-foot {
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.last-seen {
  color: var(--ink-muted);
  font-size: 0.72rem;
}

.link-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}

.stats-panel {
  margin-top: 22px;
  padding: 22px;
  display: grid;
  gap: 18px;
}

.stats-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
}

.stats-head h2 {
  font-size: 1.2rem;
}

.stats-sub {
  margin-top: 4px;
  color: var(--ink-muted);
  font-size: 0.78rem;
}

.daily-bars {
  height: 112px;
  display: grid;
  grid-template-columns: repeat(30, minmax(0, 1fr));
  align-items: end;
  gap: 4px;
  padding: 12px 0;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}

.bar-col {
  height: 100%;
  display: flex;
  align-items: flex-end;
}

.bar-fill {
  width: 100%;
  background-color: var(--accent);
  border-radius: 3px 3px 0 0;
}

.breakdown-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 22px;
}

.breakdown-grid h3 {
  font-size: 0.9rem;
  font-weight: 700;
  margin-bottom: 8px;
}

.rank-list {
  list-style: none;
  border-top: 1px solid var(--border);
}

.rank-list li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 0;
  border-bottom: 1px solid var(--border);
  font-size: 0.84rem;
  color: var(--ink-secondary);
}

.rank-list li.muted {
  color: var(--ink-muted);
}

.risk-box {
  display: grid;
  gap: 8px;
  padding: 12px 14px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background-color: var(--bg-subtle);
}

.risk-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.check-row {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--ink-secondary);
  font-size: 0.84rem;
  cursor: pointer;
}

.check-row input {
  width: 15px;
  height: 15px;
  accent-color: var(--accent);
}

.form-split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

@media (max-width: 720px) {
  .breakdown-grid,
  .form-split {
    grid-template-columns: 1fr;
  }
}
</style>
