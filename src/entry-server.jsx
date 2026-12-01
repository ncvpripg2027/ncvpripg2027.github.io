// Build-time renderer: produces the HTML for one URL (used by scripts/prerender.mjs).
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';
import { routes, notFound } from './routes';
import { headFor, headHtml } from './seo';
import { BASE } from './lib/base';

export { routes, notFound };
export { redirects } from './routes';
export { BASE } from './lib/base';
export { site } from './site';

let components;
async function loadAll() {
  if (components) return components;
  components = { '*': (await notFound.load()).default };
  for (const r of routes) components[r.path] = (await r.load()).default;
  return components;
}

export async function render(url, route, isNotFound = false) {
  const comps = await loadAll();
  const html = renderToString(
    <StaticRouter location={BASE + url} basename={BASE || undefined}>
      <App components={comps} />
    </StaticRouter>
  );
  return { html, head: headHtml(headFor(route, { isNotFound })) };
}
