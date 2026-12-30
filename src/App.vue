<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import { RouterView, useRoute } from "vue-router";
import { Toaster } from "vue-sonner";
import "vue-sonner/style.css";
import CommandPalette from "./components/CommandPalette.vue";
import MagneticFieldBg from "./components/MagneticFieldBg.vue";
import Navbar from "./components/Navbar.vue";
import SiteFooter from "./components/SiteFooter.vue";
import { playPaletteOpen } from "./composables/useSound";
import { useTheme } from "./composables/useTheme";
import { statisticsService } from "./services/statisticsService";

const route = useRoute();
const { theme } = useTheme();
const paletteOpen = ref(false);

const openPalette = () => {
  if (!paletteOpen.value) playPaletteOpen();
  paletteOpen.value = true;
};

const onKeydown = (event: KeyboardEvent) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    if (!paletteOpen.value) playPaletteOpen();
    paletteOpen.value = !paletteOpen.value;
  }
};

onMounted(() => {
  window.addEventListener("keydown", onKeydown);
  statisticsService.recordVisit(route.fullPath).catch(() => {
    // Visit tracking should not block the app shell.
  });
});

onUnmounted(() => {
  window.removeEventListener("keydown", onKeydown);
});
</script>

<template>
  <div class="app-shell">
    <MagneticFieldBg :paused="route.name === 'locate'" />

    <Navbar @open-palette="openPalette" />

    <main class="app-main">
      <RouterView v-slot="{ Component }">
        <transition name="page-transition" mode="out-in">
          <component :is="Component" />
        </transition>
      </RouterView>
    </main>

    <SiteFooter v-if="route.name !== 'locate'" />

    <CommandPalette :open="paletteOpen" @close="paletteOpen = false" />
    <Toaster :theme="theme" position="bottom-right" :offset="24" />
  </div>
</template>

<style scoped>
.app-shell {
  position: relative;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-main {
  position: relative;
  z-index: 1;
  flex: 1;
}
</style>
