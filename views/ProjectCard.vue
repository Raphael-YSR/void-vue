<!-- src/components/shared/ProjectCard.vue (reusable for ProjectsView) -->
<template>
  <li class="project-card">
    <div class="project-card__logo">
      <a :href="project.url" target="_blank">
        <img :src="project.logo" :alt="project.name" />
      </a>
    </div>
    <div class="project-card__metadata">
      <a :href="project.url" target="_blank">
        <img :src="project.logo" :alt="project.name" />
        <h6 class="project-card__tagline">{{ project.tagline }}</h6>
        <h3 class="project-card__title">{{ project.name }}</h3>
      </a>
    </div>
    <div class="project-card__statistic">
      <a :href="project.github" target="_blank">
        <h5>{{ project.stars }}</h5>
        <p>GitHub stars</p>
      </a>
    </div>
    <div class="project-card__statistic">
      <a :href="project.contributors" target="_blank">
        <h5>{{ project.contributors }}</h5>
        <p>Contributors</p>
      </a>
    </div>
    <a class="project-card__github-link" :href="project.github" target="_blank">
      <img src="/github-icon.svg" alt="Open on GitHub" />
    </a>
  </li>
</template>

<script setup lang="ts">
interface Project {
  name: string;
  tagline: string;
  url: string;
  logo: string;
  github: string;
  contributors: string;
  stars: string;
}

const props = defineProps<{
  project: Project;
}>();
</script>

<style scoped>
/* Reuse project card styles from previous */
.project-card {
  display: flex;
  align-items: center;
  padding: 40px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  position: relative;
}
/* ... (add all other .project-card__* styles) */
</style>