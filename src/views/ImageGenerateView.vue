<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import {
  DEFAULT_ASPECT_RATIO,
  DEFAULT_IMAGE_MODEL,
  DEFAULT_IMAGE_QUALITY,
  IMAGE_ASPECT_RATIOS,
  IMAGE_MODELS,
  IMAGE_QUALITY_OPTIONS,
} from "../constant/media";
import { getApiBaseUrl } from "../services/adminAuthService";
import imageGenerateService, { type GeneratedImage } from "../services/imageGenerateService";

const prompt = ref("");
const negativePrompt = ref("");
const model = ref(DEFAULT_IMAGE_MODEL);
const aspectRatio = ref(DEFAULT_ASPECT_RATIO);
const quality = ref(DEFAULT_IMAGE_QUALITY);
const generating = ref(false);
const error = ref<string | null>(null);
const result = ref<GeneratedImage | null>(null);
const serviceReady = ref<boolean | null>(null);

const selectedModel = computed(() => IMAGE_MODELS.find((item) => item.value === model.value));
const promptLength = computed(() => prompt.value.trim().length);
const canSubmit = computed(() => prompt.value.trim().length > 0 && !generating.value);

const loadServiceConfig = async () => {
  try {
    const response = await fetch(`${getApiBaseUrl()}/api/config/public`);
    const payload = await response.json() as {
      data?: { imageGenerateEnabled?: boolean };
    };
    serviceReady.value = Boolean(payload.data?.imageGenerateEnabled);
  } catch {
    serviceReady.value = null;
  }
};

onMounted(loadServiceConfig);

const generate = async () => {
  generating.value = true;
  error.value = null;
  result.value = null;

  const response = await imageGenerateService.generateImage({
    prompt: prompt.value,
    negativePrompt: negativePrompt.value || undefined,
    model: model.value,
    aspectRatio: aspectRatio.value,
    quality: quality.value,
  });

  if (response.success && response.data) {
    result.value = response.data;
  } else {
    error.value = response.error || "生成失败，请稍后重试。";
  }

  generating.value = false;
};

const downloadResult = () => {
  if (!result.value?.url) return;
  const link = document.createElement("a");
  link.href = result.value.url;
  link.download = `devon-${Date.now()}.png`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.click();
};
</script>

<template>
  <div class="page-shell">
    <div class="container">
      <header class="page-head">
        <div>
          <h1 class="page-title">AI 生图工作室</h1>
          <p class="page-lead">输入画面描述，指定模型、画幅比例与画质。复杂提示词最长耗时约 5 分钟。</p>
        </div>
        <div class="page-actions">
          <span class="badge mono">{{ IMAGE_MODELS.length }} 个模型</span>
          <span class="badge mono">{{ selectedModel?.label || model }}</span>
        </div>
      </header>

      <div v-if="serviceReady === false" class="alert alert-warning" role="status">
        <span>
          服务端未检测到生图密钥。请在 Cloudflare 环境变量中配置 <code>MEDIA_API_KEY</code> 后重新部署，或在「API 密钥」中添加 ProRiseHub 令牌作为备用。
        </span>
      </div>

      <div class="studio-grid">
        <form class="studio-controls surface" @submit.prevent="generate">
          <div class="control-block">
            <label class="field">
              <span class="field-label">
                <span>画面描述</span>
                <span class="field-hint mono tabular" :class="{ warn: promptLength > 800 }">
                  {{ promptLength }} / 1000
                </span>
              </span>
              <textarea
                v-model="prompt"
                rows="5"
                maxlength="1000"
                placeholder="描述主体、光线、构图与风格，例如：清晨雾气中的极简混凝土建筑，柔和自然光，胶片质感"
                :disabled="generating"
              />
            </label>

            <label class="field">
              <span class="field-label">
                <span>反向提示</span>
                <span class="field-hint">可选</span>
              </span>
              <textarea
                v-model="negativePrompt"
                rows="2"
                maxlength="400"
                placeholder="低质量、模糊、变形、文字水印"
                :disabled="generating"
              />
            </label>
          </div>

          <div class="control-divider" />

          <div class="control-block">
            <label class="field">
              <span class="field-label">模型</span>
              <select v-model="model" :disabled="generating">
                <option v-for="option in IMAGE_MODELS" :key="option.value" :value="option.value">
                  {{ option.label }}
                </option>
              </select>
            </label>

            <div class="field">
              <span class="field-label">画面比例</span>
              <div class="ratio-grid">
                <button
                  v-for="option in IMAGE_ASPECT_RATIOS"
                  :key="option.value"
                  type="button"
                  class="ratio-btn"
                  :class="{ active: aspectRatio === option.value }"
                  :disabled="generating"
                  @click="aspectRatio = option.value"
                >
                  <span class="ratio-box" :data-ratio="option.value" aria-hidden="true" />
                  <span class="mono">{{ option.label }}</span>
                </button>
              </div>
            </div>

            <div class="field">
              <span class="field-label">画质</span>
              <div class="quality-grid">
                <button
                  v-for="option in IMAGE_QUALITY_OPTIONS"
                  :key="option.value"
                  type="button"
                  class="quality-btn"
                  :class="{ active: quality === option.value }"
                  :disabled="generating"
                  @click="quality = option.value"
                >
                  {{ option.label }}
                </button>
              </div>
            </div>
          </div>

          <div v-if="error" class="alert control-alert" role="alert">
            <span>{{ error }}</span>
          </div>

          <button class="btn btn-accent submit-btn" type="submit" :disabled="!canSubmit">
            {{ generating ? "正在生成画面…" : "生成图像" }}
          </button>
        </form>

        <section class="studio-stage surface" aria-label="生成结果预览">
          <div class="stage-bar">
            <h2>画布预览</h2>
            <div class="stage-actions">
              <span v-if="result?.model" class="badge mono">{{ result.model }}</span>
              <span v-if="result?.aspectRatio" class="badge mono">{{ result.aspectRatio }}</span>
              <button
                v-if="result?.url"
                class="btn btn-secondary btn-sm"
                type="button"
                @click="downloadResult"
              >
                下载图片
              </button>
            </div>
          </div>

          <div class="stage-canvas">
            <div v-if="generating" class="stage-placeholder">
              <div class="spinner" />
              <p>模型正在推理并渲染图像</p>
              <small class="mono">{{ selectedModel?.label }} / {{ aspectRatio }} / {{ quality }}</small>
            </div>

            <div v-else-if="result?.url" class="stage-result">
              <img :src="result.url" :alt="result.prompt" />
            </div>

            <div v-else class="stage-placeholder">
              <svg class="canvas-icon" viewBox="0 0 32 32" aria-hidden="true">
                <rect x="4" y="6" width="24" height="20" rx="2" fill="none" stroke="currentColor" stroke-width="1.5" />
                <circle cx="11.5" cy="12.5" r="2" fill="none" stroke="currentColor" stroke-width="1.5" />
                <path d="M5 22l6.5-6 4.5 4.5 3.5-3.5L27 23" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
              </svg>
              <p>生成结果将在此处展示</p>
              <small>在左侧填写画面描述并选择参数后开始生成</small>
            </div>
          </div>

          <p v-if="result?.prompt" class="stage-caption">{{ result.prompt }}</p>
        </section>
      </div>
    </div>
  </div>
