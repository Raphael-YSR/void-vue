<!-- src/views/ProjectsView.vue -->
<template>
  <section id="projects" class="wrapper section-lines">
    <div class="container">
      <span class="section-number">01</span>
      <h2>Projects</h2>
      <p class="intro">
        We are the creators, maintainers, and contributors of some of the most critical infrastructure projects in the JavaScript ecosystem.
      </p>
      <code class="code-tag">projects.json</code>
      <ul class="project-cards">
        <ProjectCard v-for="project in projects" :key="project.name" :project="project" />
      </ul>
      <!-- Add Mission sub-section if desired, or route to /mission -->
    </div>
  </section>
</template>

<script setup lang="ts">
import ProjectCard from '@/components/shared/ProjectCard.vue';
import type { Project } from '@/components/shared/ProjectCard.vue'; // Assuming interface exported

const projects: Project[] = [
  {
    name: 'Vite',
    tagline: 'The build tool for the web',
    url: 'https://vite.dev',
    logo: '/projects/vite.svg', // Add to public/
    github: 'https://github.com/vitejs/vite',
    contributors: 'https://github.com/vitejs/vite/graphs/contributors',
    stars: '75.8k'
  },
  // Add Vitest, Rolldown, Oxc similarly
  {
    name: 'Vitest',
    tagline: 'Next-generation test runner',
    url: 'https://vitest.dev',
    logo: '/projects/vitest.svg',
    github: 'https://github.com/vitest-dev/vitest',
    contributors: 'https://github.com/vitest-dev/vitest/graphs/contributors',
    stars: '15.1k'
  },
  // ... (complete for others)
];
</script>

<style scoped>
/* Reuse projects styles; include .container { max-width: 1200px; margin: 0 auto; padding: 0 20px; } globally if needed */
#projects {
  padding: 100px 0;
}
.section-number {
  font-family: 'Satoshi', sans-serif;
  font-size: 3rem;
  color: #bc35fe;
  display: block;
  margin-bottom: 20px;
}
#projects h2 {
  font-family: 'Satoshi', sans-serif;
  font-size: 2.5rem;
  margin-bottom: 20px;
}
#projects .intro {
  font-size: 1.125rem;
  color: #666;
  margin-bottom: 40px;
  max-width: 800px;
}
.project-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 40px;
  list-style: none;
  margin-bottom: 100px;
}
/* Import or add ProjectCard styles here or globally */
</style>