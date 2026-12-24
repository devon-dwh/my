<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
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
const notice = ref<string | null>(null);
const remoteImages = ref<GalleryImage[]>([]);
const adminToken = ref(imageService.getAdminToken() || "");
const isAuthenticated = ref(false);
const authChecked = ref(false);
const authenticating = ref(false);
const adminOpen = ref(false);
const deletingImage = ref<GalleryImage | null>(null);
const uploading = ref(false);
const deleting = ref(false);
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
    error.value = result.error === "Unauthorized" ? "登录已失效，请重新验证" : result.error || "图库暂时不可用";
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
    error.value = "请输入访问密码";
    return;
  }

  authenticating.value = true;
  error.value = null;
  const result = await imageService.verifyAdminPassword(token);
  if (result.success) {
    isAuthenticated.value = true;
    notice.value = null;
    await loadImages();
  } else {
    isAuthenticated.value = false;
    remoteImages.value = [];
    error.value = result.error === "Unauthorized" ? "密码错误" : result.error || "验证失败";
  }
  authenticating.value = false;
  authChecked.value = true;
};

const logout = () => {
  imageService.clearAdminToken();
  adminToken.value = "";
  remoteImages.value = [];
  isAuthenticated.value = false;
  notice.value = null;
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
  error.value = null;
  const result = await imageService.uploadImage(uploadFile.value, uploadForm.value);
  if (result.success) {
    notice.value = "图片已上传";
    uploadFile.value = null;
    uploadForm.value = { title: "", alt: "", tone: "图片存储" };
    adminOpen.value = false;
    await loadImages();
  } else {
    error.value = result.error || "图片上传失败";
  }
  uploading.value = false;
};

const copyUrl = async (url: string) => {
  try {
    await navigator.clipboard.writeText(url);
    notice.value = "图片直链已复制";
  } catch {
    error.value = "复制失败，请检查浏览器剪贴板权限";
  }
};

const showDelete = (image: GalleryImage) => {
  deletingImage.value = image;
};

const closeDelete = () => {
  deletingImage.value = null;
};

const deleteImage = async () => {
  if (!deletingImage.value) return;
  deleting.value = true;
  error.value = null;
  const result = await imageService.deleteImage(deletingImage.value.id);
  if (result.success) {
    notice.value = "图片已删除";
    closeDelete();
    await loadImages();
  } else {
    error.value = result.error || "图片删除失败";
  }
  deleting.value = false;
};

onMounted(async () => {
  if (adminToken.value.trim()) await authenticate();
  else authChecked.value = true;
});
</script>

