import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    host: '0.0.0.0', // Allow access from other devices on network
    port: 3030,
  },
})

