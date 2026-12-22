import { profile, lab, pcos, bkash, audit, studies, skills, projects, explorations, filters, gym } from './data/content.mjs';
import { explorer, resultsChart } from './figures.mjs';
import { monogram, wordmark } from './logo.mjs';

export const escape = (value = '') => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

const shapes = {
  design: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M3 9h18M10 9v12"/>',
  expand: '<path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/>',
  arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  external: '<path d="M5 19 19 5M6 5h13v13"/>',
  down: '<path d="M12 4v16m-7-7 7 7 7-7"/>',
  back: '<path d="M20 12H4m7-7-7 7 7 7"/>',
  up: '<path d="M12 20V4m-7 7 7-7 7 7"/>',
  moon: '<path d="M21 13a9.25 9.25 0 0 1-10-10A9.1 9.1 0 1 0 21 13Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4"/>',
  mail: '<rect x="2.5" y="4.5" width="19" height="15" rx="3"/><path d="m3.5 6 8.5 7 8.5-7"/>',
  github: '<path stroke="none" fill="currentColor" d="M12 .7A11.5 11.5 0 0 0 8.36 23c.58.11.79-.25.79-.56v-2.12c-3.22.7-3.9-1.38-3.9-1.38-.53-1.35-1.3-1.71-1.3-1.71-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.57-.29-5.27-1.28-5.27-5.71 0-1.26.45-2.29 1.19-3.1-.12-.29-.51-1.47.12-3.06 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.24 2.77.12 3.06.74.81 1.19 1.84 1.19 3.1 0 4.44-2.71 5.41-5.29 5.7.42.36.78 1.06.78 2.14v3.19c0 .31.21.68.8.56A11.5 11.5 0 0 0 12 .7Z"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Zm0 0v6h6M8 12h8m-8 4h6"/>',
  location: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.65"/>',
  copy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V4a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h.5"/>',
  close: '<path d="m5 5 14 14M5 19 19 5"/>',
  code: '<path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 3l-4 18"/>',
  vision: '<path d="M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5"/><circle cx="12" cy="12" r="4"/>',
  award: '<circle cx="12" cy="9" r="7"/><path d="m7 14-2 8 7-3 7 3-2-8M9 9l2 2 4-4"/>',
  print: '<path d="M6 8V3h12v5M6 17H2V8h20v9h-4M6 14h12v8H6Zm12-3h1"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M3 15v5h18v-5"/>',
};

export function icon(name) {
  return `<svg class="icon-${name}" viewBox="0 0 24 24" aria-hidden="true">${shapes[name]}</svg>`;
}

export const arrow = icon('arrow');
export const diagonal = icon('external');
export const tags = items => `<ul class="tags" aria-label="Tools and methods">${items.map(item => `<li>${escape(item)}</li>`).join('')}</ul>`;
export const projectHref = project => project.url || '/work/#' + project.id;

function githubLink(url = profile.github, title = 'GitHub') {
  return `<a class="social" href="${escape(url)}" target="_blank" rel="noopener noreferrer">${icon('github')}${title}${diagonal}</a>`;
}

export function header(path) {
  const links = [
    ['Work', '/#work'], ['Research', '/#research'], ['About', '/#about'], ['Contact', '/#contact'],
  ];
  const current = path.startsWith('/work/') ? 'Work' : path.startsWith('/research/') ? 'Research' : '';
  return `<a class="skip-link" href="#main">Skip to content</a>
    <header class="site-header">
      <div class="container header-inner">
        ${monogram(profile.name)}
        <nav id="site-nav" aria-label="Main navigation">
          ${links.map(([label, href]) => `<a href="${href}"${label === current ? ' aria-current="location"' : ''}>${label}</a>`).join('')}
        </nav>
        <div class="header-actions">
          <button class="theme-toggle js-only" type="button" aria-label="Dark mode" aria-pressed="false">${icon('moon')}${icon('sun')}</button>
          ${path === profile.cv ? `<a class="button compact" href="/work/">All work ${arrow}</a>` : `<a class="button compact" href="${profile.cv}">View CV ${diagonal}</a>`}
          <button class="menu-toggle" type="button" aria-controls="site-nav" aria-expanded="false" aria-label="Menu"><span></span><span></span></button>
        </div>
      </div>
    </header>`;
}

export function footer() {
  return `<footer class="container footer-inner"><p>© ${new Date().getFullYear()} ${profile.name}</p>
    <a class="inline" href="#top">Back to top ${icon('up')}</a></footer>`;
}

export function contact() {
  return `<section class="contact" id="contact" tabindex="-1" aria-labelledby="contact-heading">
    <div class="container split">
      <div>
        <h2 id="contact-heading">Get in touch</h2>
        <p>I expect to graduate in ${profile.graduation}. I’d be glad to hear about software engineering roles or opportunities to collaborate on research.</p>
      </div>
      <div class="contact-actions">
        <a class="email" href="mailto:${profile.email}">${profile.email} ${diagonal}</a>
        <div class="contact-links">
          <button class="copy-email js-only" type="button" data-email="${profile.email}">${icon('copy')}<span>Copy email</span></button>
          ${githubLink()}
          <a class="inline" href="${profile.cv}">View CV ${diagonal}</a>
        </div>
        <p class="copy-feedback" role="status"></p>
      </div>
    </div>
  </section>`;
}

