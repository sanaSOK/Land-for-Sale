import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '@/views/HomePage.vue'

const routes = [
  { path: '/', name: 'Home', component: HomePage },
  { path: '/properties', name: 'Properties', component: () => import('@/views/PropertiesPage.vue') },
  { path: '/property/:id', name: 'PropertyDetail', component: () => import('@/views/PropertyDetail.vue'), props: true },
  { path: '/about', name: 'About', component: () => import('@/views/AboutPage.vue') },
  { path: '/contact', name: 'Contact', component: () => import('@/views/ContactPage.vue') },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
