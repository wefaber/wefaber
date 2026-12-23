import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import './index.css'
import './brand.css'
import App from './App.tsx'
import { LanguageProvider } from './i18n/LanguageProvider.tsx'
import { RouterProvider } from './router/RouterProvider.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <LanguageProvider>
        <RouterProvider
          initialHref={window.location.pathname + window.location.hash}
        >
          <App />
        </RouterProvider>
      </LanguageProvider>
    </HelmetProvider>
  </StrictMode>,
)
