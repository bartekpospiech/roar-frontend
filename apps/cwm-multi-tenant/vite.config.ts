import fs from 'fs'
import path from 'path'

import react from '@vitejs/plugin-react-swc'
import { defineConfig } from 'vite'
import mkcert from 'vite-plugin-mkcert'

export default defineConfig(() => ({
  plugins: [
    react(),
    mkcert(),
    {
      name: 'remove-config-js',
      closeBundle() {
        const configPath = path.resolve(__dirname, 'dist/landlord/config.js')
        if (fs.existsSync(configPath)) {
          fs.unlinkSync(configPath)
        }
      },
    },
  ],
  base: '/landlord/',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'),
      },
      external: ['/landlord/config.js'],
    },
  },
  define: {
    'process.env': {},
  },
  resolve: {
    alias: [{ find: '@', replacement: path.resolve(__dirname, 'src') }],
  },
  server: {
    port: 3000,
  },
}))
