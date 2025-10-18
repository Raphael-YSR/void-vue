<!-- src/components/Footer.vue -->
<template>
  <footer>
    <div class="container">
      <RouterLink to="/">
        <img class="logo" src="/logo.svg" alt="VoidZero Logo" />
      </RouterLink>
      <p>Copyright © 2024-2025 VoidZero Inc.</p>
      <div class="social-container">
        <a href="/newsletter" class="social-link" aria-label="Newsletter">
          <span class="vpi-social-email"></span>
        </a>
        <a href="https://x.com/voidzerodev" class="social-link" aria-label="Twitter" target="_blank" rel="noopener">
          <span class="vpi-social-twitter"></span>
        </a>
        <!-- Add other social links similarly -->
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router';
</script>

<style scoped>
/* Reuse footer styles from previous */
footer {
  padding: 60px 0 20px;
  border-top: 1px solid #e0e0e0;
  text-align: center;
}
footer img.logo {
  height: 30px;
  margin-bottom: 20px;
}
footer p {
  color: #666;
  margin-bottom: 20px;
}
.social-container {
  display: flex;
  justify-content: center;
  gap: 20px;
}
.social-link {
  display: inline-block;
  width: 24px;
  height: 24px;
  background: #e0e0e0;
  border-radius: 50%;
  transition: background 0.3s;
}
.social-link:hover {
  background: #bc35fe;
}
</style>