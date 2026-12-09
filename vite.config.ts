import { defineConfig, type HtmlTagDescriptor } from 'vite';
import react from '@vitejs/plugin-react';
import { siteContent } from './src/content/siteContent';
import { presentText } from './src/utils/content';

function buildSeoPlugin() {
  return {
    name: 'inject-site-metadata',
    transformIndexHtml() {
      const { site } = siteContent;
      const pageTitle = presentText(site.pageTitle);
      const description = presentText(site.metaDescription);
      const siteUrl = presentText(site.siteUrl);
      const ogImage = presentText(site.ogImage);

      const resolvedOgImage =
        ogImage && siteUrl && !ogImage.startsWith('http')
          ? `${siteUrl.replace(/\/$/, '')}/${ogImage.replace(/^\//, '')}`
          : ogImage;

      const tags: HtmlTagDescriptor[] = [];

      if (pageTitle) {
        tags.push({ tag: 'title', children: pageTitle, injectTo: 'head' });
        tags.push({
          tag: 'meta',
          attrs: { property: 'og:title', content: pageTitle },
          injectTo: 'head',
        });
        tags.push({
          tag: 'meta',
          attrs: { name: 'twitter:title', content: pageTitle },
          injectTo: 'head',
        });
      }

      if (description) {
        tags.push({
          tag: 'meta',
          attrs: { name: 'description', content: description },
          injectTo: 'head',
        });
        tags.push({
          tag: 'meta',
          attrs: { property: 'og:description', content: description },
          injectTo: 'head',
        });
        tags.push({
          tag: 'meta',
          attrs: { name: 'twitter:description', content: description },
          injectTo: 'head',
        });
      }

      tags.push({
        tag: 'meta',
        attrs: { property: 'og:type', content: 'website' },
        injectTo: 'head',
      });

      if (siteUrl) {
        tags.push({
          tag: 'link',
          attrs: { rel: 'canonical', href: siteUrl },
          injectTo: 'head',
        });
        tags.push({
          tag: 'meta',
          attrs: { property: 'og:url', content: siteUrl },
          injectTo: 'head',
        });
      }

      if (resolvedOgImage) {
        tags.push({
          tag: 'meta',
          attrs: { property: 'og:image', content: resolvedOgImage },
          injectTo: 'head',
        });
        tags.push({
          tag: 'meta',
          attrs: { name: 'twitter:card', content: 'summary_large_image' },
          injectTo: 'head',
        });
        tags.push({
          tag: 'meta',
          attrs: { name: 'twitter:image', content: resolvedOgImage },
          injectTo: 'head',
        });
      } else {
        tags.push({
          tag: 'meta',
          attrs: { name: 'twitter:card', content: 'summary' },
          injectTo: 'head',
        });
      }

      return tags;
    },
  };
}

export default defineConfig({
  plugins: [react(), buildSeoPlugin()],
  base: process.env.VITE_BASE || '/',
});
