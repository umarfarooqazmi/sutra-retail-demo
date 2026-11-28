import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { site } from './src/config/site.config.ts';
import { themeToCss } from './src/lib/theme.ts';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Injects SEO meta, Open Graph, fonts and theme tokens from site.config into index.html at build time. */
function siteHtml(): Plugin {
  return {
    name: 'site-config-html',
    transformIndexHtml(html) {
      const { seo, brand, theme } = site;
      const head = `
    <title>${esc(seo.title)}</title>
    <meta name="description" content="${esc(seo.description)}" />
    <meta name="theme-color" content="${theme.colors.background}" />
    <link rel="icon" href="${brand.favicon}" type="image/svg+xml" />
    <link rel="canonical" href="${seo.siteUrl}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${esc(brand.name)}" />
    <meta property="og:title" content="${esc(seo.title)}" />
    <meta property="og:description" content="${esc(seo.description)}" />
    <meta property="og:image" content="${seo.siteUrl}${seo.ogImage}" />
    <meta property="og:url" content="${seo.siteUrl}" />
    <meta property="og:locale" content="${seo.locale}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(seo.title)}" />
    <meta name="twitter:description" content="${esc(seo.description)}" />
    <meta name="twitter:image" content="${seo.siteUrl}${seo.ogImage}" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="${theme.fonts.googleFontsUrl}" />
    <link rel="preload" as="image" href="${site.hero.image}" type="image/webp" />
    <style id="theme-tokens">${themeToCss(theme)}</style>`;
      return html.replace('<!--site-head-->', head).replace('%LANG%', seo.lang);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), siteHtml()],
});
