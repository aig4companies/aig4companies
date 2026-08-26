/* ============================================================
   AI Guide for Companies — Router
   Hash-based SPA routing for static hosting
   ============================================================ */

const Router = (() => {
  const routes = new Map();
  let currentRoute = null;
  let currentParams = {};

  function parseHash() {
    const hash = window.location.hash.slice(1) || '/dashboard';
    const parts = hash.split('?');
    const path = parts[0];
    const queryString = parts[1] || '';
    const params = {};
    if (queryString) {
      queryString.split('&').forEach(pair => {
        const [key, val] = pair.split('=');
        params[decodeURIComponent(key)] = decodeURIComponent(val || '');
      });
    }
    return { path, params };
  }

  function matchRoute(path) {
    // Try exact match first
    if (routes.has(path)) {
      return { handler: routes.get(path), params: {} };
    }
    // Try pattern matching (e.g., /use-case/:type/:id)
    for (const [pattern, handler] of routes) {
      const patternParts = pattern.split('/');
      const pathParts = path.split('/');
      if (patternParts.length !== pathParts.length) continue;

      const params = {};
      let match = true;
      for (let i = 0; i < patternParts.length; i++) {
        if (patternParts[i].startsWith(':')) {
          params[patternParts[i].slice(1)] = pathParts[i];
        } else if (patternParts[i] !== pathParts[i]) {
          match = false;
          break;
        }
      }
      if (match) return { handler, params };
    }
    return null;
  }

  function handleRoute() {
    const { path, params: queryParams } = parseHash();
    const match = matchRoute(path);

    if (match) {
      currentRoute = path;
      currentParams = { ...match.params, ...queryParams };
      // Update active nav state
      document.querySelectorAll('.sidebar__nav-item').forEach(item => {
        const href = item.getAttribute('data-route');
        if (href) {
          const isActive = path === href || path.startsWith(href + '/');
          item.classList.toggle('active', isActive);
        }
      });
      // Render page
      const mainContent = document.getElementById('main-content');
      if (mainContent) {
        mainContent.innerHTML = '';
        match.handler(currentParams, mainContent);
      }
    } else {
      // 404 — redirect to dashboard
      Router.navigate('/dashboard');
    }
  }

  return {
    register(path, handler) {
      routes.set(path, handler);
    },

    navigate(path, params = {}) {
      let hash = path;
      const queryParts = Object.entries(params)
        .filter(([, v]) => v !== undefined && v !== null && v !== '')
        .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`);
      if (queryParts.length) hash += '?' + queryParts.join('&');
      window.location.hash = hash;
    },

    getCurrentRoute() { return currentRoute; },
    getCurrentParams() { return { ...currentParams }; },

    init() {
      window.addEventListener('hashchange', handleRoute);
      // Initial route
      handleRoute();
    }
  };
})();
