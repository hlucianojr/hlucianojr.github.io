import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://hlucianojr.github.io',
  output: 'static',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  redirects: {
    '/insights/anthropic-opus-4-6-futuro-desarrollo-ia': '/es/insights/anthropic-opus-4-6-futuro-desarrollo-ia',
    '/insights/google-adk-intelligent-agents': '/es/insights/google-adk-intelligent-agents',
    '/insights/ms-build-2025-agentic-web': '/es/insights/ms-build-2025-agentic-web',
    '/insights/muerte-de-los-frameworks': '/es/insights/muerte-de-los-frameworks',
    '/insights/openclaw-secure-install-local': '/es/insights/openclaw-secure-install-local',
    '/insights/understanding-idps': '/es/insights/understanding-idps',
  },
  integrations: [
    tailwind(),
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en-US',
          es: 'es-US',
        },
      },
    }),
  ],
});
