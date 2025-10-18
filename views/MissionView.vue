<!-- src/views/MissionView.vue -->
<template>
  <section id="mission" class="wrapper section-lines">
    <div class="container">
      <div class="mission__container">
        <h2>The Mission</h2>
        <p>
          We are building a unified high-performance toolchain for JavaScript: including parser, transformer, resolver, linter, formatter, minifier, bundler, test runner, and meta framework support. Our mission is to make the next generation of JavaScript developers more productive than ever before.
        </p>
      </div>
      <div id="cube-container" class="grid-background">
        <code class="package-name code--small">npm run <span class="code--dark">build</span></code>
        <code class="load-timing code--small">Completed in: <span id="packageMS">{{ buildTime }}</span>ms</code>
        <canvas id="cube-canvas" ref="cubeRef" width="375" height="375"></canvas>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';

const buildTime = ref(123);
const cubeRef = ref<HTMLCanvasElement>();

onMounted(() => {
  // Simple canvas placeholder; integrate Three.js for full cube
  if (cubeRef.value) {
    const ctx = cubeRef.value.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#bc35fe';
      ctx.fillRect(50, 50, 200, 200);
    }
  }
});
</script>

<style scoped>
#mission {
  padding: 100px 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 100px;
  align-items: center;
}
#mission h2 {
  font-family: 'Satoshi', sans-serif;
  font-size: 2.5rem;
  margin-bottom: 20px;
}
#mission p {
  font-size: 1.125rem;
  line-height: 1.8;
  color: #333;
}
#cube-container {
  text-align: center;
}
#cube-container code {
  display: block;
  margin-bottom: 20px;
  font-family: 'IBM Plex Mono', monospace;
  font-size: 0.875rem;
  color: #666;
}
#cube-canvas {
  width: 300px;
  height: 300px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
}
</style>