import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  // GitHub Pages 项目页：https://heguanhao.github.io/megastructure-fantasy/
  base: '/megastructure-fantasy/'
})
