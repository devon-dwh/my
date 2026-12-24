<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from "vue";
import ServiceLogo from "../components/ServiceLogo.vue";
import apiKeyService, { type ApiKey, type ApiKeyInput } from "../services/apiKeyService";

const providers = [
  { id: "custom", name: "自定义", site: "" },
  { id: "deepseek", name: "DeepSeek", site: "https://platform.deepseek.com" },
  { id: "openai", name: "OpenAI", site: "https://platform.openai.com" },
  { id: "anthropic", name: "Anthropic", site: "https://console.anthropic.com" },
  { id: "gemini", name: "Gemini", site: "https://aistudio.google.com" },
  { id: "github", name: "GitHub", site: "https://github.com" },
];

const isAuthenticated = ref(false);
const password = ref("");
const apiKeys = ref<ApiKey[]>([]);
const loading = ref(false);
const refreshing = ref(false);
const error = ref<string | null>(null);
const formError = ref<string | null>(null);
const notice = ref<string | null>(null);
const showAddForm = ref(false);
const editingKey = ref<ApiKey | null>(null);
const revealedKeys = ref(new Set<number>());
const balanceLoading = ref(new Set<number>());
const balanceErrors = ref<Record<number, string>>({});
const search = ref("");

const emptyForm = (): ApiKeyInput => ({
  website: "",
  mainSite: "",
  apiKey: "",
  balance: 0,
  currency: "USD",
  provider: "custom",
  logoUrl: "",
  expiryDate: "",
});
const formData = ref<ApiKeyInput>(emptyForm());

const providerOf = (key: ApiKey) => {
  if (key.provider && key.provider !== "custom") return key.provider;
  try {
    const host = new URL(key.mainSite).hostname;
    if (host === "deepseek.com" || host.endsWith(".deepseek.com")) return "deepseek";
  } catch {
    // Legacy records may not have a valid URL.
  }
  return "custom";
};

const activeKeys = computed(() =>
  apiKeys.value.filter((key) => apiKeyService.getKeyStatus(key.expiryDate) !== "expired").length,
);

const balances = computed(() => {
  const totals = new Map<string, number>();
  apiKeys.value.forEach((key) => {
    const currency = key.currency || "USD";
    totals.set(currency, (totals.get(currency) || 0) + key.balance);
  });
  return [...totals];
});

const filteredKeys = computed(() =>
  apiKeys.value.filter((key) =>
    `${key.website} ${key.mainSite}`.toLowerCase().includes(search.value.trim().toLowerCase()),
  ),
);

const isFormValid = computed(() =>
  Boolean(
    formData.value.website.trim() &&
    formData.value.mainSite.trim() &&
    formData.value.apiKey.trim() &&
    Number.isFinite(formData.value.balance),
  ),
);

const statusClass = (date: string) => {
  if (!date) return "badge-success";
  const status = apiKeyService.getKeyStatus(date);
  return status === "expired" ? "badge-danger" : status === "expiring" ? "badge-warning" : "badge-success";
};

const statusLabel = (date: string) =>
  !date ? "长期有效" : ({ active: "有效", expiring: "即将过期", expired: "已过期" }[apiKeyService.getKeyStatus(date)]);

