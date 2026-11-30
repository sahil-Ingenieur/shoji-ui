import type { Preview } from '@storybook/react-vite'
import '@carbon/styles/css/styles.css'
import '@fontsource/noto-sans-jp/400.css'
import '@fontsource/noto-sans-jp/500.css'
import '@fontsource/noto-serif-jp/400.css'
import '../src/styles/shoji.css'
import { ThemeProvider } from '../src/theme'
import type { ThemeName } from '../src/tokens'

const preview: Preview = {
  parameters: { layout: 'padded', controls: { expanded: true } },
  globalTypes: {
    theme: {
      description: 'Shoji theme',
      defaultValue: 'washi',
      toolbar: { title: 'Theme', icon: 'paintbrush', items: ['washi', 'sumi'], dynamicTitle: true },
    },
  },
  decorators: [
    (Story, context) => (
      <ThemeProvider theme={context.globals.theme as ThemeName}>
        <Story />
      </ThemeProvider>
    ),
  ],
}
export default preview
