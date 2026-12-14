import { defineConfig } from 'astro/config'
import node from '@astrojs/node'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'
import { loadEnv } from 'vite'

const env = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '')
const siteUrl = env.PUBLIC_SITE_URL || 'https://robustapp.co.id'

/**
 * DEPLOY_TARGET=github-pages builds the temporary static preview: every page is prerendered into
 * dist/client under BASE_PATH. Routes that need the server (gated PDF download, upload proxy) stay
 * on-demand and are simply absent from the preview.
 */
const isGithubPages = env.DEPLOY_TARGET === 'github-pages'
const SERVER_ONLY_ROUTES = ['/compro/', '/api/']

/** @type {import('astro').AstroIntegration} */
const prerenderForGithubPages = {
  name: 'prerender-for-github-pages',
  hooks: {
    'astro:route:setup': ({ route }) => {
      if (!SERVER_ONLY_ROUTES.some((prefix) => route.component.includes(`pages${prefix}`))) {
        route.prerender = true
      }
    },
  },
}

/** Pages of the previous HRK site and the old robustapp.co.id, sent to their new home. */
const legacyRedirects = {
  '/about': '/tentang-kami',
  '/organization': '/tentang-kami',
  '/careers': '/tentang-kami',
  '/karier': '/tentang-kami',
  '/products': '/',
  '/produk': '/',
  '/news': '/kabar-robust',
  '/contact': '/kontak',
  '/kontak-tim-robust': '/kontak',
  '/why-robustapp': '/mengapa-robustapp',
  '/ai-solution': '/robust-ai',
  '/robustapp-solutions': '/',
  '/robustapp-solutions/keuangan-dan-akutansi-contoh-3': '/modul/keuangan-akuntansi',
  '/robustapp-solutions/logistik': '/modul/rantai-pasok',
  '/robustapp-solutions/sumber-daya-manusia': '/modul/sdm',
  '/absensi': '/modul/sdm',
}

export default defineConfig({
  srcDir: './',
  output: isGithubPages ? 'static' : 'server',
  site: siteUrl,
  base: isGithubPages ? env.BASE_PATH || '/' : '/',
  server: {
    host: true,
  },
  adapter: node({ mode: 'standalone' }),
  redirects: isGithubPages ? {} : legacyRedirects,
  i18n: {
    defaultLocale: 'id',
    locales: ['id', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    ...(isGithubPages ? [prerenderForGithubPages] : []),
    sitemap({
      filter: (page) => !page.includes('/compro/') && !page.includes('/api/'),
      i18n: { defaultLocale: 'id', locales: { id: 'id-ID', en: 'en-US' } },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./', import.meta.url)),
      },
    },
  },
})
