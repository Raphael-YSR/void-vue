<!-- src/components/VerticalLines.vue -->
<template>
  <div class="vertical-lines left"></div>
  <div class="vertical-lines right"></div>
</template>

<script setup lang="ts">
// Global component for fixed vertical lines.
</script>

<style scoped>
.vertical-lines {
  position: fixed;
  top: 0;
  bottom: 0;
  width: 1px;
  background: #e0e0e0;
  z-index: 10;
}
.vertical-lines.left {
  left: 100px;
}
.vertical-lines.right {
  right: 100px;
}
</style>