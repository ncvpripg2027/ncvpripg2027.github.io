import React, { lazy } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './styles/global.css';
import App from './App';
import { routes, notFound, routeFor } from './routes';
import { BASE, stripBase } from './lib/base';

// Lazy (code-split) page components, keyed by path.
const components = { '*': lazy(notFound.load) };
routes.forEach((r) => { components[r.path] = lazy(r.load); });

const container = document.getElementById('root');
const app = (
  <React.StrictMode>
    <BrowserRouter basename={BASE || undefined}>
      <App components={components} />
    </BrowserRouter>
  </React.StrictMode>
);

if (container.firstElementChild) {
  // Page was pre-rendered at build time: load this page's code first, then
  // hydrate so the server HTML is reused without a flash.
  const current = routeFor(stripBase(window.location.pathname)) || notFound;
  current.load().then(() => hydrateRoot(container, app));
} else {
  createRoot(container).render(app);
}