</template>

<style scoped>
.studio-grid {
  display: grid;
  grid-template-columns: minmax(0, 420px) minmax(0, 1fr);
  gap: 24px;
  align-items: start;
}

.studio-controls {
  padding: 24px;
  display: grid;
  gap: 20px;
}

.control-block {
  display: grid;
  gap: 16px;
}

.control-divider {
  height: 1px;
  background-color: var(--border);
}

.field-hint.warn {
  color: var(--danger);
}

.ratio-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.ratio-btn {
  display: grid;
  justify-items: center;
  gap: 6px;
  padding: 10px 8px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background-color: var(--bg);
  color: var(--ink-secondary);
  font-size: 0.76rem;
  transition: border-color var(--t-fast), background-color var(--t-fast), color var(--t-fast);
}

.ratio-btn:hover:not(:disabled) {
  border-color: var(--border-strong);
  color: var(--ink);
}

.ratio-btn.active {
  border-color: var(--ink);
  background-color: var(--ink);
  color: var(--bg);
}

.ratio-box {
  display: block;
  border: 1.5px solid currentColor;
  border-radius: 2px;
}

.ratio-box[data-ratio="9:16"] { width: 14px; height: 24px; }
.ratio-box[data-ratio="3:4"] { width: 18px; height: 24px; }
.ratio-box[data-ratio="1:1"] { width: 20px; height: 20px; }
.ratio-box[data-ratio="16:9"] { width: 26px; height: 15px; }
.ratio-box[data-ratio="4:3"] { width: 24px; height: 18px; }
.ratio-box[data-ratio="3:2"] { width: 24px; height: 16px; }
.ratio-box[data-ratio="2:3"] { width: 16px; height: 24px; }

.quality-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.quality-btn {
  min-height: 36px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background-color: var(--bg);
  color: var(--ink-secondary);
  font-size: 0.84rem;
  font-weight: 500;
  transition: border-color var(--t-fast), background-color var(--t-fast), color var(--t-fast);
}

.quality-btn:hover:not(:disabled) {
  border-color: var(--border-strong);
  color: var(--ink);
}

.quality-btn.active {
  border-color: var(--ink);
  background-color: var(--ink);
  color: var(--bg);
}

.control-alert {
  margin-bottom: 0;
}

.submit-btn {
  width: 100%;
  min-height: 44px;
}

.studio-stage {
  position: sticky;
  top: 84px;
  overflow: hidden;
}

.stage-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 14px 20px;
  border-bottom: 1px solid var(--border);
  background-color: var(--bg-subtle);
}

.stage-bar h2 {
  font-size: 0.92rem;
  font-weight: 700;
}

.stage-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.stage-canvas {
  min-height: min(62vh, 560px);
  display: grid;
  place-items: center;
  padding: 24px;
  background-color: var(--bg);
}

.stage-placeholder {
  display: grid;
  justify-items: center;
  gap: 10px;
  color: var(--ink-muted);
  text-align: center;
}

.stage-placeholder p {
  color: var(--ink-secondary);
  font-size: 0.92rem;
  font-weight: 500;
}

.stage-placeholder small {
  font-size: 0.8rem;
}

.canvas-icon {
  width: 36px;
  height: 36px;
  color: var(--border-strong);
}

.stage-result {
  width: 100%;
  display: grid;
  place-items: center;
}

.stage-result img {
  max-width: 100%;
  max-height: min(58vh, 520px);
  object-fit: contain;
  border-radius: var(--radius-xs);
  border: 1px solid var(--border);
}

.stage-caption {
  padding: 14px 20px;
  border-top: 1px solid var(--border);
  color: var(--ink-secondary);
  font-size: 0.84rem;
  line-height: 1.6;
}

@media (max-width: 920px) {
  .studio-grid {
    grid-template-columns: 1fr;
  }

  .studio-stage {
    position: static;
  }

  .stage-canvas {
    min-height: 320px;
  }
}
</style>
