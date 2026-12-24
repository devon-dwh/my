<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import TurnstileWidget from "../components/TurnstileWidget.vue";
import { messageService, type Message, type MessageInput } from "../services/bookmarkService";

const messages = ref<Message[]>([]);
const loading = ref(true);
const error = ref<string | null>(null);
const submitting = ref(false);
const toastVisible = ref(false);
const turnstileRef = ref<InstanceType<typeof TurnstileWidget> | null>(null);
const turnstileToken = ref("");
const form = ref<MessageInput>({ name: "", content: "" });

const isFormValid = computed(() =>
  form.value.name.trim().length > 0 &&
  form.value.content.trim().length > 0 &&
  turnstileToken.value.length > 0,
);

const loadMessages = async () => {
  loading.value = true;
  error.value = null;
  try {
    const result = await messageService.getAllMessages();
    if (result.success && result.data) {
      messages.value = (result.data.messages ?? []).sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
    } else {
      messages.value = [];
      error.value = "留言暂时未能同步，请稍后刷新重试。";
    }
  } catch {
    messages.value = [];
    error.value = "留言暂时未能同步，请稍后刷新重试。";
  } finally {
    loading.value = false;
  }
};

const submitMessage = async () => {
  if (!isFormValid.value || submitting.value) return;
  submitting.value = true;
  error.value = null;
  try {
    const result = await messageService.addMessage({
      name: form.value.name.trim(),
      content: form.value.content.trim(),
      turnstileToken: turnstileToken.value,
    });
    if (result.success) {
      form.value = { name: "", content: "" };
      turnstileToken.value = "";
      turnstileRef.value?.reset();
      await loadMessages();
      toastVisible.value = true;
      window.setTimeout(() => (toastVisible.value = false), 2600);
    } else {
      error.value = result.error || "留言发送失败，请稍后再试。";
      turnstileToken.value = "";
      turnstileRef.value?.reset();
    }
  } catch {
    error.value = "留言发送失败，请稍后再试。";
    turnstileToken.value = "";
    turnstileRef.value?.reset();
  } finally {
    submitting.value = false;
  }
};

const formatDate = (value: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "未知时间";
  return date.toLocaleString("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
};

onMounted(loadMessages);
</script>

<template>
  <div class="page-shell">
    <div class="container">
      <header class="page-head">
        <div>
          <h1 class="page-title">留言墙</h1>
          <p class="page-lead">把想说的话留在这里，每条字迹都会按时间归档。</p>
        </div>
        <div class="page-actions">
          <span class="badge mono tabular">共 {{ messages.length }} 条</span>
          <button class="btn btn-secondary btn-sm" type="button" :disabled="loading" @click="loadMessages">
            {{ loading ? "刷新中…" : "刷新" }}
          </button>
        </div>
      </header>

      <div class="message-layout">
        <form class="message-form surface" @submit.prevent="submitMessage">
          <h2>写下留言</h2>

          <label class="field">
            <span class="field-label">称呼</span>
            <input v-model="form.name" maxlength="20" placeholder="你的名字" required />
          </label>

          <label class="field">
            <span class="field-label">
              <span>内容</span>
              <span class="field-hint mono tabular">{{ form.content.length }} / 500</span>
            </span>
            <textarea v-model="form.content" maxlength="500" rows="5" placeholder="写下想留下的话" required />
          </label>

          <TurnstileWidget
            ref="turnstileRef"
            @verified="turnstileToken = $event"
            @expired="turnstileToken = ''"
            @error="turnstileToken = ''"
          />

          <button class="btn" type="submit" :disabled="!isFormValid || submitting">
            {{ submitting ? "发送中…" : "发布留言" }}
          </button>
        </form>

        <section class="message-feed" aria-label="留言列表">
          <div v-if="error" class="alert" role="alert">
            <span>{{ error }}</span>
            <button class="alert-dismiss" type="button" @click="error = null">关闭</button>
          </div>

          <div v-if="loading" class="state-box surface">
            <div class="spinner" />
            <p>正在加载留言…</p>
          </div>

          <div v-else-if="messages.length" class="feed-list">
            <article v-for="message in messages" :key="message.id" class="feed-row">
              <div class="feed-avatar" aria-hidden="true">{{ message.name.charAt(0).toUpperCase() }}</div>
              <div class="feed-body">
                <div class="feed-meta">
                  <strong>{{ message.name }}</strong>
                  <time class="mono tabular" :datetime="message.createdAt">{{ formatDate(message.createdAt) }}</time>
                </div>
                <p>{{ message.content }}</p>
              </div>
            </article>
          </div>

          <div v-else class="state-box surface">
            <p>还没有留言，第一条可以从这里开始。</p>
          </div>
        </section>
      </div>
    </div>

    <div :class="['toast', { visible: toastVisible }]" role="status">留言已发布</div>
  </div>
</template>

<style scoped>
.message-layout {
  display: grid;
  grid-template-columns: minmax(300px, 400px) minmax(0, 1fr);
  gap: 32px;
  align-items: start;
}

.message-form {
  position: sticky;
  top: 84px;
  display: grid;
  gap: 16px;
  padding: 24px;
}

.message-form h2 {
  font-size: 1.15rem;
  font-weight: 700;
}

.feed-list {
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}

.feed-row {
  display: grid;
  grid-template-columns: 36px minmax(0, 1fr);
  gap: 14px;
  padding: 20px 4px;
}

.feed-row + .feed-row {
  border-top: 1px solid var(--border);
}

.feed-avatar {
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border-radius: var(--radius-xs);
  border: 1px solid var(--border);
  background-color: var(--bg-subtle);
  color: var(--ink);
  font-family: var(--font-display);
  font-size: 0.88rem;
  font-weight: 700;
}

.feed-body {
  min-width: 0;
}

.feed-meta {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.feed-meta strong {
  color: var(--ink);
  font-size: 0.94rem;
  font-weight: 600;
}

.feed-meta time {
  color: var(--ink-muted);
  font-size: 0.76rem;
}

.feed-body p {
  margin-top: 8px;
  color: var(--ink-secondary);
  white-space: pre-wrap;
  word-break: break-word;
}

.toast {
  position: fixed;
  right: 24px;
  bottom: 24px;
  z-index: 1500;
  padding: 10px 16px;
  border-radius: var(--radius-sm);
  background-color: var(--ink);
  color: var(--bg);
  font-size: 0.86rem;
  font-weight: 600;
  opacity: 0;
  pointer-events: none;
  transform: translateY(8px);
  transition: opacity var(--t-base), transform var(--t-base);
}

.toast.visible {
  opacity: 1;
  transform: translateY(0);
}

@media (max-width: 860px) {
  .message-layout {
    grid-template-columns: 1fr;
  }

  .message-form {
    position: static;
  }
}
</style>
