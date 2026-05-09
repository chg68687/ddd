import { createApp } from 'vue'

import App from './App.vue'
import router from './router'

import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

import * as ElementPlusIconsVue from '@element-plus/icons-vue'

import 'animate.css'
import './styles/an-dark.css'

import DataVVue3 from '@kjgl77/datav-vue3'

import axios from 'axios'

const app = createApp(App)

// 全局注入 axios（使用 provide/inject 方式）
app.config.globalProperties.$axios = axios
app.provide('axios', axios)

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

app.use(pinia)
app.use(router)
app.use(ElementPlus)
app.use(DataVVue3)

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

app.mount('#app')
