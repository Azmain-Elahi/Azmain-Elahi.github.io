// Without JavaScript all six figures remain visible and link to the full PNGs.
const gallery = document.querySelector('.privacy-gallery');
const views = [...gallery.querySelectorAll('[data-view]')];
const screens = gallery.querySelectorAll('[data-screen]');
const narrow = matchMedia('(max-width: 640px)');
let selected = 'data-journey';

function selectScreen(id) {
  selected = id;
  for (const button of views) {
    button.hidden = !narrow.matches && button.dataset.view === 'original';
    button.setAttribute('aria-pressed', String(button.dataset.view === id));
  }
  for (const screen of screens) {
    const pinned = !narrow.matches && screen.dataset.screen === 'original';
    screen.hidden = !pinned && screen.dataset.screen !== id;
  }
}

for (const button of views) {
  button.addEventListener('click', () => selectScreen(button.dataset.view));
  button.addEventListener('keydown', event => {
    const visible = views.filter(view => !view.hidden);
    const index = visible.indexOf(button);
    const next = {
      ArrowRight: (index + 1) % visible.length,
      ArrowLeft: (index + visible.length - 1) % visible.length,
      Home: 0,
      End: visible.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    visible[next].focus();
    visible[next].click();
  });
}
narrow.addEventListener('change', () => selectScreen(selected === 'original' ? 'data-journey' : selected));
selectScreen(selected);
gallery.classList.add('is-ready');

// Fetch the hidden screens once someone reaches for the gallery, so switching never flashes blank.
const warm = () => gallery.querySelectorAll('img').forEach(img => { img.loading = 'eager'; });
for (const type of ['pointerover', 'focusin']) gallery.addEventListener(type, warm, { once: true });

// Keep the shared dialog controls visible when reading a tall screen at native size.
const screenDialog = document.querySelector('.image-dialog');
const viewport = screenDialog.querySelector('.dialog-content');
const zoom = document.createElement('button');
zoom.type = 'button';
zoom.className = 'privacy-zoom';
zoom.textContent = 'Actual size';
screenDialog.querySelector('.dialog-close').before(zoom);
viewport.tabIndex = 0;
viewport.setAttribute('role', 'region');
viewport.setAttribute('aria-label', 'Enlarged screen');
zoom.addEventListener('click', () => {
  const full = viewport.classList.toggle('full-size');
  zoom.textContent = full ? 'Fit width' : 'Actual size';
  viewport.scrollTo(0, 0);
  viewport.focus();
});
screenDialog.addEventListener('close', () => {
  viewport.classList.remove('full-size');
  zoom.textContent = 'Actual size';
  viewport.scrollTo(0, 0);
});
