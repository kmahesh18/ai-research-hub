import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return;

          if (
            id.includes('/react/') ||
            id.includes('/react-dom/') ||
            id.includes('/react-router-dom/')
          ) {
            return 'framework';
          }

          if (
            id.includes('/@codemirror/') ||
            id.includes('/yjs/') ||
            id.includes('/y-websocket/') ||
            id.includes('/y-codemirror.next/')
          ) {
            return 'collab-editor';
          }

          if (
            id.includes('/react-markdown/') ||
            id.includes('/remark-gfm/') ||
            id.includes('/remark-math/')
          ) {
            return 'markdown-core';
          }

          if (id.includes('/rehype-highlight/') || id.includes('/highlight.js/')) {
            return 'markdown-highlight';
          }

          if (id.includes('/rehype-katex/') || id.includes('/katex/')) {
            return 'markdown-katex';
          }

          if (id.includes('/recharts/') || id.includes('/mermaid/')) {
            return 'viz';
          }

          if (id.includes('/@radix-ui/') || id.includes('/lucide-react/')) {
            return 'ui';
          }

          return 'vendor';
        },
      },
    },
  },
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
      },
      '/ws': {
        target: 'ws://127.0.0.1:8000',
        ws: true,
        configure: (proxy) => {
          proxy.on('error', () => { });
        },
      },
    },
  },
})
