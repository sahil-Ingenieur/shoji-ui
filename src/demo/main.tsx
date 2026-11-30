import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@carbon/styles/css/styles.css'
import '@fontsource/noto-sans-jp/400.css'
import '@fontsource/noto-sans-jp/500.css'
import '@fontsource/noto-serif-jp/400.css'
import '../styles/shoji.css'
import { ThemeProvider } from '../theme'
import { App } from './App'

const container = document.getElementById('root')
if (!container) throw new Error('Root element #root not found')

createRoot(container).render(
  <StrictMode>
    <ThemeProvider persist>
      <App />
    </ThemeProvider>
  </StrictMode>,
)
