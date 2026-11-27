import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'

const r = (p: string) => fileURLToPath(new URL(p, import.meta.url))

// Eigene Domain via GitHub Pages -> base "/"
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': r('./src') } },
  build: {
    rollupOptions: {
      input: {
        main: r('./index.html'),
        impressum: r('./impressum/index.html'),
        datenschutz: r('./datenschutz/index.html'),
      },
    },
  },
})
