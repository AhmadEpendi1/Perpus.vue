// src/main.js

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

// Import global CSS (Tailwind + theme variables)
import './assets/globals.css'

// Inisialisasi aplikasi
const app = createApp(App)

// Gunakan plugin
app.use(createPinia())
app.use(router)

// Mount ke DOM
app.mount('#app')