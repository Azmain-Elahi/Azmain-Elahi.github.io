import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const boot = readFileSync(new URL('../src/theme-init.js', import.meta.url), 'utf8');
const appearance = readFileSync(new URL('../src/appearance.js', import.meta.url), 'utf8');

function setup({ dark = false, saved = {}, storageBlocked = false } = {}) {
  class Element extends EventTarget {
    attributes = new Map();
    setAttribute(key, value) { this.attributes.set(key, value); }
    getAttribute(key) { return this.attributes.get(key); }
    click() { this.dispatchEvent(new Event('click')); }
  }

  const storage = new Map(Object.entries(saved));
  const themeButton = new Element();
  const meta = new Element();
  const root = { dataset: {}, style: {}, classList: new Set() };
  const themeMedia = new EventTarget();
  themeMedia.matches = dark;
  themeMedia.change = matches => {
    themeMedia.matches = matches;
    const event = new Event('change');
    Object.defineProperty(event, 'matches', { value: matches });
    themeMedia.dispatchEvent(event);
  };

  const globals = {
    document: {
      documentElement: root,
      querySelector: selector => ({ '.theme-toggle': themeButton, 'meta[name="theme-color"]': meta })[selector],
    },
    matchMedia: () => themeMedia,
    localStorage: {
      getItem(key) {
        if (storageBlocked) throw new Error('blocked');
        return storage.get(key) || null;
      },
      setItem(key, value) {
        if (storageBlocked) throw new Error('blocked');
        storage.set(key, value);
      },
    },
  };
  runInNewContext(boot, globals);
  const initialTheme = root.dataset.theme;
  runInNewContext(appearance, globals);
  return { root, initialTheme, themeButton, themeMedia, storage, meta };
}

test('saved theme wins before paint and stays selected across page loads', () => {
  const page = setup({ dark: true, saved: { 'azmain-theme': 'light' } });
  assert.equal(page.initialTheme, 'light');
  page.themeButton.click();
  assert.equal(page.root.dataset.theme, 'dark');
  assert.equal(page.themeButton.getAttribute('aria-pressed'), 'true');
  assert.equal(page.storage.get('azmain-theme'), 'dark');
  page.themeMedia.change(false);
  assert.equal(page.root.dataset.theme, 'dark');
  const nextPage = setup({ saved: Object.fromEntries(page.storage) });
  assert.equal(nextPage.initialTheme, 'dark');
  assert.equal(nextPage.meta.getAttribute('content'), '#030f09');
});

test('system changes are followed until the visitor chooses a theme', () => {
  const page = setup();
  assert.equal(page.root.dataset.theme, 'light');
  page.themeMedia.change(true);
  assert.equal(page.root.dataset.theme, 'dark');
  page.themeButton.click();
  assert.equal(page.root.dataset.theme, 'light');
  assert.equal(page.meta.getAttribute('content'), '#f8f8f5');
});

test('blocked storage does not prevent using the theme toggle', () => {
  const page = setup({ dark: true, storageBlocked: true });
  assert.equal(page.root.dataset.theme, 'dark');
  assert.doesNotThrow(() => page.themeButton.click());
  assert.equal(page.root.dataset.theme, 'light');
});

test('an obsolete theme value falls back to the system preference', () => {
  const page = setup({ dark: true, saved: { 'azmain-theme': 'auto' } });
  assert.equal(page.initialTheme, 'dark');
  page.themeMedia.change(false);
  assert.equal(page.root.style.colorScheme, 'light');
});
