import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  base: '/ansda/',
  plugins: [
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  // 跨域代理配置
  server: {
    proxy: {
      '/maoyan': {
        target: 'https://m.maoyan.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/maoyan/, '')
      }
    }
  }
})
