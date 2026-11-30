// Site-wide theme: dark by default, light when the visitor picks it.
// Load this in <head> (not deferred) so the theme is set before first paint.
(() => {
  const root = document.documentElement;
  try {
    if (localStorage.getItem('theme') === 'light') root.dataset.theme = 'light';
  } catch (e) {}

  const MOON = '<svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  const SUN = '<svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';

  function setup() {
    let toggle = document.getElementById('theme-toggle');
    if (!toggle) {
      const nav = document.querySelector('.site-header .nav');
      if (!nav) return;
      toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.id = 'theme-toggle';
      toggle.className = 'theme-toggle';
      toggle.innerHTML = MOON + SUN;
      nav.appendChild(toggle);
    }

    const sync = () => {
      const light = root.dataset.theme === 'light';
      toggle.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
    };

    toggle.addEventListener('click', () => {
      const light = root.dataset.theme !== 'light';
      if (light) root.dataset.theme = 'light';
      else delete root.dataset.theme;
      try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch (e) {}
      sync();
    });
    sync();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup);
  else setup();
})();
