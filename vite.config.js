import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// After the build: put the CSS inside index.html (no render-blocking request)
// and preload the two main Persian fonts so they start downloading with the page.
function inlineCssAndPreloadFonts() {
  return {
    name: 'inline-css-preload-fonts',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        if (!ctx || !ctx.bundle) return html;
        let out = html;
        for (const [name, asset] of Object.entries(ctx.bundle)) {
          if (asset.type === 'asset' && name.endsWith('.css')) {
            const file = name.split('/').pop();
            const re = new RegExp(`<link rel="stylesheet"[^>]*href="[^"]*${file}"[^>]*>`);
            if (re.test(out)) {
              const css = String(asset.source).replace(/url\(\.\/([^)]+)\)/g, 'url(./assets/$1)');
              out = out.replace(re, () => `<style>${css}</style>`);
              delete ctx.bundle[name];
            }
          }
        }
        const fonts = Object.keys(ctx.bundle)
          .filter(n => /vazirmatn-arabic-(400|800)-normal.*\.woff2$/.test(n))
          .map(n => `<link rel="preload" as="font" type="font/woff2" crossorigin href="./${n}" />`)
          .join('\n');
        return out.replace('</head>', `${fonts}\n</head>`);
      }
    }
  };
}

// base './' makes the build work on GitHub Pages (sub-path) and on any other host.
export default defineConfig({ base: './', plugins: [react(), inlineCssAndPreloadFonts()] });