export function viewer() {
  return `<dialog class="image-dialog" aria-labelledby="dialog-title">
    <div class="dialog-head"><h2 id="dialog-title"></h2>
      <button type="button" class="dialog-close" aria-label="Close figure" autofocus>${icon('close')}</button>
    </div>
    <div class="dialog-content"></div>
  </dialog>`;
}

function introduction() {
  return `<section class="hero" aria-labelledby="hero-heading">
    <div class="container hero-grid">
      <div class="hero-copy">
        ${wordmark(profile.name)}
        <p class="focus-line">Software Development &amp; Applied Machine Learning</p>
        <p class="research-line">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m5 16 5-8 8 5m0 0 3-8m-3 8 2 7"/>
            <circle cx="5" cy="16" r="3"/><circle cx="10" cy="8" r="3"/><circle cx="18" cy="13" r="2.6"/>
          </svg>
          <span>Research interests in Bioinformatics and Computational Biology</span>
        </p>
        <p class="lead">I’m a final-year Computer Science and Engineering student at ${profile.university}. I led a team of four building a lab equipment system for our department, and I lead a study of explainable ultrasound classification. For my thesis, I evaluate predicted peptide structures.</p>
        <div class="actions">
          <a class="button primary" href="#work">View Projects ${icon('down')}</a>
          <a class="button" href="${profile.cv}">${icon('file')} View CV</a>
        </div>
        <div class="quick-links">
          ${githubLink()}
          <a class="social" href="mailto:${profile.email}">${icon('mail')}${profile.email}</a>
          <span class="location">${icon('location')}${profile.location}</span>
        </div>
      </div>
      <figure class="portrait">
        <img src="${profile.portrait}" alt="Portrait of ${profile.name}" width="880" height="1100" fetchpriority="high">
      </figure>
    </div>
  </section>`;
}

export function projectMeta(p) {
  return `<div class="project-meta"><strong>${p.role}</strong><span>${p.stage}</span>${p.team ? `<span>Team of ${p.team}</span>` : ''}</div>`;
}

function feature(p) {
  return `<article class="feature split" aria-labelledby="project-${p.id}">
    <div class="feature-copy">
      <div class="field">${icon(p === lab ? 'code' : 'vision')}${p.field}</div>
      <h3 id="project-${p.id}"><a href="${p.url}">${p.name}</a></h3>
      ${projectMeta(p)}
      <p class="question">${p.question}</p>
      <p>${p.story}</p>
      ${tags(p.stack)}
      <a class="text-link" href="${p.url}">${p === lab ? 'Read the LabLink case study' : 'Explore the PCOS research'} ${arrow}</a>
    </div>
    ${p === lab ? explorer() : resultsChart()}
  </article>`;
}

export function figmaLink() {
  return `<a class="button" href="${bkash.prototype}" target="_blank" rel="noopener noreferrer">Open Figma prototype ${diagonal}</a>`;
}

export function privacyPreview(compact = false) {
  return `<div class="privacy-preview" aria-hidden="true">
    ${['highlights', 'data-journey'].map(screen => `<div class="privacy-device">
      <img src="/assets/bkash-hci/${screen}.webp" width="780" height="1688" alt="" decoding="async" ${compact ? 'loading="lazy"' : 'fetchpriority="high"'}>
    </div>`).join('')}
  </div>`;
}

function privacyFeature() {
  return `<article class="feature split privacy-feature" aria-labelledby="project-${bkash.id}">
    <div class="feature-copy">
      <div class="field">${icon('design')}${bkash.field}</div>
      <h3 id="project-${bkash.id}"><a href="${bkash.url}">${bkash.name}</a></h3>
      ${projectMeta(bkash)}
      <p class="question">${bkash.question}</p>
      <p>${bkash.story}</p>
      ${tags(bkash.stack)}
      <div class="actions">
        <a class="button primary" href="${bkash.url}">View case study ${arrow}</a>
        ${figmaLink()}
      </div>
    </div>
    <a class="preview-link" href="${bkash.url}#comparison" aria-label="Compare the original bKash notice and prototype screens">${privacyPreview(true)}</a>
  </article>`;
}

function heading(id, title, link = '', intro = '') {
  return `<div class="section-heading"><div><h2 id="${id}-heading">${title}</h2>${intro && `<p>${intro}</p>`}</div>${link}</div>`;
}