const siteLabel = (site: string) => site.replace(/^https?:\/\//, "").replace(/\/$/, "");
const updatedLabel = (date?: string) =>
  date ? new Date(date).toLocaleString("zh-CN", { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false }) : "尚未同步";

const loadApiKeys = async () => {
  loading.value = true;
  try {
    const result = await apiKeyService.getAllApiKeys();
    if (result.success && result.data) {
      apiKeys.value = result.data;
      error.value = null;
    } else {
      error.value = result.error || "密钥列表加载失败";
    }
  } finally {
    loading.value = false;
  }
};

const authenticate = async () => {
  if (!password.value.trim()) return;
  loading.value = true;
  error.value = null;
  try {
    if (await apiKeyService.verifyAdminPassword(password.value)) {
      isAuthenticated.value = true;
      await loadApiKeys();
    } else {
      error.value = "密码错误或验证失败";
    }
  } finally {
    loading.value = false;
  }
};

const refreshData = async () => {
  refreshing.value = true;
  try {
    await loadApiKeys();
  } finally {
    refreshing.value = false;
  }
};

const resetForm = () => {
  showAddForm.value = false;
  editingKey.value = null;
  formError.value = null;
  formData.value = emptyForm();
};

const showAdd = () => {
  resetForm();
  showAddForm.value = true;
};

const showEdit = (key: ApiKey) => {
  editingKey.value = key;
  formError.value = null;
  formData.value = {
    website: key.website,
    mainSite: key.mainSite,
    apiKey: key.apiKey,
    balance: key.balance,
    currency: key.currency || "USD",
    provider: providerOf(key),
    logoUrl: key.logoUrl || "",
    expiryDate: key.expiryDate?.split("T")[0] || "",
  };
  showAddForm.value = true;
};

const selectProvider = (id: string) => {
  const previous = providers.find((item) => item.id === formData.value.provider);
  const provider = providers.find((item) => item.id === id)!;
  if (!formData.value.website || formData.value.website === previous?.name) {
    formData.value.website = id === "custom" ? "" : provider.name;
  }
  if (!formData.value.mainSite || formData.value.mainSite === previous?.site) {
    formData.value.mainSite = provider.site;
  }
  formData.value.provider = id;
};

const submitForm = async () => {
  if (!isFormValid.value || loading.value) return;
  formError.value = null;
  try {
    const site = new URL(formData.value.mainSite);
    if (!["http:", "https:"].includes(site.protocol)) throw new Error();
    if (formData.value.logoUrl && new URL(formData.value.logoUrl).protocol !== "https:") throw new Error();
  } catch {
    formError.value = "请输入有效官网 URL；自定义 Logo 需为 HTTPS 地址";
    return;
  }
  loading.value = true;
  try {
    const payload = {
      ...formData.value,
      website: formData.value.website.trim(),
      mainSite: formData.value.mainSite.trim(),
      apiKey: formData.value.apiKey.trim(),
      logoUrl: formData.value.logoUrl?.trim() || "",
    };
    const result = editingKey.value
      ? await apiKeyService.updateApiKey(editingKey.value.id, payload)
      : await apiKeyService.addApiKey(payload);
    if (result.success) {
      notice.value = editingKey.value ? "密钥已更新" : "密钥已添加";
      resetForm();
      await loadApiKeys();
    } else {
      formError.value = result.error || "密钥保存失败";
    }
  } finally {
    loading.value = false;
  }
};

const refreshBalance = async (key: ApiKey) => {
  if (balanceLoading.value.has(key.id)) return;
  balanceLoading.value.add(key.id);
  delete balanceErrors.value[key.id];
  try {
    const previousKey = key.apiKey;
    const result = await apiKeyService.refreshBalance(key);
    if (result.success && result.data) {
      if (key.apiKey !== previousKey) return;
      Object.assign(key, {
        balance: result.data.balance,
        currency: result.data.currency,
        balanceUpdatedAt: result.data.balanceUpdatedAt,
      });
      notice.value = `${key.website} 官方余额已同步`;
    } else {
      balanceErrors.value[key.id] = result.error || "余额刷新失败，原余额已保留";
    }
  } finally {
    balanceLoading.value.delete(key.id);
  }
};

const deleteKey = async (key: ApiKey) => {
  if (!confirm(`确定删除 ${key.website} 的密钥？`)) return;
  const result = await apiKeyService.deleteApiKey(key.id);
  if (result.success) {
    apiKeys.value = apiKeys.value.filter((item) => item.id !== key.id);
    revealedKeys.value.delete(key.id);
    notice.value = "密钥已删除";
  } else {
    error.value = result.error || "删除失败";
  }
};

const toggleReveal = (id: number) => {
  if (revealedKeys.value.has(id)) revealedKeys.value.delete(id);
  else revealedKeys.value.add(id);
};

const copyKey = async (value: string) => {
  try {
    await navigator.clipboard.writeText(value);
    notice.value = "密钥已复制到剪贴板";
  } catch {
    error.value = "复制失败，请检查浏览器剪贴板权限";
  }
};

const logout = () => {
  apiKeyService.clearAdminToken();
  isAuthenticated.value = false;
  password.value = "";
  apiKeys.value = [];
  revealedKeys.value.clear();
  resetForm();
};

let restoreScroll: (() => void) | undefined;
watch(showAddForm, (open) => {
  if (open) {
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    restoreScroll = () => {
      document.body.style.overflow = overflow;
    };
  } else {
    restoreScroll?.();
    restoreScroll = undefined;
  }
});

onUnmounted(() => restoreScroll?.());
onMounted(() => {
  if (apiKeyService.getAdminToken()) {
    isAuthenticated.value = true;
    loadApiKeys();
  }
});
</script>

<template>
  <div class="page-shell">
    <div class="container">
      <section v-if="!isAuthenticated" class="auth-gate">
        <div>
          <h1 class="page-title">API 密钥</h1>
          <p class="page-lead">统一收纳各平台 API 密钥、账户余额与有效期，支持 DeepSeek 余额同步。</p>
        </div>
        <form class="auth-card surface" @submit.prevent="authenticate">
          <h2>管理员登录</h2>
          <label class="field">
            <span class="field-label">管理员密码</span>
            <input
              v-model="password"
              type="password"
              autocomplete="current-password"
              placeholder="输入密码"
              :disabled="loading"
            />
          </label>
          <p v-if="error" class="auth-error" role="alert">{{ error }}</p>
          <button class="btn" type="submit" :disabled="loading || !password.trim()">
            {{ loading ? "验证中…" : "解锁密钥库" }}
          </button>
        </form>
      </section>

      <template v-else>
        <header class="page-head">
          <div>
            <h1 class="page-title">API 密钥</h1>
            <p class="page-lead">集中管理第三方服务凭证与余额记录，不同币种独立汇总。</p>
          </div>
          <div class="page-actions">
            <button class="btn" type="button" @click="showAdd">添加密钥</button>
            <button class="btn btn-secondary" type="button" :disabled="refreshing" @click="refreshData">
              {{ refreshing ? "读取中…" : "刷新" }}
            </button>
            <button class="btn btn-ghost" type="button" @click="logout">退出</button>
          </div>
        </header>

        <dl class="metric-strip key-summary" aria-label="密钥概览">
          <div class="metric-cell">
            <dt class="metric-label">总密钥数</dt>
            <dd class="metric-value">{{ apiKeys.length }}</dd>
          </div>
          <div class="metric-cell">
            <dt class="metric-label">有效可用</dt>
            <dd class="metric-value">{{ activeKeys }}</dd>
          </div>
          <div class="metric-cell balance-summary-cell">
            <dt class="metric-label">记录余额汇总</dt>
            <dd class="balance-summary-values">
              <span v-for="[currency, amount] in balances" :key="currency" class="mono tabular">
                {{ apiKeyService.formatBalance(amount, currency) }}
                <small>{{ currency }}</small>
              </span>
              <span v-if="!balances.length" class="mono">-</span>
            </dd>
          </div>
        </dl>

        <div class="toolbar">
          <span class="toolbar-count mono tabular">显示 {{ filteredKeys.length }} / {{ apiKeys.length }}</span>
          <input
            v-model="search"
            class="toolbar-search"
            type="search"
            placeholder="搜索服务名或官网…"
            aria-label="搜索服务或网址"
          />
        </div>

        <div v-if="notice" class="alert alert-success" role="status">
          <span>{{ notice }}</span>
          <button class="alert-dismiss" type="button" @click="notice = null">关闭</button>
        </div>

        <div v-if="error" class="alert" role="alert">
          <span>{{ error }}</span>
          <button class="alert-dismiss" type="button" @click="error = null">关闭</button>
        </div>

        <div v-if="loading && !showAddForm" class="state-box surface">
          <div class="spinner" />
          <p>正在读取密钥…</p>
        </div>

        <section v-else-if="filteredKeys.length" class="key-grid">
          <article v-for="key in filteredKeys" :key="key.id" class="key-card surface">
            <header class="key-top">
              <ServiceLogo :provider="providerOf(key)" :name="key.website" :url="key.logoUrl" />
              <div class="key-identity">
                <h2>{{ key.website }}</h2>
                <a class="mono" :href="key.mainSite" target="_blank" rel="noopener noreferrer" :title="key.mainSite">
                  {{ siteLabel(key.mainSite) }}
                </a>
              </div>
              <span :class="['badge', statusClass(key.expiryDate)]">{{ statusLabel(key.expiryDate) }}</span>
            </header>

            <div class="key-balance">
              <div>
                <span class="meta-label">{{ key.balanceUpdatedAt ? "账户余额" : "记录余额" }}</span>
                <p class="balance-num mono tabular">
                  {{ apiKeyService.formatBalance(key.balance, key.currency || "USD") }}
                  <small>{{ key.currency || "USD" }}</small>
                </p>
              </div>
              <button
                v-if="providerOf(key) === 'deepseek'"
                class="btn btn-secondary btn-sm"
                type="button"
                :disabled="balanceLoading.has(key.id)"
                @click="refreshBalance(key)"
              >
                {{ balanceLoading.has(key.id) ? "同步中…" : "同步余额" }}
              </button>
              <span v-else class="badge">手动维护</span>
            </div>

            <p v-if="balanceErrors[key.id]" class="balance-error" role="alert">{{ balanceErrors[key.id] }}</p>

            <div class="key-secret">
              <code class="mono">{{ revealedKeys.has(key.id) ? key.apiKey : apiKeyService.maskApiKey(key.apiKey) }}</code>
              <div class="secret-actions">
                <button
                  type="button"
                  :aria-pressed="revealedKeys.has(key.id)"
                  @click="toggleReveal(key.id)"
                >
                  {{ revealedKeys.has(key.id) ? "隐藏" : "显示" }}
                </button>
                <button type="button" @click="copyKey(key.apiKey)">复制</button>
              </div>
            </div>

            <div class="key-meta-row">
              <span>
                <small>有效期</small>
                <strong class="mono tabular">{{ key.expiryDate ? key.expiryDate.split("T")[0] : "未设置" }}</strong>
              </span>
              <span>
                <small>{{ providerOf(key) === "deepseek" ? "余额同步" : "最近更新" }}</small>
                <strong class="mono tabular">
                  {{ updatedLabel(key.balanceUpdatedAt || (providerOf(key) !== "deepseek" ? key.updatedAt : undefined)) }}
                </strong>
              </span>
            </div>

            <footer class="key-foot">
              <span class="mono key-id">#{{ String(key.id).padStart(3, "0") }}</span>
              <div class="key-foot-actions">
                <button class="btn btn-ghost btn-sm" type="button" @click="showEdit(key)">编辑</button>
                <button class="btn btn-danger btn-sm" type="button" @click="deleteKey(key)">删除</button>
              </div>
            </footer>
          </article>
        </section>

        <div v-else class="state-box surface">
          <p>{{ search ? "没有找到匹配的密钥记录。" : "还没有密钥，点击添加第一条。" }}</p>
          <button v-if="!search" class="btn btn-secondary btn-sm" type="button" @click="showAdd">添加密钥</button>
        </div>
      </template>
    </div>

    <Teleport to="body">
      <div v-if="showAddForm" class="modal-backdrop" @click="resetForm">
        <form class="modal-card" role="dialog" aria-modal="true" aria-labelledby="key-form-title" @click.stop @submit.prevent="submitForm">
          <div class="modal-head">
            <h2 id="key-form-title">{{ editingKey ? "编辑密钥" : "添加密钥" }}</h2>
            <button class="btn btn-ghost btn-sm" type="button" @click="resetForm">关闭</button>
          </div>

          <div class="modal-body">
            <div class="field">
              <span class="field-label">服务商预设</span>
              <div class="provider-grid">
                <button
                  v-for="provider in providers"
                  :key="provider.id"
                  type="button"
                  :class="['provider-btn', { selected: formData.provider === provider.id }]"
                  :aria-pressed="formData.provider === provider.id"
                  @click="selectProvider(provider.id)"
                >
                  <ServiceLogo :provider="provider.id" :name="provider.name" />
                  <span>{{ provider.name }}</span>
                </button>
              </div>
            </div>

            <div class="logo-row">
              <ServiceLogo :provider="formData.provider" :name="formData.website" :url="formData.logoUrl" />
              <label class="field">
                <span class="field-label">
                  <span>自定义 Logo URL</span>
                  <span class="field-hint">可选，HTTPS</span>
                </span>
                <input v-model="formData.logoUrl" type="url" placeholder="https://example.com/logo.png" />
              </label>
            </div>

            <label class="field">
              <span class="field-label">服务名称</span>
              <input v-model="formData.website" required placeholder="例如 DeepSeek 主账号" />
            </label>

            <label class="field">
              <span class="field-label">官网 URL</span>
              <input v-model="formData.mainSite" type="url" required placeholder="https://platform.deepseek.com" />
            </label>

            <label class="field">
              <span class="field-label">API Key</span>
              <input v-model="formData.apiKey" type="password" required autocomplete="off" spellcheck="false" placeholder="sk-..." />
            </label>

            <div class="form-split">
              <label class="field">
                <span class="field-label">记录余额</span>
                <input v-model.number="formData.balance" type="number" step="any" required />
              </label>
              <label class="field">
                <span class="field-label">币种</span>
                <select v-model="formData.currency">
                  <option value="USD">USD 美元</option>
                  <option value="CNY">CNY 人民币</option>
                </select>
              </label>
            </div>

            <label class="field">
              <span class="field-label">
                <span>有效期</span>
                <span class="field-hint">可选</span>
              </span>
              <input v-model="formData.expiryDate" type="date" />
            </label>

            <p v-if="formData.provider === 'deepseek'" class="field-hint">
              保存后可在列表中一键同步 DeepSeek 官方余额，币种以官方返回为准。
            </p>
            <div v-if="formError" class="alert" role="alert">{{ formError }}</div>
          </div>

          <div class="modal-foot">
            <button class="btn btn-secondary" type="button" @click="resetForm">取消</button>
            <button class="btn" type="submit" :disabled="loading || !isFormValid">
              {{ loading ? "保存中…" : "保存密钥" }}
            </button>
          </div>
        </form>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.key-summary {
  grid-template-columns: 1fr 1fr 2fr;
}

.balance-summary-values {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 20px;
  font-size: clamp(1.25rem, 2.2vw, 1.65rem);
  font-weight: 600;
  color: var(--ink);
}

.balance-summary-values small {
  margin-left: 4px;
  color: var(--ink-muted);
  font-size: 0.72rem;
}

.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.toolbar-count {
  color: var(--ink-muted);
  font-size: 0.8rem;
}

.toolbar-search {
  width: min(300px, 100%);
}

.key-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 336px), 1fr));
  gap: 16px;
}

