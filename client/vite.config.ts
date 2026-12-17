import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Resolves the live deployment origin at build time (custom VITE_SITE_URL,
 * Vercel production URL, or Vercel preview URL) so static Open Graph & WhatsApp
 * link preview tags in index.html always contain absolute HTTPS image URLs.
 */
function resolveSiteOrigin(): string {
  const explicit = process.env.VITE_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, '');

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    return `https://${vercelProd.replace(/^https?:\/\//, '').replace(/\/$/, '')}`;
  }

  const vercelPreview = process.env.VERCEL_URL?.trim();
  if (vercelPreview) {
    return `https://${vercelPreview.replace(/^https?:\/\//, '').replace(/\/$/, '')}`;
  }

  return '';
}

function injectSiteOriginPlugin(): Plugin {
  return {
    name: 'inject-site-origin',
    transformIndexHtml(html) {
      const origin = resolveSiteOrigin();
      return html.replace(/%SITE_ORIGIN%/g, origin);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), injectSiteOriginPlugin()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
      '/uploads': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
  build: {
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion'],
          icons: ['lucide-react'],
        },
      },
    },
  },
});
