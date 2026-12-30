/* Light / dark mode for every page.
 * Load this in <head> before the stylesheets so the right theme is set before the first paint.
 * Until the visitor picks a mode, the site follows the device setting. The choice stays in this browser. */
(() => {
  const KEY = 'theme';
  const root = document.documentElement;
  const device = matchMedia('(prefers-color-scheme: dark)');
  const isTheme = value => value === 'light' || value === 'dark';
  // Kept in memory too, so the toggle still works when storage is blocked.
  let choice = null;
  try { choice = localStorage.getItem(KEY); } catch {}

  function apply() {
    const theme = isTheme(choice) ? choice : device.matches ? 'dark' : 'light';
    root.dataset.theme = theme;
    document.querySelectorAll('[data-theme-toggle]').forEach(button => {
      button.setAttribute('aria-checked', String(theme === 'dark'));
    });
    const bar = document.querySelector('meta[name="theme-color"][data-dark]');
    if (bar) {
      bar.dataset.light ??= bar.content;
      bar.content = theme === 'dark' ? bar.dataset.dark : bar.dataset.light;
    }
  }

  apply();
  document.addEventListener('DOMContentLoaded', apply);
  device.addEventListener('change', apply);
  // Keep other open tabs in step. A null key means all storage was cleared.
  addEventListener('storage', event => {
    if (event.key !== KEY && event.key !== null) return;
    choice = event.newValue;
    apply();
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('[data-theme-toggle]')) return;
    choice = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(KEY, choice); } catch {}
    apply();
  });
})();
