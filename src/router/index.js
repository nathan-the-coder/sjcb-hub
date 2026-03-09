import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { 
      path: '/',
      name: 'home',
      component: HomeView,
      children: [
        { path: '/all-items', name: 'all-items', component: () => import('../views/AllItemsView.vue') },
        { path: '/category/:name', name: 'category', component: () => import('../views/CategoryView.vue') },    
      ]
    },
  ]
})

export default router
