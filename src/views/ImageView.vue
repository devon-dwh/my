<script setup lang="ts">
import { Check, Copy, Lock, LogOut, RefreshCw, Trash2, Upload, X } from "@lucide/vue";
import { computed, onMounted, onUnmounted, ref } from "vue";
import { toast } from "vue-sonner";
import { onSpotlightMove } from "../composables/useSpotlight";
import imageService, { type GalleryImage } from "../services/imageService";

interface GalleryItem {
  id: string;
  src: string;
  title: string;
  alt: string;
  tone: string;
  remote: GalleryImage;
}

const loading = ref(false);
const error = ref<string | null>(null);
const remoteImages = ref<GalleryImage[]>([]);
const adminToken = ref(imageService.getAdminToken() || "");
const isAuthenticated = ref(false);
const authenticating = ref(false);
const adminOpen = ref(false);
const previewImage = ref<GalleryItem | null>(null);
const deletingImage = ref<GalleryImage | null>(null);
const uploading = ref(false);
const deleting = ref(false);
const copiedId = ref<string | null>(null);
const uploadFile = ref<File | null>(null);
const uploadForm = ref({ title: "", alt: "", tone: "图片存储" });

const images = computed<GalleryItem[]>(() =>
  remoteImages.value.map((image) => ({
    id: image.id,
    src: image.url,
    title: image.title,
    alt: image.alt,
    tone: image.tone,
    remote: image,
  })),
);

const loadImages = async () => {
  if (!isAuthenticated.value) return;
  loading.value = true;
  error.value = null;
  const result = await imageService.getImages();
  if (result.success && result.data) {
    remoteImages.value = result.data.images;
  } else {
    remoteImages.value = [];
    error.value = result.error === "Unauthorized" ? "登录已失效" : result.error || "加载失败";
    if (result.error === "Unauthorized") {
      imageService.clearAdminToken();
      isAuthenticated.value = false;
      adminToken.value = "";
    }
  }
  loading.value = false;
};

const authenticate = async () => {
  const token = adminToken.value.trim();
  if (!token) {
    error.value = "请输入密码";
    return;
  }

  authenticating.value = true;
  error.value = null;
  const result = await imageService.verifyAdminPassword(token);
  if (result.success) {
    isAuthenticated.value = true;
    await loadImages();
  } else {
    isAuthenticated.value = false;
    remoteImages.value = [];
    error.value = result.error === "Unauthorized" ? "密码错误" : result.error || "验证失败";
  }
  authenticating.value = false;
};

const logout = () => {
  imageService.clearAdminToken();
  adminToken.value = "";
  remoteImages.value = [];
  isAuthenticated.value = false;
  error.value = null;
};

const selectFile = (event: Event) => {
  const target = event.target as HTMLInputElement;
  uploadFile.value = target.files?.[0] || null;
  if (uploadFile.value && !uploadForm.value.title) {
    uploadForm.value.title = uploadFile.value.name.replace(/\.[^.]+$/, "");
    uploadForm.value.alt = uploadForm.value.title;
  }
};

const uploadImage = async () => {
  if (!uploadFile.value) return;
  uploading.value = true;
  const result = await imageService.uploadImage(uploadFile.value, uploadForm.value);
  if (result.success) {
    toast.success("图片已上传");
    uploadFile.value = null;
    uploadForm.value = { title: "", alt: "", tone: "图片存储" };
    adminOpen.value = false;
    await loadImages();
  } else {
    toast.error(result.error || "上传失败");
  }
  uploading.value = false;
};

const copyUrl = async (id: string, url: string) => {
  try {
    await navigator.clipboard.writeText(url);
    copiedId.value = id;
    toast.success("直链已复制");
    window.setTimeout(() => {
      if (copiedId.value === id) copiedId.value = null;
    }, 1800);
  } catch {
    toast.error("复制失败");
  }
};

