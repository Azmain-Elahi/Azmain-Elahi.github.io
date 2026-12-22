// Runs before styles to apply the saved theme without a light/dark flash.
(() => {
  document.documentElement.classList.add('js');
  let theme;
  try { theme = localStorage.getItem('azmain-theme'); } catch {}
  if (theme !== 'dark' && theme !== 'light') theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
})();
