<script setup lang="ts">
const frameSrc = `${import.meta.env.BASE_URL}roughly-here/index.html?lang=zh-Hans`;
</script>

<template>
  <div class="rh-fullscreen">
    <iframe
      :src="frameSrc"
      class="rh-embed"
      title="光速定位 · Roughly Here"
      allow="geolocation"
    />
  </div>
</template>

<style scoped>
.rh-fullscreen {
  position: relative;
  width: 100%;
  height: calc(100dvh - 63px);
  background-color: #08090b;
  overflow: hidden;
}

.rh-embed {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
  background-color: #08090b;
}
</style>
