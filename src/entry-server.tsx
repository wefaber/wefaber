import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { HelmetProvider } from 'react-helmet-async'
import App from './App.tsx'
import { LanguageProvider } from './i18n/LanguageProvider.tsx'
import { RouterProvider } from './router/RouterProvider.tsx'
import type { Route } from './router/routes'

/** Build-time render of one route. Crawlers that run no JavaScript read this markup. */
export function render(path: Route): string {
  return renderToString(
    <StrictMode>
      <HelmetProvider>
        <LanguageProvider>
          <RouterProvider initialHref={path}>
            <App />
          </RouterProvider>
        </LanguageProvider>
      </HelmetProvider>
    </StrictMode>,
  )
}
