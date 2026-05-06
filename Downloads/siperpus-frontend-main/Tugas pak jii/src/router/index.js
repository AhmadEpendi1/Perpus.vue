// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue'),
      meta: { title: 'Beranda — SiPerpus' }
    },
    // TAMBAHKAN KODE DI BAWAH INI:
    {
      path: '/katalog',
      name: 'katalog',
      component: () => import('../views/KatalogView.vue'),
      meta: { title: 'Katalog — SiPerpus' }
    },
    {
      path: '/button-demo',
      name: 'button-demo',
      component: () => import('../views/ButtonDemoView.vue'),
      meta: { title: 'Demo Button — SiPerpus' }
    },
    {
    path: '/test-shadcn',
    component: () => import('@/views/TestShadcn.vue')
  }
  ],
})

export default router
