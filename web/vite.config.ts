import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Escucha en todas las interfaces: localhost, 127.0.0.1 y IP de la red local.
    // Evita fallos cuando solo se expone por red o hay líos IPv4/IPv6 con "localhost".
    host: true,
    port: 5173,
    strictPort: false,
    open: true,
  },
})