function researchList() {
  return `<section class="container block" id="research" aria-labelledby="research-heading" tabindex="-1">
    ${heading('research', 'Research', `<a class="text-link" href="/work/?category=research">All research ${arrow}</a>`,
      'I’m drawn to questions where computing meets biology, and where a prediction still needs checking.')}
    <div class="research-list">
    ${studies.map(p => `<article class="research-row">
      <div class="metadata"><span>${p.field}</span><span>${p.stage}</span></div>
      <div>
        <h3><a href="${projectHref(p)}">${p.name}${p === audit ? ' — ' + p.title : ''}</a></h3>
        <p class="question">${p.question}</p>
        <p>${p.contribution}</p>
      </div>
      <span class="research-role">${p.role}</span>${arrow}
    </article>`).join('')}
    </div>
  </section>`;
}

function skillRows(list) {
  return list.map(({ name, tools, example }) => `<div class="skill">
    <h4>${name}</h4>
    <div><p>${tools.join(', ')}</p>
    ${example ? `<a class="inline" href="${projectHref(example)}">${example.name} ${arrow}</a>` : ''}</div>
  </div>`).join('');
}

function about() {
  return `<section class="container block" id="about" tabindex="-1" aria-labelledby="about-heading">
    ${heading('about', 'About me')}
    <div class="split about-body">
      <div class="bio">
        <p class="statement">I like problems that start with a practical question.</p>
        <p>Sometimes that means helping a lab keep track of its equipment. Sometimes it means checking what a model’s predictions are based on.</p>
        <p>I also tutor in Bangla and English. Teaching has taught me to look for the example that makes a difficult idea click.</p>
        <div class="education">
          <h3>Education</h3>
          <strong>${profile.degree}</strong>
          <p>${profile.university}, ${profile.location}</p>
          <p class="education-meta"><span>Expected ${profile.graduation}</span><span>CGPA ${profile.cgpa}</span></p>
        </div>
        <div id="certificates" class="recognition">
          <h3 id="recognition"><span id="certificates-heading">Recognition</span></h3>
          <p>${icon('award')}${profile.recognition}</p>
        </div>
      </div>
      <div class="skills">
        <h3 id="skills-heading">Technical skills</h3>
        ${skillRows(skills)}
      </div>
    </div>
  </section>`;
}

export function home() {
  return `${introduction()}
    <section class="container block selected" id="work" aria-labelledby="work-heading" tabindex="-1">
      ${heading('work', 'Selected work', `<a class="text-link" href="/work/">View all work ${arrow}</a>`,
        'Three projects, each with the question that shaped it.')}
      ${feature(lab)}
      ${feature(pcos)}
      ${privacyFeature()}
    </section>
    ${researchList()}
    <section class="container other" aria-labelledby="other-heading">
      <h2 id="other-heading">Other projects</h2>
      <div><h3><a href="${projectHref(gym)}">${gym.name} ${arrow}</a></h3><p>${gym.summary}</p></div>
    </section>
    ${about()}${contact()}`;
}

function indexRow(p) {
  const heading = p.url ? `<a href="${p.url}">${p.name}</a>` : p.name;
  return `<article id="${p.id}" data-project data-categories="${p.categories.join(' ')}" class="index-row">
    <div class="metadata"><span>${p.stage}</span>${p.role ? `<span>${p.role}</span>` : ''}</div>
    <div>
      <h3>${heading}</h3>
      <p>${p === lab ? `I led a team of four building a system to manage equipment, requests and loans for UIU’s CSE department.` : p.research || p.contribution || p.summary}</p>
      ${tags(p.stack)}
      ${p.detail ? `<details><summary>About this work<span class="sr-only"> — ${p.name}</span></summary><p>${p.detail}</p></details>` : ''}
    </div>
    ${p.url ? `<a class="text-link" href="${p.url}">${p.url.startsWith('/work/') ? 'Case study' : 'Thesis'}<span class="sr-only"> — ${p.name}</span>${arrow}</a>` : p.repository ? githubLink(p.repository, 'Source code') : ''}
  </article>`;
}

export function workIndex() {
  const all = [...projects, ...explorations];
  return `<div class="container work-index">
    <a class="breadcrumb" href="/">${icon('back')} Home</a>
    <h1>All work</h1>
    <p class="index-intro">Software, machine learning and research, from finished projects to ideas I’m still designing.</p>
    <div class="filter-bar">
      <div class="filters js-only" role="group" aria-label="Filter projects">
        ${Object.entries(filters).map(([id, label]) => `<button type="button" data-filter="${id}" aria-pressed="${id === 'all'}">${label}</button>`).join('')}
      </div>
      <div class="filter-state"><p class="filter-count" role="status">${all.length} projects</p><button type="button" data-reset-filters hidden>Reset</button></div>
    </div>
    <section data-group><h2 class="sr-only">Projects and research</h2>${projects.map(indexRow).join('')}</section>
    <section data-group><h2>In design</h2>${explorations.map(indexRow).join('')}</section>
  </div>${contact()}`;
}

export function sourceLink(p) {
  return githubLink(p.repository, p === lab ? 'Team repository' : 'Research repository');
}
