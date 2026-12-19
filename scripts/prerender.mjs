import fs from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const rootDir = process.cwd()
const distDir = path.join(rootDir, 'dist')
const ssrDir = path.join(rootDir, 'dist-ssr')

async function prerender() {
  const entryPath = path.join(ssrDir, 'entry-server.js')
  const { render } = await import(pathToFileURL(entryPath).href)
  const { html, jsonLd, llmsTxt, sitemapXml } = render()

  const indexPath = path.join(distDir, 'index.html')
  let template = await fs.readFile(indexPath, 'utf-8')

  const jsonLdScript = `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`

  template = template.replace('<!--app-head-->', jsonLdScript).replace('<!--app-html-->', html)

  await Promise.all([
    fs.writeFile(indexPath, template, 'utf-8'),
    fs.writeFile(path.join(distDir, 'llms.txt'), llmsTxt, 'utf-8'),
    fs.writeFile(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8'),
  ])

  await fs.rm(ssrDir, { recursive: true, force: true })
  console.log('Pre-rendered dist/index.html, dist/llms.txt, and dist/sitemap.xml')
}

await prerender()
