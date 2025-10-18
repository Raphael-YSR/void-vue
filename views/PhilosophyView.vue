<!-- src/views/PhilosophyView.vue -->
<template>
  <section id="philosophy" class="wrapper section-lines">
    <div class="container">
      <span class="section-number">02</span>
      <code class="code-tag">belief.md</code>
      <h2>Our Belief</h2>
      <article>
        <p>We believe that the next-generation of JavaScript toolchain should be:</p>
        <ul>
          <li v-for="belief in beliefs" :key="belief.title">
            <b>{{ belief.title }}:</b> {{ belief.description }}
          </li>
        </ul>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
interface Belief {
  title: string;
  description: string;
}

const beliefs: Belief[] = [
  { title: 'Unified', description: 'It should use the same AST, resolver, and module interop for all tasks, eliminating inconsistencies and reducing redundant parsing costs.' },
  { title: 'High Performance', description: 'The foundational components should be written in a compile-to-native language and designed from the ground up for speed, unlocking more ambitious optimizations.' },
  { title: 'Composable', description: 'Each component of the toolchain should be independently consumable, offering building blocks for advanced customization.' },
  { title: 'Runtime Agnostic', description: 'The core of the toolchain should not be coupled to any specific JavaScript runtime so that developers can enjoy the same benefits across all environments.' }
];
</script>

<style scoped>
#philosophy {
  padding: 100px 0;
  background: #f9f9f9;
}
#philosophy .section-number {
  font-family: 'Satoshi', sans-serif;
  font-size: 3rem;
  color: #bc35fe;
  display: block;
  margin-bottom: 20px;
}
#philosophy code {
  font-family: 'IBM Plex Mono', monospace;
  color: #bc35fe;
  margin-bottom: 20px;
  display: block;
}
#philosophy h2 {
  font-family: 'Satoshi', sans-serif;
  font-size: 2.5rem;
  margin-bottom: 40px;
}
#philosophy ul {
  list-style: none;
  max-width: 800px;
}
#philosophy li {
  margin-bottom: 20px;
  font-size: 1.125rem;
  line-height: 1.8;
}
#philosophy b {
  color: #bc35fe;
}
</style>