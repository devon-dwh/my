<script setup lang="ts">
import { onMounted, ref, watch } from "vue";
import { useTheme } from "../composables/useTheme";

const { theme } = useTheme();
const frameRef = ref<HTMLIFrameElement | null>(null);
const initialTheme = theme.value;
const frameSrc = `${import.meta.env.BASE_URL}roughly-here/index.html?lang=zh-Hans&theme=${initialTheme}`;

const syncThemeToFrame = (mode: "light" | "dark") => {
  const win = frameRef.value?.contentWindow;
  if (!win) return;
  win.postMessage({ type: "devon-theme", theme: mode }, window.location.origin);
};

watch(theme, (next) => {
  syncThemeToFrame(next);
});

onMounted(() => {
  syncThemeToFrame(theme.value);
});
</script>

<template>
  <div class="rh-fullscreen">
    <iframe
      ref="frameRef"
      :src="frameSrc"
      class="rh-embed"
      title="光速定位"
      allow="geolocation"
      @load="syncThemeToFrame(theme)"
    />
  </div>
</template>

<style scoped>
.rh-fullscreen {
  position: relative;
  width: 100%;
  height: calc(100dvh - 63px);
  background-color: var(--bg);
  overflow: hidden;
  transition: background-color 220ms ease;
}

.rh-embed {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
  background-color: transparent;
}
</style>
