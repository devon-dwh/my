<script setup lang="ts">
import { Lock, LogOut, Pencil, Plus, Trash2, X } from "@lucide/vue";
import { computed, onMounted, ref } from "vue";
import { toast } from "vue-sonner";
import { onSpotlightMove } from "../composables/useSpotlight";
import { bookmarkService, type Website } from "../services/bookmarkService";

const isAuthenticated = ref(false);
const password = ref("");
const websites = ref<Website[]>([]);
const loading = ref(false);
const error = ref<string | null>(null);
const showAddForm = ref(false);
const editingWebsite = ref<Website | null>(null);

const formData = ref({
  name: "",
  description: "",
  url: "",
  icon: "LK",
  category: "",
  color: "#2f55ff",
});

const categories = ["开发工具", "系统工具", "效率工具", "设计工具", "学习资源", "娱乐", "其他"];
const isFormValid = computed(() =>
  Boolean(formData.value.name.trim() && formData.value.url.trim() && formData.value.description.trim()),
);

const authenticate = async () => {
  if (!password.value.trim()) {
    error.value = "请输入密码";
    return;
  }
  loading.value = true;
  error.value = null;
  try {
    const ok = await bookmarkService.verifyAdminPassword(password.value);
    if (ok) {
      bookmarkService.setAdminToken(password.value.trim());
      isAuthenticated.value = true;
      await loadWebsites();
    } else {
      error.value = "密码错误";
    }
  } catch {
    error.value = "登录失败";
  } finally {
    loading.value = false;
  }
};

const loadWebsites = async () => {
  loading.value = true;
  try {
    const result = await bookmarkService.getAllBookmarks();
    websites.value = result.success && result.data ? result.data : [];
    if (!result.success) error.value = result.error || "加载失败";
  } catch {
    error.value = "加载失败";
  } finally {
    loading.value = false;
  }
};

const resetForm = () => {
  formData.value = { name: "", description: "", url: "", icon: "LK", category: "", color: "#2f55ff" };
  editingWebsite.value = null;
  showAddForm.value = false;
};

const showAdd = () => {
  resetForm();
  showAddForm.value = true;
};

const showEdit = (website: Website) => {
  formData.value = {
    name: website.name,
    description: website.description,
    url: website.url,
    icon: website.icon,
    category: website.category,
    color: website.color || "#2f55ff",
  };
  editingWebsite.value = website;
  showAddForm.value = true;
};

const submitForm = async () => {
  if (!isFormValid.value) return;
  try {
    new URL(formData.value.url);
  } catch {
    toast.error("无效 URL");
    return;
  }
  loading.value = true;
  try {
    const result = editingWebsite.value
      ? await bookmarkService.updateBookmark(editingWebsite.value.id, formData.value)
      : await bookmarkService.addBookmark(formData.value);
    if (result.success) {
      toast.success(editingWebsite.value ? "收藏已更新" : "收藏已添加");
      await loadWebsites();
      resetForm();
    } else {
      toast.error(result.error || "保存失败");
    }
  } catch {
    toast.error("保存失败");
  } finally {
    loading.value = false;
  }
};

const deleteWebsite = async (website: Website) => {
  if (!confirm(`删除 ${website.name}？`)) return;
  loading.value = true;
  try {
    const result = await bookmarkService.deleteBookmark(website.id);
    if (result.success) {
      toast.success("收藏已删除");
      await loadWebsites();
    } else {
      toast.error(result.error || "删除失败");
    }
  } catch {
    toast.error("删除失败");
  } finally {
    loading.value = false;
  }
};

const logout = () => {
  bookmarkService.clearAdminToken();
  isAuthenticated.value = false;
  password.value = "";
  websites.value = [];
  resetForm();
};

