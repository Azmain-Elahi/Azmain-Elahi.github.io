import { profile, cvProjects, lab, pcos, skills } from './data/content.mjs';
import { escape, icon } from './components.mjs';

function entry(p) {
  const name = p.title && !p.title.startsWith(p.name) ? p.name + ' — ' + p.title : p.title || p.name;
  const summary = p === lab ? `I led a team of ${p.team} building an equipment management system for UIU’s CSE department. I coordinated requirements and responsibilities, and oversaw documentation across ${p.roles} user roles. Our scope included stock, loans, procurement, maintenance, returns and financial settlement.` : p.contribution || p.summary;
  return `<article>
    <div class="cv-row"><h3>${name}</h3><span>${[p.role, p.stage].filter(Boolean).join(' · ')}</span></div>
    <p>${summary}</p>
    ${p === pcos ? `<p class="cv-metrics">Reported accuracy · ${p.results.map(r => `${r.label} ${r.accuracy}%`).join(' · ')}</p>` : ''}
    <p class="cv-tools">${p.stack.join(' · ')}${p.repository ? ` · <a href="${p.repository}">Repository ${icon('external')}</a>` : ''}</p>
  </article>`;
}

export function cvContent() {
  return `<article class="cv">
    <header>
      <h1>${profile.name}</h1>
      <p>${escape(profile.focus)}</p>
      <div class="cv-links"><span>${profile.location}</span>
        <a href="mailto:${profile.email}">${profile.email}</a>
        <a href="${profile.github}">${profile.github.replace('https://', '')}</a>
      </div>
      <p class="profile-summary">Final-year CSE student with experience leading a university software project and ongoing computer vision research. I’m interested in software engineering, applied machine learning and computational biology.</p>
    </header>
    <section>
      <h2>Education</h2>
      <div class="cv-row"><h3>${profile.degree}</h3><span>Expected ${profile.graduation}</span></div>
      <p>${profile.university}, ${profile.location} · CGPA ${profile.cgpa}</p>
    </section>
    <section>
      <h2>Projects and research</h2>
      ${cvProjects.map(entry).join('')}
    </section>
    <section>
      <h2>Technical skills</h2>
      <dl>${skills.map(s => `<div><dt>${s.name}</dt><dd>${s.tools.join(', ')}</dd></div>`).join('')}</dl>
    </section>
    <section>
      <h2>Recognition</h2>
      <p>${profile.recognition}</p>
    </section>
  </article>`;
}

export function cvPage(content, pdf) {
  return `<div class="container cv-page">
    <div class="cv-controls">
      <a class="breadcrumb" href="/">${icon('back')} Home</a>
      <div class="actions">
        <button class="button js-only" type="button" data-print>${icon('print')} Print CV</button>
        ${pdf ? `<a class="button primary" href="${pdf}" download="Azmain-Elahi-CV.pdf">${icon('download')} Download PDF</a>` : ''}
      </div>
    </div>
    ${content}
  </div>`;
}
