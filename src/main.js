import './assets/main.css'

import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import { createPinia } from 'pinia'
import App from './App.vue'
import Favorites from './Pages/Favorites.vue'
import HomeView from './Pages/HomeView.vue'
const app = createApp(App)
const pinia = createPinia()
const routes = [
    {path: '/', name: 'HomeView', component: HomeView, },
    {path: '/favorites', name: 'Favorites', component: Favorites}
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

app.use(pinia)
app.use(router)
app.mount('#app')

