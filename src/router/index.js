import { createRouter, createWebHistory } from 'vue-router'
import FoodView from '../views/FoodView.vue'
import EmotionsView from '../views/EmotionsView.vue'
import PeopleView from '../views/PeopleView.vue'
import SettingsView from '../views/SettingsView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/food' },
    { path: '/food', component: FoodView, name: 'food' },
    { path: '/emotions', component: EmotionsView, name: 'emotions' },
    { path: '/people', component: PeopleView, name: 'people' },
    { path: '/settings', component: SettingsView, name: 'settings' }
  ]
})

export default router