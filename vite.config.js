import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
  build: {
    // Safari di bawah 16.4 tidak mengenali sintaks media query modern
    // seperti (width <= 860px). Target ini membuat Vite tetap menulis
    // (max-width: 860px) di file hasil build.
    cssTarget: ['chrome87', 'edge88', 'firefox78', 'safari13'],
  },
})
