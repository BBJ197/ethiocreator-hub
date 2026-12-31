import { defineConfig, loadEnv } from 'vite'
import { fileURLToPath } from 'node:url'
const env = loadEnv('development',fileURLToPath(new URL('../',import.meta.url)),'PORT')
export default defineConfig({
  esbuild:{jsx:'automatic'},
  server:{proxy:{'/api':'http://127.0.0.1:' + (env.PORT || 3000)}}
})