onMounted(() => {
  const token = bookmarkService.getAdminToken();
  if (token) {
    password.value = token;
    isAuthenticated.value = true;
    loadWebsites();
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
            <h1>后台</h1>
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
            <h1 class="page-title">后台</h1>
            <span class="page-meta tabular">{{ websites.length }}</span>
          </div>
          <div class="page-actions">
            <button class="btn" type="button" @click="showAdd">
              <Plus :size="15" :stroke-width="2" />
              <span>添加</span>
            </button>
            <button class="btn btn-ghost btn-sm" type="button" @click="logout">
              <LogOut :size="14" :stroke-width="1.8" />
              <span>退出</span>
            </button>
          </div>
        </header>

        <div v-if="error" class="alert" role="alert">
          <span>{{ error }}</span>
          <button class="alert-dismiss" type="button" @click="error = null">关闭</button>
        </div>

        <div v-if="loading && !showAddForm" class="state-box surface">
          <div class="spinner" />
        </div>

        <section v-else-if="websites.length" class="admin-grid">
          <article
            v-for="website in websites"
            :key="website.id"
            class="admin-card spotlight-card"
            @pointermove="onSpotlightMove"
          >
            <div class="row-main">
              <span class="site-mark mono">{{ (website.icon || website.name.slice(0, 2)).slice(0, 2).toUpperCase() }}</span>
              <div class="row-copy">
                <div class="row-title">
                  <h2>{{ website.name }}</h2>
                  <span class="badge">{{ website.category || "其他" }}</span>
                </div>
                <p>{{ website.description }}</p>
                <a class="row-url mono" :href="website.url" target="_blank" rel="noopener noreferrer">{{ website.url }}</a>
              </div>
            </div>

            <div class="row-actions">
              <button class="btn btn-secondary btn-sm" type="button" aria-label="编辑" @click="showEdit(website)">
                <Pencil :size="13" :stroke-width="1.8" />
                <span>编辑</span>
              </button>
              <button class="btn btn-danger btn-sm" type="button" aria-label="删除" @click="deleteWebsite(website)">
                <Trash2 :size="13" :stroke-width="1.8" />
              </button>
            </div>
          </article>
        </section>

        <div v-else class="state-box surface">
          <p>暂无记录</p>
        </div>
      </template>
    </div>

    <Teleport to="body">
      <div v-if="showAddForm" class="modal-backdrop" @click="resetForm">
        <form class="modal-card" role="dialog" aria-modal="true" @click.stop @submit.prevent="submitForm">
          <div class="modal-head">
            <h2>{{ editingWebsite ? "编辑收藏" : "添加收藏" }}</h2>
            <button class="btn btn-ghost btn-sm" type="button" @click="resetForm">
              <X :size="16" :stroke-width="1.8" />
            </button>
          </div>

          <div class="modal-body">
            <div class="form-split">
              <label class="field">
                <span class="field-label">名称</span>
                <input v-model="formData.name" required placeholder="GitHub" />
              </label>
              <label class="field">
                <span class="field-label">缩写</span>
                <input v-model="formData.icon" maxlength="2" placeholder="GH" />
              </label>
            </div>

            <label class="field">
              <span class="field-label">描述</span>
              <textarea v-model="formData.description" required rows="3" placeholder="简短描述" />
            </label>

            <label class="field">
              <span class="field-label">网址</span>
              <input v-model="formData.url" type="url" required placeholder="https://example.com" />
            </label>

            <div class="form-split">
              <label class="field">
                <span class="field-label">分类</span>
                <select v-model="formData.category">
                  <option value="">选择分类</option>
                  <option v-for="category in categories" :key="category" :value="category">{{ category }}</option>
                </select>
              </label>
              <label class="field">
                <span class="field-label">色标</span>
                <input v-model="formData.color" class="color-input" type="color" />
              </label>
            </div>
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
.auth-title {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--ink);
}

.admin-grid {
  display: grid;
  gap: 12px;
}

.admin-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 18px 20px;
}

.row-main {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  min-width: 0;
}

.site-mark {
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border: 1px solid var(--border);
  border-radius: var(--radius-xs);
  background-color: var(--bg-subtle);
  color: var(--ink);
  font-size: 0.76rem;
  font-weight: 600;
}

.row-copy {
  min-width: 0;
}

.row-title {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.row-title h2 {
  font-size: 0.98rem;
  font-weight: 700;
}

.row-copy p {
  margin-top: 4px;
  color: var(--ink-secondary);
  font-size: 0.86rem;
}

.row-url {
  display: inline-block;
  margin-top: 4px;
  color: var(--ink-muted);
  font-size: 0.74rem;
  word-break: break-all;
}

.row-url:hover {
  color: var(--accent);
}

.row-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.form-split {
  display: grid;
  grid-template-columns: 1fr 120px;
  gap: 12px;
}

.color-input {
  width: 100%;
  height: 40px;
  padding: 4px;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
  background-color: var(--bg-elevated);
  cursor: pointer;
}

@media (max-width: 720px) {
  .admin-card {
    flex-direction: column;
    align-items: flex-start;
  }

  .form-split {
    grid-template-columns: 1fr;
  }
}
</style>
