import fs from 'node:fs'

const src = JSON.parse(fs.readFileSync('src/tokens/tokens.json', 'utf8'))
let css = ''
for (const [theme, values] of Object.entries(src)) {
  css += `[data-shoji-theme="${theme}"] {\n`
  for (const [key, value] of Object.entries(values)) css += `  --shoji-${key}: ${value};\n`
  css += '}\n'
}
fs.writeFileSync('src/tokens/tokens.css', css)
fs.writeFileSync(
  'src/tokens/index.ts',
  `export const themes = ${JSON.stringify(src, null, 2)} as const\nexport type ThemeName = keyof typeof themes\nexport const themeNames = Object.keys(themes) as ThemeName[]\n`,
)
console.log('tokens compiled')
