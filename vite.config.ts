import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

function publicPublications(): Plugin {
  return {
    name: 'public-publications',
    enforce: 'pre',
    transform(source, id) {
      if (!id.endsWith('/src/data/publications.json')) return

      const publications = JSON.parse(source) as { hidden: boolean }[]
      const visible = publications.filter(({ hidden }) => !hidden)
      const code = JSON.stringify(visible)
      return {
        code,
        map: {
          version: 3,
          sources: [id],
          sourcesContent: [code],
          names: [],
          mappings: 'AAAA',
        },
      }
    },
  }
}

function adminSecurityPolicy(): Plugin {
  return {
    name: 'admin-security-policy',
    apply: 'build',
    transformIndexHtml(_html, { path }) {
      if (path !== '/admin/index.html') return

      return [{
        tag: 'meta',
        attrs: {
          'http-equiv': 'Content-Security-Policy',
          content: "default-src 'self'; img-src 'self' blob: data:; connect-src https://api.github.com; base-uri 'none'; form-action 'none'; object-src 'none'",
        },
        injectTo: 'head-prepend',
      }]
    },
  }
}

function russianPage(): Plugin {
  return {
    name: 'russian-page',
    apply: 'build',
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
        const index = bundle['index.html']

        if (index?.type !== 'asset') {
          this.error('The site entry index.html was not generated.')
          return
        }

        this.emitFile({ type: 'asset', fileName: 'ru/index.html', source: index.source })
      },
    },
  }
}

export default defineConfig({
  plugins: [react(), russianPage(), publicPublications(), adminSecurityPolicy()],
  base: '/',
  build: {
    rolldownOptions: {
      input: ['index.html', 'en/index.html', 'admin/index.html'],
    },
    target: 'es2022',
    cssCodeSplit: true,
    sourcemap: true,
  },
})
