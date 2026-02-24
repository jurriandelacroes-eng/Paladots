import { createRouter, createWebHistory } from 'vue-router'
import FoodView from '../views/FoodView.vue'
import EmotionsView from '../views/EmotionsView.vue'
import PeopleView from '../views/PeopleView.vue'  // Add this

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        { path: '/', redirect: '/food' },
        { path: '/food', component: FoodView },
        { path: '/emotions', component: EmotionsView },
        { path: '/people', component: PeopleView }  // Add this
    ]
})

export default router