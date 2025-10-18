<!-- src/views/StatisticsView.vue -->
<template>
  <section id="statistics" class="wrapper section-lines grid-background">
    <div class="container">
      <h4>Our projects are already trusted by millions of developers around the world</h4>
      <canvas id="chart-canvas" ref="chartRef" width="1291" height="322"></canvas>
      <code class="chart-label code--dark code--small">
        <a href="https://npm.chart.dev/vite?primary=violet&gray=cool&theme=light" target="_blank">
          Vite downloads | 2020 — present
        </a>
      </code>
      <ul class="stat-boxes">
        <li v-for="stat in stats" :key="stat.label">
          <span>{{ stat.value }}</span> {{ stat.label }}
        </li>
      </ul>
      <ul class="logo-grid">
        <li v-for="logo in logos" :key="logo.alt">
          <a :href="logo.url" target="_blank"><img :src="logo.src" :alt="logo.alt" /></a>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';

interface Stat { value: string; label: string; }
interface Logo { src: string; alt: string; url: string; }

const chartRef = ref<HTMLCanvasElement>();
const stats: Stat[] = [
  { value: '30M+', label: 'Weekly NPM downloads' },
  { value: '120k+', label: 'Total GitHub Stars' },
  { value: '6.2M+', label: 'GitHub Dependents' }
];
const logos: Logo[] = [
  // Add 8 logos with paths
  { src: '/logos/openai.svg', alt: 'OpenAI', url: 'https://chatgpt.com/' },
  // ...
];

onMounted(() => {
  if (chartRef.value) {
    const ctx = chartRef.value.getContext('2d');
    if (ctx) {
      ctx.strokeStyle = '#bc35fe';
      ctx.beginPath();
      ctx.moveTo(0, 200);
      ctx.lineTo(1000, 50);
      ctx.stroke();
    }
  }
});
</script>

<style scoped>
#statistics {
  padding: 100px 0;
  text-align: center;
}
#statistics h4 {
  font-family: 'Satoshi', sans-serif;
  font-size: 1.5rem;
  margin-bottom: 40px;
  color: #333;
}
#chart-canvas {
  max-width: 100%;
  height: 200px;
  margin: 0 auto 20px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
}
.chart-label {
  font-family: 'IBM Plex Mono', monospace;
  font-size: 0.875rem;
  color: #bc35fe;
}
.stat-boxes {
  display: flex;
  justify-content: center;
  gap: 60px;
  list-style: none;
  margin: 60px 0;
}
.stat-boxes li span {
  display: block;
  font-family: 'Satoshi', sans-serif;
  font-size: 2.5rem;
  font-weight: 700;
  color: #bc35fe;
}
.stat-boxes li {
  font-size: 1rem;
  color: #666;
}
.logo-grid {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 40px;
  list-style: none;
}
.logo-grid img {
  height: 40px;
  opacity: 0.7;
  transition: opacity 0.3s;
}
.logo-grid img:hover {
  opacity: 1;
}
</style>