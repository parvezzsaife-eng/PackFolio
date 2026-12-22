import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { categories, products } from './src/data/products'
import { categoryPath, origin, pages, productPath } from './src/data/siteUrls'

function sitemap() {
  // Only products resolved by getProductById have standalone pages.
  const paths = [
    ...Object.values(pages),
    ...categories.map(category => categoryPath(category.id)),
    ...products.map(productPath),
  ]
  if (new Set(paths).size !== paths.length || new Set(products.map(p => p.id)).size !== products.length) {
    throw new Error('Duplicate sitemap path or product ID')
  }
  for (const product of products) {
    if (!categories.some(category => category.id === product.categoryId)) {
      throw new Error('Unknown category for ' + product.id)
    }
  }
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...paths.map(route => `  <url><loc>${origin}${route}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n')
}

export default defineConfig({
  plugins: [react(), {
    name: 'packfolio-sitemap',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap() })
    },
    configureServer(server) {
      server.middlewares.use('/sitemap.xml', (_req, res) => {
        res.setHeader('Content-Type', 'application/xml; charset=utf-8')
        res.end(sitemap())
      })
    },
  }],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})