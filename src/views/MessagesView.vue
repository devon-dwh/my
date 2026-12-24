<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from "vue";
import TurnstileWidget from "../components/TurnstileWidget.vue";
import { onSpotlightMove } from "../composables/useSpotlight";
import { messageService, type Message, type MessageInput } from "../services/bookmarkService";

const messages = ref<Message[]>([]);
const loading = ref(true);
const error = ref<string | null>(null);
const submitting = ref(false);
const composeOpen = ref(false);
const toastVisible = ref(false);
const turnstileRef = ref<InstanceType<typeof TurnstileWidget> | null>(null);
const nameInputRef = ref<HTMLInputElement | null>(null);
const turnstileToken = ref("");
const form = ref<MessageInput>({ name: "", content: "" });

const isFormValid = computed(() =>
  form.value.name.trim().length > 0 &&
  form.value.content.trim().length > 0 &&
  turnstileToken.value.length > 0,
);

const openCompose = async () => {
  composeOpen.value = true;
  await nextTick();
  nameInputRef.value?.focus();
};

const closeCompose = () => {
  composeOpen.value = false;
  turnstileToken.value = "";
};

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
      error.value = "同步失败";
    }
  } catch {
    messages.value = [];
    error.value = "同步失败";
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
      composeOpen.value = false;
      await loadMessages();
      toastVisible.value = true;
      window.setTimeout(() => (toastVisible.value = false), 2400);
    } else {
      error.value = result.error || "发送失败";
      turnstileToken.value = "";
      turnstileRef.value?.reset();
    }
  } catch {
    error.value = "发送失败";
    turnstileToken.value = "";
    turnstileRef.value?.reset();
  } finally {
    submitting.value = false;
  }
};

const formatRelative = (value: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  const diffSec = Math.floor((Date.now() - date.getTime()) / 1000);
  if (diffSec < 60) return "刚刚";
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)} 分钟前`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)} 小时前`;
  return date.toLocaleString("zh-CN", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
};

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === "Escape" && composeOpen.value) {
    closeCompose();
  }
};

onMounted(() => {
  window.addEventListener("keydown", onKeydown);
  loadMessages();
});

onUnmounted(() => {
  window.removeEventListener("keydown", onKeydown);
});
</script>

<template>
  <div class="page-shell">
    <div class="container">
      <header class="page-head">
        <div class="page-title-group">
          <h1 class="page-title">留言</h1>
          <span class="page-meta tabular">{{ messages.length }}</span>
        </div>

        <div class="page-actions">
          <button class="btn" type="button" @click="composeOpen ? closeCompose() : openCompose()">
            {{ composeOpen ? "收起" : "写一条" }}
          </button>
          <button class="btn btn-secondary btn-sm" type="button" :disabled="loading" @click="loadMessages">
            {{ loading ? "同步中…" : "刷新" }}
          </button>
        </div>
      </header>

      <Transition name="drawer-slide">
        <form v-if="composeOpen" class="compose-panel surface" @submit.prevent="submitMessage">
          <div class="compose-row">
            <label class="field name-field">
              <span class="field-label">称呼</span>
              <input ref="nameInputRef" v-model="form.name" maxlength="20" placeholder="怎么称呼" required />
            </label>
            <div class="field count-slot">
              <span class="field-label">字数</span>
              <span class="mono tabular count-num">{{ form.content.length }} / 500</span>
            </div>
          </div>

          <label class="field">
            <span class="field-label">内容</span>
            <textarea v-model="form.content" maxlength="500" rows="4" placeholder="说点什么…" required />
          </label>

          <div class="compose-foot">
            <TurnstileWidget
              ref="turnstileRef"
              @verified="turnstileToken = $event"
              @expired="turnstileToken = ''"
              @error="turnstileToken = ''"
            />
            <div class="compose-btns">
              <button class="btn btn-ghost" type="button" @click="closeCompose">取消</button>
              <button class="btn" type="submit" :disabled="!isFormValid || submitting">
                {{ submitting ? "发送中…" : "发布" }}
              </button>
            </div>
          </div>
        </form>
      </Transition>

      <div v-if="error" class="alert" role="alert">
        <span>{{ error }}</span>
        <button class="alert-dismiss" type="button" @click="error = null">关闭</button>
      </div>

      <div v-if="loading" class="state-box surface">
        <div class="spinner" />
      </div>

      <TransitionGroup v-else-if="messages.length" name="note-pop" tag="section" class="notes-grid" aria-label="留言列表">
        <article
          v-for="message in messages"
          :key="message.id"
          class="note-card spotlight-card"
          @pointermove="onSpotlightMove"
        >
          <header class="note-head">
            <div class="note-author">
              <span class="note-avatar mono" aria-hidden="true">{{ message.name.charAt(0).toUpperCase() }}</span>
              <strong>{{ message.name }}</strong>
            </div>
            <time class="mono tabular" :datetime="message.createdAt">{{ formatRelative(message.createdAt) }}</time>
          </header>
          <p class="note-body">{{ message.content }}</p>
        </article>
      </TransitionGroup>

      <div v-else class="state-box surface">
        <p>还没有留言</p>
        <button class="btn btn-secondary btn-sm" type="button" @click="openCompose">写第一条</button>
      </div>
    </div>

    <div :class="['toast', { visible: toastVisible }]" role="status">已发布</div>
  </div>
</template>

<style scoped>
.compose-panel {
  display: grid;
  gap: 16px;
  padding: 22px;
  margin-bottom: 24px;
}

.compose-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.name-field {
  flex: 1;
  min-width: 200px;
  max-width: 320px;
}

.count-slot {
  justify-items: end;
}

.count-num {
  display: inline-flex;
  align-items: center;
  min-height: 40px;
  color: var(--ink-muted);
  font-size: 0.8rem;
}

.compose-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.compose-btns {
  display: flex;
  align-items: center;
  gap: 8px;
}

.notes-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  align-items: start;
}

.note-card {
  display: grid;
  gap: 14px;
  padding: 20px;
}

.note-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.note-author {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.note-avatar {
  width: 30px;
  height: 30px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: 999px;
  border: 1px solid var(--border);
  background-color: var(--bg-subtle);
  color: var(--ink);
  font-size: 0.76rem;
  font-weight: 600;
}

.note-author strong {
  color: var(--ink);
  font-size: 0.9rem;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.note-head time {
  flex-shrink: 0;
  color: var(--ink-muted);
  font-size: 0.72rem;
}

.note-body {
  color: var(--ink-secondary);
  font-size: 0.92rem;
  line-height: 1.65;
  white-space: pre-wrap;
  word-break: break-word;
}

.drawer-slide-enter-active,
.drawer-slide-leave-active {
  transition: opacity 240ms var(--ease-out), transform 240ms var(--ease-out);
}

.drawer-slide-enter-from,
.drawer-slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

.note-pop-enter-active,
.note-pop-leave-active {
  transition: opacity 280ms var(--ease-out), transform 280ms var(--ease-out);
}

.note-pop-enter-from,
.note-pop-leave-to {
  opacity: 0;
  transform: translateY(10px) scale(0.98);
}

.toast {
  position: fixed;
  right: 24px;
  bottom: 24px;
  z-index: 1500;
  padding: 10px 18px;
  border-radius: 999px;
  background-color: var(--ink);
  color: var(--bg);
  font-size: 0.84rem;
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

@media (max-width: 960px) {
  .notes-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 620px) {
  .notes-grid {
    grid-template-columns: 1fr;
  }

  .compose-foot {
    flex-direction: column;
    align-items: stretch;
  }

  .compose-btns {
    justify-content: flex-end;
  }
}
</style>
