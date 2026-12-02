import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {defineConfig} from 'vite';
import {SITEMAP_PATHS} from './src/shared/routes.ts';

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_GH_PAGES_BASE = '/Toronto-High-Services-Cleaners/';
const DEFAULT_GH_PAGES_SITE_URL = 'https://dmouzou.github.io/Toronto-High-Services-Cleaners';

function normalizeBasePath(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed || trimmed === '/') {
    return '/';
  }
  const withLeading = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

function buildSpa404Html(pathSegmentsToKeep: number): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Redirecting | Toronto High Service Cleaners</title>
    <script>
      (function () {
        var pathSegmentsToKeep = ${pathSegmentsToKeep};
        var l = window.location;
        l.replace(
          l.protocol +
            '//' +
            l.hostname +
            (l.port ? ':' + l.port : '') +
            l.pathname.split('/').slice(0, 1 + pathSegmentsToKeep).join('/') +
            '/?/' +
            l.pathname.slice(1).split('/').slice(pathSegmentsToKeep).join('/').replace(/&/g, '~and~') +
            (l.search ? '&' + l.search.slice(1).replace(/&/g, '~and~') : '') +
            l.hash
        );
      })();
    </script>
  </head>
  <body></body>
</html>
`;
}

export default defineConfig(() => {
  const isGitHubPages = process.env.GITHUB_PAGES === 'true';
  const basePath = normalizeBasePath(
    process.env.VITE_BASE_PATH || (isGitHubPages ? DEFAULT_GH_PAGES_BASE : '/'),
  );
  const pathSegmentsToKeep = basePath.split('/').filter(Boolean).length;
  const siteUrl = (process.env.VITE_SITE_URL || DEFAULT_GH_PAGES_SITE_URL).replace(/\/+$/, '');
  const rollupInput: Record<string, string> = {
    main: path.resolve(rootDir, 'index.html'),
  };
  if (!isGitHubPages) {
    rollupInput.admin = path.resolve(rootDir, 'admin.html');
  }

  return {
    base: basePath,
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      {
        name: 'github-pages-static-artifacts',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error || !isGitHubPages) {
            return;
          }
          const distDir = path.resolve(rootDir, 'dist');
          if (!fs.existsSync(distDir)) {
            return;
          }

          // Disable Jekyll processing so dotfiles/assets deploy cleanly
          fs.writeFileSync(path.join(distDir, '.nojekyll'), '');

          // SPA clean-URL fallback for GitHub Pages direct hits & refreshes
          fs.writeFileSync(path.join(distDir, '404.html'), buildSpa404Html(pathSegmentsToKeep));

          // Static SEO files matching the GitHub Pages origin + subpath
          fs.writeFileSync(
            path.join(distDir, 'robots.txt'),
            ['User-agent: *', 'Allow: /', `Sitemap: ${siteUrl}/sitemap.xml`].join('\n') + '\n',
          );

          const today = new Date().toISOString().split('T')[0];
          const urls = SITEMAP_PATHS.map((routePath) => {
            const priority =
              routePath === '/'
                ? '1.0'
                : routePath.startsWith('/services/') || routePath.startsWith('/locations/')
                  ? '0.8'
                  : '0.7';
            const loc = routePath === '/' ? `${siteUrl}/` : `${siteUrl}${routePath}`;
            return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority}</priority>\n  </url>`;
          }).join('\n');

          fs.writeFileSync(
            path.join(distDir, 'sitemap.xml'),
            `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
          );
        },
      },
    ],
    build: {
      rollupOptions: {
        input: rollupInput,
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(rootDir, '.'),
      },
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
