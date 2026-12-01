import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// En local: base '/'. En GitHub Pages el workflow define BASE_PATH=/nombre-del-repo/
export default defineConfig({
  plugins: [react()],
  base: process.env.BASE_PATH || '/'
})
