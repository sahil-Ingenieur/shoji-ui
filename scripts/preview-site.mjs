import { spawnSync } from 'node:child_process'

const base = (process.env.SITE_BASE ?? '/').replace(/\/?$/, '/')
const result = spawnSync('npx', ['vite', 'preview', '--base', base], { stdio: 'inherit' })
process.exit(result.status ?? 0)