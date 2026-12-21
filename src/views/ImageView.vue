<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from "vue";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import imageService, { type GalleryImage } from "../services/imageService";

gsap.registerPlugin(ScrollTrigger);

interface GalleryItem {
  id: string | number;
  src: string;
  title: string;
  alt: string;
  tone: string;
  remote?: GalleryImage;
}

const pageRef = ref<HTMLElement | null>(null);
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
let gsapContext: gsap.Context | null = null;

const images = computed<GalleryItem[]>(() => remoteImages.value.map((image) => ({
  id: image.id,
  src: image.url,
  title: image.title,
  alt: image.alt,
  tone: image.tone,
  remote: image,
})));

const animateCards = async () => {
  const page = pageRef.value;
  if (!page) return;
  gsapContext?.revert();
  await nextTick();

  gsapContext = gsap.context(() => {
    gsap.timeline({ defaults: { ease: "power3.out" } }).from(".image-hero > *", {
      opacity: 0,
      y: 24,
      duration: 0.72,
      stagger: 0.08,
    });

    gsap.utils.toArray<HTMLElement>(".image-card").forEach((card, index) => {
      gsap.from(card, {
        opacity: 0,
        y: 34,
        scale: 0.94,
        duration: 0.62,
        delay: (index % 6) * 0.035,
        ease: "power2.out",
        scrollTrigger: {
          trigger: card,
          start: "top 88%",
        },
      });

      gsap.to(card.querySelector("img"), {
        yPercent: -6,
        ease: "none",
        scrollTrigger: {
          trigger: card,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });
  }, page);
};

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
  await animateCards();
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

onUnmounted(() => {
  gsapContext?.revert();
});
</script>

<template>
  <div ref="pageRef" class="image-page">
    <section class="container image-hero">
      <div>
        <span class="page-tag">Gallery</span>
        <h1 class="page-title">图片空间</h1>
        <p class="page-sub">验证后进入图库，上传、整理和清理属于空空的影像素材。</p>
      </div>
      <div v-if="isAuthenticated" class="hero-actions">
        <button class="btn btn-ghost" :disabled="loading" @click="loadImages">
          {{ loading ? "同步中" : "同步图库" }}
        </button>
        <button class="btn" @click="adminOpen = true">上传图片</button>
        <button class="btn btn-ghost" @click="logout">退出</button>
      </div>
    </section>

    <section v-if="!isAuthenticated" class="container auth-section">
      <form class="auth-panel panel" @submit.prevent="authenticate">
        <span class="section-kicker">Access</span>
        <h2>进入图片空间</h2>
        <input
          v-model="adminToken"
          type="password"
          placeholder="访问密码"
          :disabled="authenticating"
          autocomplete="current-password"
        />
        <button class="btn" type="submit" :disabled="authenticating || !adminToken.trim()">
          {{ authenticating ? "验证中" : "进入" }}
        </button>
        <p v-if="!authChecked && authenticating" class="auth-hint">正在验证已保存的访问凭据</p>
        <p v-if="error" class="auth-error">{{ error }}</p>
      </form>
    </section>

    <section v-else class="container image-grid-section">
      <p v-if="notice" class="soft-alert success">{{ notice }} <button @click="notice = null">关闭</button></p>
      <p v-if="error" class="soft-alert">{{ error }} <button @click="error = null">关闭</button></p>
      <div v-if="loading" class="state-box panel gallery-empty">
        <div class="spinner"></div>
        <p>正在同步图库</p>
      </div>
      <div v-else-if="images.length" class="image-grid">
        <article
          v-for="(image, index) in images"
          :key="image.id"
          class="image-card"
          :class="{ wide: index % 11 === 0, tall: index % 7 === 6 }"
        >
          <img :src="image.src" :alt="image.alt" loading="lazy" />
          <div class="image-meta">
            <strong>{{ image.title }}</strong>
            <span>{{ image.tone }}</span>
          </div>
          <button v-if="image.remote" class="delete-image" @click="showDelete(image.remote)">删除</button>
        </article>
      </div>
      <div v-else class="state-box panel gallery-empty">
        <p>还没有上传图片，点击右上角“上传图片”把第一张加入图库。</p>
      </div>
    </section>

    <Teleport to="body">
      <div v-if="adminOpen" class="modal-overlay" @click="adminOpen = false">
        <form class="upload-modal panel" @click.stop @submit.prevent="uploadImage">
          <header>
            <div>
              <span class="section-kicker">图片存储</span>
              <h2>上传图片</h2>
            </div>
            <button type="button" @click="adminOpen = false">关闭</button>
          </header>
          <label>
            图片文件
            <input id="gallery-file" class="file-input" type="file" accept="image/*" required @change="selectFile" />
            <label class="file-picker" for="gallery-file">
              <span>{{ uploadFile ? uploadFile.name : "选择图片" }}</span>
              <strong>浏览</strong>
            </label>
          </label>
          <label>标题<input v-model="uploadForm.title" placeholder="图片标题" /></label>
          <label>替代文本<input v-model="uploadForm.alt" placeholder="用于无障碍和加载失败时展示" /></label>
          <label>标签<input v-model="uploadForm.tone" placeholder="图片存储" /></label>
          <footer>
            <button type="button" class="btn btn-ghost" @click="adminOpen = false">取消</button>
            <button class="btn" :disabled="uploading || !uploadFile">{{ uploading ? "上传中" : "上传图片" }}</button>
          </footer>
        </form>
      </div>
    </Teleport>

    <Teleport to="body">
      <div v-if="deletingImage" class="modal-overlay" @click="closeDelete">
        <form class="delete-modal panel" @click.stop @submit.prevent="deleteImage">
          <header>
            <div>
              <span class="section-kicker">Delete</span>
              <h2>删除图片</h2>
            </div>
            <button type="button" @click="closeDelete">关闭</button>
          </header>
          <p>确认删除“{{ deletingImage.title }}”？此操作会同时删除对象存储中的图片文件。</p>
          <footer>
            <button type="button" class="btn btn-ghost" @click="closeDelete">取消</button>
            <button class="btn danger-btn" :disabled="deleting">{{ deleting ? "删除中" : "确认删除" }}</button>
          </footer>
        </form>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.image-page {
  min-height: 100vh;
  padding: 112px 0 72px;
}

.image-hero {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 18px;
}

.image-hero .page-title {
  margin-top: 0;
}

.hero-actions,
.upload-modal header,
.upload-modal footer,
.delete-modal header,
.delete-modal footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.auth-section {
  min-height: calc(100vh - 320px);
  display: grid;
  place-items: center;
  margin-top: 18px;
}

.auth-panel {
  width: min(420px, 100%);
  display: grid;
  gap: 16px;
  padding: 24px;
}

.auth-panel h2 {
  color: var(--text);
  font-size: 1.5rem;
  font-weight: 800;
}

.auth-hint,
.auth-error {
  color: var(--text-soft);
}

.image-grid-section {
  margin-top: 18px;
}

.soft-alert {
  margin-bottom: 14px;
  padding: 12px 14px;
  border: 1px solid rgba(255, 107, 107, 0.35);
  border-radius: var(--radius-sm);
  background: rgba(255, 107, 107, 0.08);
  color: var(--text-soft);
}

.soft-alert.success {
  border-color: rgba(160, 140, 255, 0.35);
  background: rgba(160, 140, 255, 0.08);
}

.soft-alert button {
  margin-left: 10px;
  color: var(--accent);
  font-weight: 800;
}

.gallery-empty {
  min-height: 320px;
  display: grid;
  place-items: center;
  padding: 28px;
  color: var(--text-muted);
  font-weight: 800;
  text-align: center;
}

.image-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  grid-auto-flow: dense;
  gap: 16px;
}

.image-card {
  position: relative;
  min-height: 260px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: var(--radius);
  background: rgba(255, 255, 255, 0.045);
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.18);
}

.image-card.wide {
  grid-column: span 2;
}

.image-card.tall {
  grid-row: span 2;
  min-height: 536px;
}

.image-card img {
  width: 100%;
  height: 100%;
  min-height: inherit;
  object-fit: cover;
  filter: saturate(1.06) contrast(1.02);
  transition: transform 600ms ease, filter 600ms ease;
}

.image-card:hover img {
  transform: scale(1.05);
  filter: saturate(1.14) contrast(1.05);
}

.image-meta {
  position: absolute;
  left: 12px;
  right: 12px;
  bottom: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: var(--radius-sm);
  background: rgba(8, 10, 15, 0.7);
  backdrop-filter: blur(12px);
}

.image-meta strong {
  overflow: hidden;
  color: var(--text);
  font-size: 0.86rem;
  font-weight: 800;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.image-meta span {
  color: var(--accent);
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  white-space: nowrap;
}

.delete-image {
  position: absolute;
  top: 10px;
  right: 10px;
  padding: 7px 10px;
  border-radius: 999px;
  background: rgba(255, 107, 107, 0.82);
  color: var(--ink);
  font-size: 0.76rem;
  font-weight: 800;
  opacity: 0;
  transition: opacity var(--transition);
}

.image-card:hover .delete-image {
  opacity: 1;
}

.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 1500;
  display: grid;
  place-items: center;
  padding: 20px;
  background: rgba(0, 0, 0, 0.72);
  backdrop-filter: blur(12px);
}

.upload-modal,
.delete-modal {
  width: min(560px, 100%);
  display: grid;
  gap: 16px;
  padding: 24px;
}

.delete-modal {
  width: min(460px, 100%);
}

.upload-modal h2,
.delete-modal h2 {
  color: var(--text);
  font-size: 1.5rem;
}

.upload-modal label,
.delete-modal label {
  display: grid;
  gap: 8px;
  color: var(--text-muted);
  font-size: 0.86rem;
  font-weight: 800;
}

.delete-modal p {
  color: var(--text-muted);
}

.file-input {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
  pointer-events: none;
}

.file-picker {
  min-height: 54px;
  display: flex !important;
  grid-template-columns: none !important;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px;
  border: 1px dashed rgba(242, 160, 181, 0.45);
  border-radius: var(--radius-sm);
  background: rgba(242, 160, 181, 0.08);
  cursor: pointer;
}

.file-picker span {
  overflow: hidden;
  color: var(--text-muted);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.file-picker strong {
  flex-shrink: 0;
  padding: 8px 12px;
  border-radius: 999px;
  background: var(--accent);
  color: var(--ink);
  font-size: 0.78rem;
}

.danger-btn {
  background: var(--accent-3);
}

@media (max-width: 1120px) {
  .image-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 860px) {
  .image-hero {
    align-items: start;
    flex-direction: column;
  }

  .image-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 620px) {
  .image-page {
    padding-top: 96px;
  }

  .image-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .image-card,
  .image-card.tall {
    min-height: 210px;
  }

  .image-card.wide {
    grid-column: span 2;
  }

  .image-card.tall {
    grid-row: span 1;
  }
}
</style>
