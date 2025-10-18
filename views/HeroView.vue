<!-- src/views/HeroView.vue -->
<template>
  <section id="hero" class="wrapper grid-background section-lines">
    <div class="container">
      <code class="code--small">v1.0 started in <span id="startupMS">{{ startupTime }}</span>ms</code>
      <h1>
        Next Generation Tooling for
        <span class="replaceable">[{{ currentText }}]<span class="spinner">—</span></span>
      </h1>
      <p class="lead">Our mission is to make web developers more productive than ever before.</p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';

const startupTime = ref(42);
const texts = ['the Web...', 'TypeScript', 'JavaScript', 'Frameworks'];
const currentText = ref('the Web...');
let interval: NodeJS.Timeout;

onMounted(() => {
  let index = 0;
  interval = setInterval(() => {
    index = (index + 1) % texts.length;
    currentText.value = texts[index];
  }, 2000);
});

onUnmounted(() => {
  clearInterval(interval);
});
</script>

<style scoped>
/* Reuse hero styles; add section-lines for horizontal lines */
.section-lines {
  position: relative;
}
.section-lines::before,
.section-lines::after {
  content: '';
  position: absolute;
  left: 100px;
  right: 100px;
  height: 1px;
  background: #e0e0e0;
}
.section-lines::before { top: 0; }
.section-lines::after { bottom: 0; }
/* Inner line example (add per section as needed) */
.section-lines .inner-lines {
  position: absolute;
  left: 100px;
  right: 100px;
  height: 1px;
  background: #e0e0e0;
  top: 50%;
}
.grid-background {
  background-image: 
    linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px);
  background-size: 20px 20px;
}
#hero {
  padding: 100px 0;
  text-align: center;
  position: relative;
}
#hero h1 {
  font-family: 'Satoshi', sans-serif;
  font-size: 4rem;
  font-weight: 700;
  margin-bottom: 20px;
}
#hero .replaceable {
  color: #bc35fe;
  font-family: 'IBM Plex Mono', monospace;
  position: relative;
}
#hero .spinner {
  display: inline-block;
  animation: spin 2s linear infinite;
}
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
#hero .lead {
  font-family: 'Inter', sans-serif;
  font-size: 1.25rem;
  color: #666;
  max-width: 600px;
  margin: 0 auto;
}
</style>