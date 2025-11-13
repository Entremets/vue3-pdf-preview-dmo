import { createMemoryHistory, createRouter,createWebHashHistory } from 'vue-router'



import HomeView from './home.vue'
const routes = [
  { path: '/', component: HomeView },
]





export const router = createRouter({
  history: createWebHashHistory(),
  routes,
})