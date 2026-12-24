<script setup lang="ts">
const year = new Date().getFullYear();
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <span class="art-script footer-sign">Devon</span>
        <span class="mono footer-year">· {{ year }}</span>
      </div>
      <span class="mono">jisoolove.top</span>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  position: relative;
  z-index: 1;
  border-top: 1px solid var(--border);
}

.footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 18px 0;
  color: var(--ink-muted);
  font-size: 0.76rem;
}

.footer-brand {
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
}

.footer-sign {
  font-size: 1.4rem;
  color: var(--ink);
  line-height: 1;
}
</style>
