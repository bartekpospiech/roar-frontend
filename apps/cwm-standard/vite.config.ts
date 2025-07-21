import fs from 'fs'
import path from 'path'

import react from '@vitejs/plugin-react-swc'
import { defineConfig } from 'vite'
import mkcert from 'vite-plugin-mkcert'

const versionEnv = fs.existsSync('../../.env.local') ? fs.readFileSync('../../.env.local', 'utf-8') : ''

const match = versionEnv.match(/VITE_APP_VERSION="(.*)"/)
const appVersion = match ? match[1] : 'Unknown version'

export default defineConfig({
  plugins: [react(), mkcert()],
  define: {
    'process.env': {},
    'import.meta.env.VITE_APP_VERSION': JSON.stringify(appVersion),
  },
  resolve: {
    alias: [{ find: '@', replacement: path.resolve(__dirname, 'src') }],
  },
  server: {
    port: 3002,
  },
})
