<!-- src/App.vue -->
<template>
  <div id="app">
    <Header />
    <router-view />
    <Footer />
    <VerticalLines />
  </div>
</template>

<script setup lang="ts">
// No logic needed here; routing handles sections as pages.
</script>

<style scoped>
#app {
  min-height: 100vh;
}
</style>