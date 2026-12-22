const themeButton = document.querySelector('.theme-toggle');
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
const root = document.documentElement;
let manualTheme = false;
try {
  manualTheme = ['dark', 'light'].includes(localStorage.getItem('azmain-theme'));
} catch {
  // A manual choice can still last for this page when storage is blocked.
}

function applyTheme(theme) {
  const dark = theme === 'dark';
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  themeButton?.setAttribute('aria-pressed', String(dark));
  if (themeButton) themeButton.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#030f09' : '#f8f8f5');
}

applyTheme(root.dataset.theme || (systemTheme.matches ? 'dark' : 'light'));
themeButton?.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  manualTheme = true;
  applyTheme(next);
  try { localStorage.setItem('azmain-theme', next); } catch {}
});
systemTheme.addEventListener('change', event => {
  if (!manualTheme) applyTheme(event.matches ? 'dark' : 'light');
});
