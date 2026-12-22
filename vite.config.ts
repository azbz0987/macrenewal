import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

// GitHub Pages는 /glossy/ 하위 경로로 서비스됨. 개발 서버는 / 그대로 사용
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/glossy/' : '/',
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
}))
