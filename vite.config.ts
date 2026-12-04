import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// Publicada em https://novadimensaohub.com.br/proposta-gustavo-plano2027/ (ver docker-compose.yml).
// base relativa: o mesmo build funciona nessa subpasta, na raiz do `vite preview` e em qualquer outra pasta.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
