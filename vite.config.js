import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
export default defineConfig({plugins:[react()],base:'./',build:{rollupOptions:{input:{kingsmen:resolve(process.cwd(),'index.html'),ministry:resolve(process.cwd(),'ministry.html')}}}})
