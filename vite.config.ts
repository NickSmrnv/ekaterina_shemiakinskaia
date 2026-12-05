import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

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
  plugins: [react(), russianPage()],
  base: '/',
  build: {
    rolldownOptions: {
      input: ['index.html', 'en/index.html'],
    },
    target: 'es2022',
    cssCodeSplit: true,
    sourcemap: true,
  },
})
