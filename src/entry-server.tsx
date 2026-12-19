import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.tsx'
import { buildJsonLd, buildLlmsTxt, buildSitemapXml } from './data/seo.ts'

export function render() {
  const html = renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )

  return {
    html,
    jsonLd: buildJsonLd(),
    llmsTxt: buildLlmsTxt(),
    sitemapXml: buildSitemapXml(),
  }
}
