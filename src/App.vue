<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import { RouterView, useRoute } from "vue-router";
import CommandPalette from "./components/CommandPalette.vue";
import Navbar from "./components/Navbar.vue";
import SiteFooter from "./components/SiteFooter.vue";
import { statisticsService } from "./services/statisticsService";

const route = useRoute();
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
  </div>
</template>

<style scoped>
.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-main {
  flex: 1;
}
</style>
