import vuetify from '../vuetify'
import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import { routes } from 'vue-router/auto-routes'
import { createRouter, createWebHistory } from 'vue-router'

import './app.css'
const router = createRouter({
  history: createWebHistory(),
  routes,
})

const app = createApp(App)

app.use(vuetify)
app.use(createPinia())
app.use(router)

app.mount('#app')