const deleteImage = async () => {
  if (!deletingImage.value) return;
  deleting.value = true;
  const result = await imageService.deleteImage(deletingImage.value.id);
  if (result.success) {
    toast.success("图片已删除");
    if (previewImage.value?.id === deletingImage.value.id) previewImage.value = null;
    deletingImage.value = null;
    await loadImages();
  } else {
    toast.error(result.error || "删除失败");
  }
  deleting.value = false;
};

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === "Escape") {
    previewImage.value = null;
    adminOpen.value = false;
    deletingImage.value = null;
  }
};

onMounted(async () => {
  window.addEventListener("keydown", onKeydown);
  if (adminToken.value.trim()) await authenticate();
});

onUnmounted(() => {
  window.removeEventListener("keydown", onKeydown);
});
</script>

<template>
  <div class="page-shell">
    <div class="container">
      <section v-if="!isAuthenticated" class="auth-gate">
        <form class="auth-card surface" @submit.prevent="authenticate">
          <div class="auth-title">
            <Lock :size="18" :stroke-width="1.8" />
            <h1>图片</h1>
          </div>
          <label class="field">
            <span class="field-label">密码</span>
            <input
              v-model="adminToken"
              type="password"
              placeholder="输入访问密码"
              :disabled="authenticating"
              autocomplete="current-password"
            />
          </label>
          <p v-if="error" class="auth-error" role="alert">{{ error }}</p>
          <button class="btn" type="submit" :disabled="authenticating || !adminToken.trim()">
            {{ authenticating ? "验证中…" : "解锁" }}
          </button>
        </form>
      </section>

      <template v-else>
        <header class="page-head">
          <div class="page-title-group">
            <h1 class="page-title">图片</h1>
            <span class="page-meta tabular">{{ images.length }}</span>
          </div>
          <div class="page-actions">
            <button class="btn" type="button" @click="adminOpen = true">
              <Upload :size="15" :stroke-width="1.9" />
              <span>上传</span>
            </button>
            <button class="btn btn-secondary btn-sm" type="button" :disabled="loading" @click="loadImages">
              <RefreshCw :size="14" :stroke-width="1.8" :class="{ spin: loading }" />
              <span>刷新</span>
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

        <div v-if="loading" class="state-box surface">
          <div class="spinner" />
        </div>

        <div v-else-if="images.length" class="gallery-grid">
          <figure
            v-for="image in images"
            :key="image.id"
            class="gallery-item spotlight-card"
            @pointermove="onSpotlightMove"
          >
            <button class="gallery-frame" type="button" @click="previewImage = image">
              <img :src="image.src" :alt="image.alt" loading="lazy" />
            </button>
            <figcaption class="gallery-caption">
              <div class="caption-info">
                <strong>{{ image.title }}</strong>
                <span class="badge">{{ image.tone }}</span>
              </div>
              <div class="caption-actions">
                <button class="btn btn-ghost btn-sm" type="button" @click="copyUrl(image.id, image.src)">
                  <Check v-if="copiedId === image.id" :size="14" :stroke-width="2" />
                  <Copy v-else :size="14" :stroke-width="1.8" />
                  <span>{{ copiedId === image.id ? "已复制" : "复制" }}</span>
                </button>
                <button class="btn btn-danger btn-sm" type="button" @click="deletingImage = image.remote">
                  <Trash2 :size="14" :stroke-width="1.8" />
                </button>
              </div>
            </figcaption>
          </figure>
        </div>

        <div v-else class="state-box surface">
          <p>暂无图片</p>
        </div>
      </template>
    </div>

    <!-- Lightbox Preview -->
    <Teleport to="body">
      <div v-if="previewImage" class="modal-backdrop" @click="previewImage = null">
        <div class="lightbox-card" role="dialog" aria-modal="true" @click.stop>
          <img :src="previewImage.src" :alt="previewImage.alt" />
          <div class="lightbox-bar">
            <strong>{{ previewImage.title }}</strong>
            <div class="lightbox-actions">
              <button class="btn btn-secondary btn-sm" type="button" @click="copyUrl(previewImage.id, previewImage.src)">
                <Copy :size="14" :stroke-width="1.8" />
                <span>复制直链</span>
              </button>
              <button class="btn btn-ghost btn-sm" type="button" @click="previewImage = null">
                <X :size="15" :stroke-width="1.8" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- Upload Modal -->
    <Teleport to="body">
      <div v-if="adminOpen" class="modal-backdrop" @click="adminOpen = false">
        <form class="modal-card" role="dialog" aria-modal="true" @click.stop @submit.prevent="uploadImage">
          <div class="modal-head">
            <h2>上传图片</h2>
            <button class="btn btn-ghost btn-sm" type="button" @click="adminOpen = false">
              <X :size="16" :stroke-width="1.8" />
            </button>
          </div>
          <div class="modal-body">
            <div class="field">
              <span class="field-label">文件</span>
              <input id="gallery-file" class="sr-file" type="file" accept="image/*" required @change="selectFile" />
              <label class="file-drop" for="gallery-file">
                <span>{{ uploadFile ? uploadFile.name : "选择图片" }}</span>
                <span class="btn btn-secondary btn-sm">浏览</span>
              </label>
            </div>
            <label class="field">
              <span class="field-label">标题</span>
              <input v-model="uploadForm.title" placeholder="标题" />
            </label>
            <label class="field">
              <span class="field-label">标签</span>
              <input v-model="uploadForm.tone" placeholder="图片存储" />
            </label>
          </div>
          <div class="modal-foot">
            <button class="btn btn-secondary" type="button" @click="adminOpen = false">取消</button>
            <button class="btn" type="submit" :disabled="uploading || !uploadFile">
              {{ uploading ? "上传中…" : "上传" }}
            </button>
          </div>
        </form>
      </div>
    </Teleport>

    <!-- Delete Modal -->
    <Teleport to="body">
      <div v-if="deletingImage" class="modal-backdrop" @click="deletingImage = null">
        <form class="modal-card delete-dialog" role="dialog" aria-modal="true" @click.stop @submit.prevent="deleteImage">
          <div class="modal-head">
            <h2>删除图片</h2>
            <button class="btn btn-ghost btn-sm" type="button" @click="deletingImage = null">
              <X :size="16" :stroke-width="1.8" />
            </button>
          </div>
          <div class="modal-body">
            <p class="delete-copy">确认删除「{{ deletingImage.title }}」？</p>
          </div>
          <div class="modal-foot">
            <button class="btn btn-secondary" type="button" @click="deletingImage = null">取消</button>
            <button class="btn btn-danger" type="submit" :disabled="deleting">
              {{ deleting ? "删除中…" : "确认删除" }}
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

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.gallery-item {
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.gallery-frame {
  width: 100%;
  aspect-ratio: 4 / 3;
  background-color: var(--bg-subtle);
  border-bottom: 1px solid var(--border);
  overflow: hidden;
  cursor: zoom-in;
}

.gallery-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 520ms var(--ease-out);
}

