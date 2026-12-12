import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base './' -> relatívne cesty, aby stránka fungovala aj na GitHub Pages
// (https://<meno>.github.io/<repo>/)
export default defineConfig({
  plugins: [vue()],
  base: './'
})
