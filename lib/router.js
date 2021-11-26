'use strict';

// Tiny pattern matcher: /widgets/:id style, method-aware, query-ignorant.
class Router {
  constructor() {
    this.routes = [];
  }

  add(method, pattern, handler) {
    const parts = String(pattern).split('/').filter(Boolean);
    const keys = parts.filter((p) => p.startsWith(':')).map((p) => p.slice(1));
    const regex = new RegExp(
      '^/' + parts.map((p) => (p.startsWith(':') ? '([^/]+)' : p)).join('/') + '/?$'
    );
    this.routes.push({ method, regex, keys, handler });
    return this;
  }

  match(method, url) {
    const clean = String(url || '/').split('?')[0];
    for (const r of this.routes) {
      if (r.method !== method) {
        continue;
      }
      const m = clean.match(r.regex);
      if (!m) {
        continue;
      }
      const params = {};
      r.keys.forEach((key, i) => {
        params[key] = decodeURIComponent(m[i + 1]);
      });
      return { handler: r.handler, params };
    }
    return null;
  }
}

module.exports = { Router };
