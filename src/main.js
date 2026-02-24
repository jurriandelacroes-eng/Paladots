import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/global.css'  // Add this line

const app = createApp(App)
app.use(router)
app.mount('#app')