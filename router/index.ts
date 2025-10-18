// src/router/index.ts
import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router';
import HeroView from '@/views/HeroView.vue';
import ProjectsView from '@/views/ProjectsView.vue';
import MissionView from '@/views/MissionView.vue';
import StatisticsView from '@/views/StatisticsView.vue';
import PhilosophyView from '@/views/PhilosophyView.vue';
import InvestorsView from '@/views/InvestorsView.vue';
import CtaView from '@/views/CtaView.vue';

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'Home',
    components: {
      default: HeroView,
      // For multi-view, but here sequential; use scroll-behavior for SPA feel
    }
  },
  {
    path: '/projects',
    name: 'Projects',
    component: ProjectsView
  },
  {
    path: '/mission',
    name: 'Mission',
    component: MissionView
  },
  {
    path: '/statistics',
    name: 'Statistics',
    component: StatisticsView
  },
  {
    path: '/philosophy',
    name: 'Philosophy',
    component: PhilosophyView
  },
  {
    path: '/investors',
    name: 'Investors',
    component: InvestorsView
  },
  {
    path: '/cta',
    name: 'CTA',
    component: CtaView
  },
  // Add /blog, /team as stubs
  { path: '/blog', redirect: '/' },
  { path: '/team', redirect: '/' }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;