.key-card {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 20px;
  min-width: 0;
}

.key-top {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.key-identity {
  flex: 1;
  min-width: 0;
}

.key-identity h2 {
  font-size: 1.02rem;
  font-weight: 700;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.key-identity a {
  display: block;
  margin-top: 2px;
  color: var(--ink-muted);
  font-size: 0.74rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.key-identity a:hover {
  color: var(--accent);
}

.key-balance {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
}

.meta-label {
  display: block;
  color: var(--ink-muted);
  font-size: 0.76rem;
}

.balance-num {
  margin-top: 2px;
  font-size: 1.45rem;
  font-weight: 600;
  color: var(--ink);
  line-height: 1.2;
}

.balance-num small {
  margin-left: 4px;
  color: var(--ink-muted);
  font-size: 0.72rem;
}

.balance-error {
  color: var(--danger);
  font-size: 0.78rem;
  overflow-wrap: anywhere;
}

.key-secret {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  border: 1px solid var(--border);
  border-radius: var(--radius-xs);
  background-color: var(--bg-subtle);
  min-width: 0;
}

.key-secret code {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 0.78rem;
  color: var(--ink-secondary);
}

.secret-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.secret-actions button {
  color: var(--ink-secondary);
  font-size: 0.76rem;
  font-weight: 600;
}

.secret-actions button:hover {
  color: var(--accent);
}

.key-meta-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.key-meta-row span {
  display: grid;
  gap: 2px;
}

.key-meta-row span:last-child {
  text-align: right;
}

.key-meta-row small {
  color: var(--ink-muted);
  font-size: 0.74rem;
}

.key-meta-row strong {
  color: var(--ink-secondary);
  font-size: 0.8rem;
  font-weight: 500;
}

.key-foot {
  margin-top: auto;
  padding-top: 14px;
  border-top: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.key-id {
  color: var(--ink-muted);
  font-size: 0.74rem;
}

.key-foot-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}

.provider-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.provider-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 8px;
  border: 1px solid var(--border);
  border-radius: var(--radius-xs);
  background-color: var(--bg);
  color: var(--ink-secondary);
  font-size: 0.78rem;
  font-weight: 500;
  min-width: 0;
  transition: border-color var(--t-fast), background-color var(--t-fast), color var(--t-fast);
}

.provider-btn.selected {
  border-color: var(--ink);
  background-color: var(--bg-subtle);
  color: var(--ink);
  font-weight: 600;
}

.provider-btn :deep(.service-logo) {
  width: 24px;
  height: 24px;
  border: 0;
  font-size: 0.75rem;
}

.provider-btn :deep(svg),
.provider-btn :deep(img) {
  width: 15px;
  height: 15px;
}

.logo-row {
  display: flex;
  align-items: flex-end;
  gap: 12px;
}

.logo-row .field {
  flex: 1;
}

.form-split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

@media (max-width: 860px) {
  .key-summary {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .balance-summary-cell {
    grid-column: 1 / -1;
    border-right: 0;
    padding-left: 0 !important;
    border-top: 1px solid var(--border);
  }
}

@media (max-width: 560px) {
  .provider-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .form-split {
    grid-template-columns: 1fr;
  }
}
</style>
