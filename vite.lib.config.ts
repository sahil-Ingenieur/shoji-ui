import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const r = (p: string) => resolve(fileURLToPath(new URL('.', import.meta.url)), p)

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    cssCodeSplit: false,
    lib: {
      formats: ['es'],
      cssFileName: 'style',
      entry: {
        index: r('src/index.ts'),
        tokens: r('src/tokens/index.ts'),
        forms: r('src/forms/index.ts'),
        shells: r('src/shells/index.ts'),
        templates: r('src/templates/index.ts'),
      },
    },
    rollupOptions: {
      external: [/^react(\/.*)?$/, /^react-dom(\/.*)?$/, /^@carbon\/.*/, 'react-hook-form', 'zod', '@hookform/resolvers/zod', 'classnames'],
    },
  },
})
