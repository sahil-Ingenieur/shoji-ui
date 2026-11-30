import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'

const base = (process.env.SITE_BASE ?? '/').replace(/\/?$/, '/')

function run(args, env = {}) {
  const result = spawnSync('npx', args, { stdio: 'inherit', env: { ...process.env, ...env } })
  if (result.status !== 0) {
    console.error(`\n"npx ${args.join(' ')}" failed.`)
    process.exit(result.status ?? 1)
  }
}

run(['tsc', '--noEmit'])
run(['vite', 'build'], { VITE_BASE: base })
run(['storybook', 'build', '-o', 'dist-demo/storybook'])

for (const file of ['dist-demo/index.html', 'dist-demo/storybook/index.html', 'dist-demo/storybook/iframe.html']) {
  if (!existsSync(file)) {
    console.error(`\nMissing ${file}. The Storybook link would be broken, so the build fails.`)
    process.exit(1)
  }
}
console.log(`\nSite built. Demo at ${base}, Storybook at ${base}storybook/`)