<template>
  <div class="page-shell">
    <div class="container">
      <section v-if="!isAuthenticated" class="auth-gate">
        <div>
          <h1 class="page-title">图片空间</h1>
          <p class="page-lead">验证后进入 R2 私有图库，上传、复制直链或清理属于 Devon 的影像素材。</p>
        </div>
        <form class="auth-card surface" @submit.prevent="authenticate">
          <h2>进入图片空间</h2>
          <label class="field">
            <span class="field-label">管理员密码</span>
            <input
              v-model="adminToken"
              type="password"
              placeholder="输入密码"
              :disabled="authenticating"
              autocomplete="current-password"
            />
          </label>
          <p v-if="!authChecked && authenticating" class="field-hint">正在验证已保存凭据…</p>
          <p v-if="error" class="auth-error" role="alert">{{ error }}</p>
          <button class="btn" type="submit" :disabled="authenticating || !adminToken.trim()">
            {{ authenticating ? "验证中…" : "解锁图库" }}
          </button>
        </form>
      </section>

      <template v-else>
        <header class="page-head">
          <div>
            <h1 class="page-title">图片空间</h1>
            <p class="page-lead">托管于 Cloudflare R2，共 {{ images.length }} 张图片。</p>
          </div>
          <div class="page-actions">
            <button class="btn" type="button" @click="adminOpen = true">上传图片</button>
            <button class="btn btn-secondary" type="button" :disabled="loading" @click="loadImages">
              {{ loading ? "同步中…" : "刷新" }}
            </button>
            <button class="btn btn-ghost" type="button" @click="logout">退出</button>
          </div>
        </header>

        <div v-if="notice" class="alert alert-success" role="status">
          <span>{{ notice }}</span>
          <button class="alert-dismiss" type="button" @click="notice = null">关闭</button>
        </div>

        <div v-if="error" class="alert" role="alert">
          <span>{{ error }}</span>
          <button class="alert-dismiss" type="button" @click="error = null">关闭</button>
        </div>

        <div v-if="loading" class="state-box surface">
          <div class="spinner" />
          <p>正在同步图库…</p>
        </div>

        <div v-else-if="images.length" class="gallery-grid">
          <figure v-for="image in images" :key="image.id" class="gallery-item surface">
            <div class="gallery-frame">
              <img :src="image.src" :alt="image.alt" loading="lazy" />
            </div>
            <figcaption class="gallery-caption">
              <div class="caption-info">
                <strong>{{ image.title }}</strong>
                <span class="badge">{{ image.tone }}</span>
              </div>
              <div class="caption-actions">
                <button class="btn btn-ghost btn-sm" type="button" @click="copyUrl(image.src)">复制链接</button>
                <button class="btn btn-danger btn-sm" type="button" @click="showDelete(image.remote)">删除</button>
              </div>
            </figcaption>
          </figure>
        </div>

        <div v-else class="state-box surface">
          <p>图库为空，点击右上角上传第一张图片。</p>
        </div>
      </template>
    </div>

    <Teleport to="body">
      <div v-if="adminOpen" class="modal-backdrop" @click="adminOpen = false">
        <form class="modal-card" role="dialog" aria-modal="true" @click.stop @submit.prevent="uploadImage">
          <div class="modal-head">
            <h2>上传图片</h2>
            <button class="btn btn-ghost btn-sm" type="button" @click="adminOpen = false">关闭</button>
          </div>

          <div class="modal-body">
            <div class="field">
              <span class="field-label">图片文件</span>
              <input id="gallery-file" class="sr-file" type="file" accept="image/*" required @change="selectFile" />
              <label class="file-drop" for="gallery-file">
                <span>{{ uploadFile ? uploadFile.name : "选择 JPG / PNG / WebP / GIF / AVIF 图片" }}</span>
                <span class="btn btn-secondary btn-sm">浏览文件</span>
              </label>
            </div>

            <label class="field">
              <span class="field-label">标题</span>
              <input v-model="uploadForm.title" placeholder="图片标题" />
            </label>

            <label class="field">
              <span class="field-label">替代文本</span>
              <input v-model="uploadForm.alt" placeholder="用于无障碍和加载失败展示" />
            </label>

            <label class="field">
              <span class="field-label">标签</span>
              <input v-model="uploadForm.tone" placeholder="图片存储" />
            </label>
          </div>

          <div class="modal-foot">
            <button class="btn btn-secondary" type="button" @click="adminOpen = false">取消</button>
            <button class="btn" type="submit" :disabled="uploading || !uploadFile">
              {{ uploading ? "上传中…" : "开始上传" }}
            </button>
          </div>
        </form>
      </div>
    </Teleport>

    <Teleport to="body">
      <div v-if="deletingImage" class="modal-backdrop" @click="closeDelete">
        <form class="modal-card delete-dialog" role="dialog" aria-modal="true" @click.stop @submit.prevent="deleteImage">
          <div class="modal-head">
            <h2>删除图片</h2>
            <button class="btn btn-ghost btn-sm" type="button" @click="closeDelete">关闭</button>
          </div>

          <div class="modal-body">
            <p class="delete-copy">
              确认删除「{{ deletingImage.title }}」？此操作会同时移除 R2 对象存储中的原始文件，无法恢复。
            </p>
          </div>

          <div class="modal-foot">
            <button class="btn btn-secondary" type="button" @click="closeDelete">取消</button>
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
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.gallery-item {
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.gallery-frame {
  aspect-ratio: 4 / 3;
  background-color: var(--bg-subtle);
  border-bottom: 1px solid var(--border);
  overflow: hidden;
}

.gallery-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.gallery-caption {
  display: grid;
  gap: 12px;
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
  font-size: 0.92rem;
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
  min-height: 52px;
  padding: 8px 12px;
  border: 1px dashed var(--border-strong);
  border-radius: var(--radius-sm);
  background-color: var(--bg-subtle);
  color: var(--ink-secondary);
  font-size: 0.86rem;
  cursor: pointer;
}

.file-drop span:first-child {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.delete-dialog {
  width: min(440px, 100%);
}

.delete-copy {
  color: var(--ink-secondary);
  font-size: 0.92rem;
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
