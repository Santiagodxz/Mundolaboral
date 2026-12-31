import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Rutas relativas: el sitio funciona igual en un dominio propio o en una subcarpeta.
export default defineConfig({
  base: './',
  plugins: [react()],
})
