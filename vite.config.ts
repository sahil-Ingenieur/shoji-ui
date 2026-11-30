import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  ...(process.env.VITE_BASE ? { base: process.env.VITE_BASE } : {}),
  plugins: [react()],
  build: { outDir: 'dist-demo', emptyOutDir: true },
  test: { environment: 'jsdom', globals: true, setupFiles: './src/test/setup.ts', css: false, include: ['src/**/*.test.{ts,tsx}'] },
})