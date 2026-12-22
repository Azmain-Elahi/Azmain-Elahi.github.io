const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');
const header = document.querySelector('.site-header');

function closeMenu(restoreFocus = false) {
  menu.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('is-open');
  if (restoreFocus) menu.focus();
}
menu.addEventListener('click', () => {
  if (menu.getAttribute('aria-expanded') === 'true') return closeMenu();
  menu.setAttribute('aria-expanded', 'true');
  navigation.classList.add('is-open');
  navigation.querySelector('a').focus();
});
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('is-open')) closeMenu(true);
});
document.addEventListener('click', event => {
  if (!header.contains(event.target)) closeMenu();
});
header.addEventListener('focusout', event => {
  if (event.relatedTarget && !header.contains(event.relatedTarget)) closeMenu();
});
matchMedia('(min-width: 761px)').addEventListener('change', () => closeMenu());

if (location.pathname === '/') {
  const links = [...navigation.querySelectorAll('a')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  let highlighted;
  function highlightSection() {
    const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    const index = atEnd ? sections.length - 1 : sections.findLastIndex(section =>
      section.getBoundingClientRect().top <= header.offsetHeight + 100);
    if (index === highlighted) return;
    links[highlighted]?.removeAttribute('aria-current');
    links[index]?.setAttribute('aria-current', 'location');
    highlighted = index;
  }
  window.addEventListener('scroll', highlightSection, { passive: true });
  window.addEventListener('resize', highlightSection);
  highlightSection();
}

const copyButton = document.querySelector('.copy-email');
let resetFeedback;
copyButton?.addEventListener('click', async () => {
  const feedback = document.querySelector('.copy-feedback');
  const label = copyButton.querySelector('span');
  window.clearTimeout(resetFeedback);
  label.textContent = 'Copy email';
  try {
    await navigator.clipboard.writeText(copyButton.dataset.email);
    feedback.textContent = 'Email address copied.';
    label.textContent = 'Copied';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(document.querySelector('.email'));
    selection.removeAllRanges();
    selection.addRange(range);
    feedback.textContent = 'Copy unavailable. Use Copy on the selected email address.';
  }
  resetFeedback = window.setTimeout(() => {
    label.textContent = 'Copy email';
    feedback.textContent = '';
  }, 4000);
});

const filters = [...document.querySelectorAll('[data-filter]')];
if (filters.length) {
  const cards = [...document.querySelectorAll('[data-project]')];
  const groups = document.querySelectorAll('[data-group]');
  const count = document.querySelector('.filter-count');
  const reset = document.querySelector('[data-reset-filters]');

  function showCategory(category) {
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
    let visible = 0;
    for (const card of cards) {
      card.hidden = category !== 'all' && !card.dataset.categories.split(' ').includes(category);
      if (!card.hidden) visible++;
    }
    groups.forEach(group => { group.hidden = !group.querySelector('[data-project]:not([hidden])'); });
    count.textContent = `${visible} project${visible === 1 ? '' : 's'}`;
    reset.hidden = category === 'all';
  }

  function readCategory() {
    const selected = new URLSearchParams(location.search).get('category');
    const valid = filters.some(button => button.dataset.filter === selected);
    const target = cards.find(card => card.id === location.hash.slice(1));
    const conflicts = target && !target.dataset.categories.split(' ').includes(selected);
    showCategory(valid && !conflicts ? selected : 'all');
    if (target && conflicts) target.scrollIntoView({ behavior: 'instant' });
  }

  function selectCategory(category) {
    const url = new URL(location.href);
    url.hash = '';
    if (category === 'all') url.searchParams.delete('category');
    else url.searchParams.set('category', category);
    if (url.href !== location.href) history.pushState(null, '', url);
    showCategory(category);
  }

  filters.forEach(button => button.addEventListener('click', () => selectCategory(button.dataset.filter)));
  reset.addEventListener('click', () => {
    selectCategory('all');
    filters[0].focus();
  });
  window.addEventListener('popstate', readCategory);
  window.addEventListener('hashchange', readCategory);
  readCategory();
}

function selectScope(container, scope) {
  container.querySelectorAll('[data-scope]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.scope === scope));
  });
  container.querySelectorAll('[data-part]').forEach(part => {
    part.classList.toggle('active', part.dataset.part === scope);
  });
  container.querySelectorAll('[data-note]').forEach(note => {
    note.classList.toggle('active', note.dataset.note === scope);
  });
}

// The enlarged figure has its own controls. Keep its selection when returning to the page.
const dialog = document.querySelector('.image-dialog');
let original;
let opener;
document.addEventListener('click', event => {
  const button = event.target.closest('[data-scope]');
  if (button) selectScope(button.closest('[data-zoom-content]'), button.dataset.scope);
});
document.querySelectorAll('[data-zoom]').forEach(button => {
  button.addEventListener('click', event => {
    if (button.href && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog?.showModal)) return;
    event.preventDefault();
    opener = button;
    const figure = button.closest('figure');
    original = figure.querySelector('[data-zoom-content]');
    dialog.querySelector('.dialog-content').replaceChildren(original.cloneNode(true));
    dialog.querySelector('#dialog-title').textContent = figure.dataset.title || figure.querySelector('figcaption span').textContent;
    dialog.showModal();
    dialog.scrollTop = 0;
  });
});
dialog?.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog?.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const { left, right, top, bottom } = dialog.getBoundingClientRect();
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
});
dialog?.addEventListener('close', () => {
  const selection = dialog.querySelector('[data-scope][aria-pressed="true"]');
  if (selection) selectScope(original, selection.dataset.scope);
  dialog.querySelector('.dialog-content').replaceChildren();
  opener.focus({ preventScroll: true });
});
document.querySelector('[data-print]')?.addEventListener('click', () => window.print());