.gallery-item:hover .gallery-frame img {
  transform: scale(1.03);
}

.gallery-caption {
  display: grid;
  gap: 10px;
  padding: 14px 16px;
}

.caption-info {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-width: 0;
}

.caption-info strong {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--ink);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.caption-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
}

.lightbox-card {
  width: min(920px, 100%);
  max-height: 90dvh;
  display: grid;
  grid-template-rows: minmax(0, 1fr) auto;
  overflow: hidden;
  background-color: var(--bg-elevated);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius);
  box-shadow: var(--shadow-modal);
}

.lightbox-card img {
  width: 100%;
  height: 100%;
  max-height: 78dvh;
  object-fit: contain;
  background-color: var(--bg);
}

.lightbox-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 18px;
  border-top: 1px solid var(--border);
}

.lightbox-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.sr-file {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
  pointer-events: none;
}

.file-drop {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 50px;
  padding: 8px 12px;
  border: 1px dashed var(--border-strong);
  border-radius: var(--radius-sm);
  background-color: var(--bg-subtle);
  color: var(--ink-secondary);
  font-size: 0.84rem;
  cursor: pointer;
}

.file-drop span:first-child {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.delete-dialog {
  width: min(400px, 100%);
}

.delete-copy {
  color: var(--ink-secondary);
  font-size: 0.9rem;
}

@media (max-width: 960px) {
  .gallery-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .gallery-grid {
    grid-template-columns: 1fr;
  }
}
</style>
