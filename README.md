# Shoji UI (障子)

[![CI](https://github.com/sahil-Ingenieur/shoji-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/sahil-Ingenieur/shoji-ui/actions/workflows/ci.yml)

Describe the form. Ship the page.

Shoji is a quiet, Japanese-inspired design system that turns a Zod schema into a validated form, and a form into a themed page. Built on [Carbon](https://carbondesignsystem.com), with shells and templates as the value.

**[Live demo](https://sahil-ingenieur.github.io/shoji-ui/)** · **[Storybook](https://sahil-ingenieur.github.io/shoji-ui/storybook/)**

> **Status:** pre-release. It is not published to npm yet. Clone the repo to run the demo and Storybook.

## Features
- 15 components: Button, Input, Textarea, Select, Dropdown, Checkbox, Radio (group), Switch, Tag, Tooltip, Modal, Tabs, Breadcrumb, Toast, Avatar.
- Forms: one Zod + React Hook Form engine behind two APIs, `<SchemaForm schema fields />` and `<Form>` + `<FormField>` + `<SubmitButton>`.
- `<AppShell>`: header, responsive navigation, footer, skip link.
- 7 templates: SignIn, SignUp, Settings, DashboardHome, EmptyState, ErrorPage, MultiStepForm.
- Theming through tokens: washi (light) and sumi (dark); runtime overrides via `<ThemeProvider tokens>`.
- Escape hatches: `className`, `style`, rest props and `ref` on every component where the element allows.
- Storybook with theme switcher and accessibility panel; a demo app that runs every template.

## Stack
React 18, TypeScript (strict), Vite 7, Carbon, Zod 4, React Hook Form, Vitest 5 + Testing Library, Playwright + axe, Storybook.

## Requirements
Node 22.12 or newer.

## Getting the code
```bash
git clone [https://github.com/sahil-Ingenieur/shoji-ui.git](https://github.com/sahil-Ingenieur/shoji-ui.git)
cd shoji-ui
npm install
```

## Setup and scripts
```bash
npm run dev          # demo app on http://localhost:5173
npm run storybook    # Storybook on http://localhost:6006
npm test             # unit and component tests
npx playwright install chromium
npm run test:e2e     # end-to-end flows and an accessibility scan of every page in both themes
```

| Script | Purpose |
|---|---|
| `dev` / `build` / `preview` | Demo app: dev server, production build into `dist-demo/`, preview of the build |
| `build:site` | Demo and Storybook into one site (`dist-demo/`); fails if Storybook is missing |
| `preview:site` | Preview of `build:site` under a subpath (see Deploy) |
| `build:lib` | Publishable package plus type declarations into `dist/` |
| `storybook` / `build-storybook` | Storybook dev server / static build |
| `test` / `test:watch` / `test:e2e` | Vitest / Vitest watch / Playwright (+ axe) |
| `tokens` | Recompile design tokens from `src/tokens/tokens.json` |

## Environment variables
Copy `.env.example` to `.env.local`. All are optional and public, because Vite bakes `VITE_` values into the bundle.

| Variable | Effect |
|---|---|
| `VITE_STORYBOOK_URL` | Overrides the Storybook link. By default it is `http://localhost:6006` in dev and the bundled `storybook/` folder in production. |
| `VITE_GITHUB_URL` | Shows a GitHub link. The Pages workflow sets it automatically. |

Restart the dev server after changing env files.

## Using the package
Not on npm yet; this is how it will work once published. Carbon is a peer dependency:
```bash
npm install @ingenieur/shoji-ui @carbon/react @carbon/styles
```
```tsx
import '@carbon/styles/css/styles.css'
import '@ingenieur/shoji-ui/styles.css'
import { ThemeProvider, AppShell, SchemaForm } from '@ingenieur/shoji-ui'
import { z } from 'zod'

const schema = z.object({ email: z.string().email('Enter a valid email address') })

<ThemeProvider defaultTheme="washi">
  <AppShell brand="My app">
    <SchemaForm schema={schema} fields={[{ name: 'email', label: 'Email', type: 'email' }]} onSubmit={save} />
  </AppShell>
</ThemeProvider>
```
Fonts are not bundled. Install `@fontsource/noto-sans-jp` and `@fontsource/noto-serif-jp` and import the weights you need, or override `--shoji-font-sans` and `--shoji-font-serif`.

### Theming
Pass tokens to a provider, which also lets you scope a theme zone by nesting providers:
```tsx
<ThemeProvider tokens={{ accent: '#7a3b2e', accentHover: '#5f2e24' }}>…</ThemeProvider>
```
Plain CSS works when it targets the same element as the theme attribute:
```css
[data-shoji-theme='washi'] { --shoji-accent: #7a3b2e; }
```
A child element cannot override a parent's tokens with CSS alone, because Carbon's mapping resolves on the parent. See `ARCHITECTURE.md`.

To change the tokens themselves, edit `src/tokens/tokens.json` and run `npm run tokens`.

## Folder structure
src/components 15 wrappers over Carbon
src/forms SchemaForm, Form, FormField, useShojiForm
src/shells AppShell
src/templates 7 page templates
src/theme ThemeProvider, useTheme
src/tokens tokens.json -> tokens.css + typed export
src/styles shoji.css
src/demo demo app (not published)
e2e Playwright specs, including the axe scan
.storybook Storybook config


## Deploy
**GitHub Pages (automatic).** Pushing to `main` runs the `Deploy site` workflow. It builds the demo and Storybook into one folder, publishes it, and then requests the deployed Storybook page. A failed request fails the run, so a broken Storybook link is never silent. One-time setup: repo Settings → Pages → Source: **GitHub Actions**.

**Test the Pages build locally.** Both commands need the prefix, because each one is a separate process:
```bash
SITE_BASE=/shoji-ui/ npm run build:site
SITE_BASE=/shoji-ui/ npm run preview:site
```
Then open http://localhost:4173/shoji-ui/.

**Other hosts.** Vercel, Netlify or Cloudflare Pages: build command `npm run build:site`, output directory `dist-demo`. Set `VITE_GITHUB_URL` in the host's build settings.

**npm.** Check that `dist/style.css` exists after `npm run build:lib`, then `npm publish --access public`.

## Contributing
Issues and pull requests are welcome. Commit `package-lock.json` changes; CI uses `npm ci`. Run `npm test` and `npm run build:site` before opening a pull request.

## Security
Minimal dependencies, `npm audit` in CI, Dependabot, CodeQL, no `dangerouslySetInnerHTML`, validation through Zod, errors rendered as text. See `SECURITY.md` for reporting and the dependency policy.

## License
MIT. See `NOTICE` for Carbon (Apache-2.0) and font (OFL) attributions.

Built with care by [Ingenieur](https://github.com/sahil-Ingenieur).