import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/shop',
      name: 'shop',
      component: () => import('../views/ShopView.vue'),
    },
    {
      path: '/quests',
      name: 'quests',
      component: () => import('../views/QuestView.vue'),
    },
    {
      path: '/skill-tree',
      name: 'skilltree',
      component: () => import('../views/SkillTreeView.vue'),
    },
    {
      path: '/network',
      name: 'network',
      component: () => import('../views/Network.vue'),
    },
  ],
})

export default router
