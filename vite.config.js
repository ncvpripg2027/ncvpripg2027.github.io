import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Make `vite preview` behave like the production Apache rules (dist/.htaccess):
// 301 for moved URLs and trailing slashes, and a real 404 page for unknown URLs.
function previewLikeApache() {
  return {
    name: 'preview-like-apache',
    configurePreviewServer(server) {
      const dist = path.resolve('dist');
      const base = server.config.base.replace(/\/+$/, '');
      server.middlewares.use((req, res, next) => {
        const url = new URL(req.originalUrl || req.url, 'http://x');
        let p = decodeURIComponent(url.pathname);
        if (base && p.startsWith(base)) p = p.slice(base.length) || '/';
        const redirect = (to) => { res.statusCode = 301; res.setHeader('Location', base + to + url.search); res.end(); };
        if (/^\/day[1-3]\/?$/.test(p)) return redirect('/program');
        if (/^\/(call-for-abstract|accepted-abstracts|srs)\/?$/.test(p)) return redirect('/calls');
        if (p.length > 1 && p.endsWith('/')) return redirect(p.replace(/\/+$/, ''));
        if (p === '/' || fs.existsSync(path.join(dist, p)) || fs.existsSync(path.join(dist, `${p}.html`))) return next();
        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end(fs.readFileSync(path.join(dist, '404.html')));
      });
    },
  };
}

// BASE_PATH: '/' for a domain root (custom domain), or '/<repo>/' for a GitHub Pages project site.
const base = process.env.BASE_PATH ? `/${process.env.BASE_PATH.replace(/^\/+|\/+$/g, '')}/`.replace('//', '/') : '/';

// The calendar day on which the build (or dev server) started, as 'YYYY-MM-DD'.
// The pre-rendered HTML and the first render in the browser must be identical,
// so anything date-dependent (the "next deadline" line on the home page) uses
// this fixed day first and switches to the visitor's real date after loading.
// BUILD_DAY=2027-01-16 overrides it, for testing.
const d = new Date();
const pad = (n) => String(n).padStart(2, '0');
const buildDay = /^\d{4}-\d{2}-\d{2}$/.test(process.env.BUILD_DAY || '')
  ? process.env.BUILD_DAY
  : `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export default defineConfig({
  base,
  define: { __BUILD_DAY__: JSON.stringify(buildDay) },
  plugins: [react(), previewLikeApache()],
  build: { sourcemap: false, assetsInlineLimit: 0 },
});
