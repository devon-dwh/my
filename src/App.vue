<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import { RouterView, useRoute } from "vue-router";
import { Toaster } from "vue-sonner";
import "vue-sonner/style.css";
import CommandPalette from "./components/CommandPalette.vue";
import Navbar from "./components/Navbar.vue";
import SiteFooter from "./components/SiteFooter.vue";
import { useTheme } from "./composables/useTheme";
import { statisticsService } from "./services/statisticsService";

const route = useRoute();
const { theme } = useTheme();
const paletteOpen = ref(false);

const onKeydown = (event: KeyboardEvent) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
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
    <div class="bg-dots" aria-hidden="true" />

    <Navbar @open-palette="paletteOpen = true" />

    <main class="app-main">
      <RouterView v-slot="{ Component }">
        <transition name="page-transition" mode="out-in">
          <component :is="Component" />
        </transition>
      </RouterView>
    </main>

    <SiteFooter />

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

.bg-dots {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-image: radial-gradient(var(--dot-color) 1px, transparent 1px);
  background-size: 26px 26px;
  -webkit-mask-image: radial-gradient(ellipse 80% 70% at 50% 20%, #000 35%, transparent 100%);
  mask-image: radial-gradient(ellipse 80% 70% at 50% 20%, #000 35%, transparent 100%);
}

.app-main {
  position: relative;
  z-index: 1;
  flex: 1;
}
</style>
