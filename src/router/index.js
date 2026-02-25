import { createRouter, createWebHistory } from 'vue-router'
import FoodView from '../views/FoodView.vue'
import EmotionsView from '../views/EmotionsView.vue'
import PeopleView from '../views/PeopleView.vue'
import SettingsView from '../views/SettingsView.vue'
import { ref } from 'vue'

// Store custom pages
export const customPages = ref([])

// Define base routes first
const routes = [
  { path: '/', redirect: '/food' },
  { path: '/food', component: FoodView, name: 'food' },
  { path: '/emotions', component: EmotionsView, name: 'emotions' },
  { path: '/people', component: PeopleView, name: 'people' },
  { path: '/settings', component: SettingsView, name: 'settings' }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

// Function to add a new page
export const addCustomPage = (pageName) => {
  const id = `page-${Date.now()}`
  const path = `/${id}`
  
  // Create a new route that reuses FoodView component
  router.addRoute({
    path: path,
    name: id,
    component: FoodView,
    props: { customPageName: pageName, isCustomPage: true, pageId: id }
  })
  
  // Store page info
  customPages.value.push({
    id: id,
    name: pageName.toUpperCase(),
    path: path
  })
  
  return path
}

export default router