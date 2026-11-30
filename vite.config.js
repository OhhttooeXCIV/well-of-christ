import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
export default defineConfig({plugins:[react()],base:'./',build:{rollupOptions:{input:{kingsmen:fileURLToPath(new URL('./index.html',import.meta.url)),ministry:fileURLToPath(new URL('./ministry.html',import.meta.url))}}}})
