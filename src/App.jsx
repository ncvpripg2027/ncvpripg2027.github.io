import React, { Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import { routes, redirects } from './routes';

// `components` maps each route path (and '*' for not-found) to a component.
// In the browser these are React.lazy wrappers (code splitting); at build time
// they are the already-loaded page components, so pages render to full HTML.
export default function App({ components }) {
  const NotFound = components['*'];
  return (
    <Suspense fallback={<div style={{ minHeight: '60vh' }} />}>
      <Routes>
        <Route element={<Layout />}>
          {routes.map((r) => {
            const C = components[r.path];
            return r.path === '/' ? (
              <Route key="index" index element={<C />} />
            ) : (
              <Route key={r.path} path={r.path.slice(1)} element={<C />} />
            );
          })}
          {redirects.map((r) => (
            <Route key={r.from} path={r.from.slice(1)} element={<Navigate to={r.to} replace />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
