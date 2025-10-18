<!-- src/components/Header.vue -->
<template>
  <header>
    <div class="container">
      <RouterLink to="/">
        <img class="logo" src="/logo.svg" alt="VoidZero Logo" />
      </RouterLink>
      <nav>
        <ul>
          <li><RouterLink to="/" :class="{ active: $route.path === '/' }">Home</RouterLink></li>
          <li><RouterLink to="/blog">Blog</RouterLink></li>
          <li><RouterLink to="/team">Team</RouterLink></li>
        </ul>
      </nav>
      <div id="header-callout">
        <code class="code--small">prod server running ▯</code>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router';
</script>

<style scoped>
/* Reuse styles from previous HTML/CSS */
header {
  position: sticky;
  top: 0;
  background: rgba(255,255,255,0.95);
  backdrop-filter: blur(10px);
  z-index: 100;
  padding: 20px 0;
  border-bottom: 1px solid #e0e0e0;
}
header .container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
header img.logo {
  height: 30px;
}
header nav ul {
  display: flex;
  list-style: none;
  gap: 30px;
}
header nav a {
  text-decoration: none;
  color: #333;
  font-family: 'Satoshi', sans-serif;
  font-weight: 500;
  transition: color 0.3s;
}
header nav a.active {
  color: #bc35fe;
}
header nav a:hover {
  color: #bc35fe;
}
#header-callout {
  font-family: 'IBM Plex Mono', monospace;
  font-size: 12px;
  color: #666;
}
</style>