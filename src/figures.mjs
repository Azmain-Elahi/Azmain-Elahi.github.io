import { lab, pcos } from './data/content.mjs';

const platform = `<path class="shadow" d="M-83 35 0-4 83 35 0 75Z"/>
  <path class="side" d="M-82 27 0 61 82 27V34L0 71-82 34Z"/>
  <path class="paper" d="M-82 27 0-11 82 27 0 64Z"/>
  <path d="M0 64v7" />`;

const inventory = `<path class="side" d="M-61-43-19-64 62-33V27L20 48-61 16Z"/>
  <path class="paper" d="M-61-43 20-12V48L-61 16Z"/>
  <path class="soft" d="M-61-43-19-64 62-33 20-12Z"/>
  <path d="M-37-47-12-37M-31-50-6-40M-25-53 0-43M29-7 52-18M29-2 52-13M29 3 52-8M29 8 52-3"/>
  <g transform="matrix(1 .38 0 1 -55 -34)">
    <rect width="45" height="34" rx="3" class="solid"/>
    <path class="trace" d="M3 17H8L13 12 16 24 22 5 26 27 31 14 35 17H42"/>
    <circle class="soft" cx="58" cy="9" r="7"/>
    <circle class="paper" cx="56" cy="10" r="6"/><path d="M56 10 59 6"/>
    <circle class="soft" cx="57" cy="27" r="5"/>
    <circle class="paper" cx="55" cy="28" r="4"/>
    <path d="M1 43H15M20 43h5M30 43h5M40 43h5"/>
    <circle class="solid" cx="57" cy="43" r="3"/>
  </g>
  <path class="solid" d="M-56 18v5l8 3v-5M10 44v5l8 3v-5M52 32v4l6-3v-4"/>`;

const requests = `<path class="soft" d="M-57 16 2-12 60 13 -2 43Z"/>
  <path class="paper" d="M-57 11 2-17 60 8 -2 38Z"/>
  <g transform="matrix(1 .36 -.17 .95 -22 -73)">
    <rect x="6" y="-3" width="72" height="103" rx="5" class="side"/>
    <rect width="72" height="103" rx="5" class="soft"/>
    <rect x="6" y="6" width="60" height="90" rx="2" class="paper"/>
    <path class="solid" d="M21 12V1H30A6 6 0 0 1 42 1H51V12Z"/>
    <circle cx="36" cy="1" r="2" class="paper"/>
    <path d="M14 23H49M14 28H36M32 44H56M32 49H48M32 61H56M32 66H46M32 78H56M32 83H51"/>
    <path class="soft" d="M14 40h10v10H14ZM14 57h10v10H14ZM14 74h10v10H14Z"/>
    <path d="m16 44 3 3 7-10m-10 24 3 3 7-10"/>
  </g>`;

const maintenance = `<g transform="translate(12 -12)">
    <path class="side" d="M-63 0-15-22 49 2V34L2 57-63 33Z"/>
    <path class="paper" d="M-63 0 2 24V57L-63 33Z"/>
    <path class="soft" d="M-63 0-15-22 49 2 2 24Z"/>
    <path d="M-63 10 2 34 49 12M-54 28l46 17M-54 24l46 17"/>
    <path class="solid" d="M-51 11l8 3v11l-8-3ZM-21 22l8 3v11l-8-3Z"/>
    <path class="paper" d="M-33-3v-10l6-3 29 11V6l-6 3V0l-23-8v8Z"/>
  </g>
  <g transform="translate(21 -34) rotate(35)">
    <path class="side" d="M-6-18Q-19-24-9-42L-5-31H6L12-44Q27-28 10-16L10 32Q10 43 0 43L-6 37Z"/>
    <path class="paper" d="M-10-17Q-24-25-12-40L-7-29H3L8-41Q20-25 5-16L5 34A7.5 7.5 0 0 1-10 34Z"/>
    <circle cx="-2.5" cy="34" r="3" class="soft"/><path d="M-2-12V22"/>
  </g>`;

function scopeArt() {
  const artwork = [inventory, requests, maintenance];
  return `<svg class="scope-art" viewBox="0 0 600 175" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="System scope illustrated by a lab instrument, requisition form and maintenance kit">
    <path d="M154 94h292" stroke-dasharray="3 5"/>
    ${lab.scope.map(({ id }, index) => `
      <g transform="translate(${100 + index * 200} 89)">
        <g data-part="${id}" class="module${index === 0 ? ' active' : ''}">${platform}${artwork[index]}</g>
      </g>`).join('')}
  </svg>`;
}

function figureHeader(title, icon, enlarge = true) {
  return `<figcaption>
    <span>${icon}${title}</span>
    ${enlarge ? `<button class="expand js-only" type="button" data-zoom aria-label="Enlarge ${title}" title="Enlarge figure">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/></svg>
    </button>` : ''}
  </figcaption>`;
}

export function explorer() {
  const icon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 10 5-10 5L2 8Zm-10 9 10 5 10-5M2 16l10 5 10-5"/></svg>';
  return `<figure class="figure explorer">
    ${figureHeader('System scope', icon)}
    <div data-zoom-content>
      ${scopeArt()}
      <div class="scope-switch" role="group" aria-label="Explore LabLink">
        ${lab.scope.map(({ id, name }, index) => `<button type="button" data-scope="${id}" aria-pressed="${index === 0}">${name}</button>`).join('')}
      </div>
      <div class="scope-description" role="status" aria-atomic="true">
        ${lab.scope.map(({ id, name, text }, index) => `<p data-note="${id}" class="${index === 0 ? 'active' : ''}"><b>${name}. </b>${text}</p>`).join('')}
      </div>
    </div>
  </figure>`;
}

export function percentageChart(title, rows) {
  const icon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3v17h18M7 6h13M7 11h8M7 16h10"/></svg>';
  return `${figureHeader(title, icon, false)}
    <dl class="chart">
      ${rows.map(([label, score]) => `<div class="metric">
        <dt>${label}</dt>
        <dd>${score}%</dd>
        <dd class="track" aria-hidden="true"><span style="width:${score}%"></span></dd>
      </div>`).join('')}
    </dl>
    <div class="scale" aria-hidden="true"><span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span></div>`;
}

export function resultsChart() {
  return `<figure class="figure results">
    ${percentageChart('Reported accuracy', pcos.results.map(r => [r.label, r.accuracy.toFixed(2)]))}
    <details>
      <summary>How should I read these results?</summary>
      <p>Accuracy was lower on the external dataset. The two scores alone can’t tell us why they differ, whether the same model configuration was used, or how well a model would perform in clinical practice.</p>
    </details>
  </figure>`;
}

export function topology() {
  const icon = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="16" r="3"/><circle cx="19" cy="16" r="3"/><path d="M5 13C5 1 19 1 19 13"/></svg>';
  return `<figure class="figure topology">
    ${figureHeader('Connectivity schematic', icon)}
    <div data-zoom-content>
      <svg viewBox="0 0 520 205" role="img" aria-label="Three arcs illustrate possible connections between six positions along a chain.">
        <path d="M20 116H500" stroke="currentColor" stroke-dasharray="3 6" stroke-width="2"/>
        <g fill="none" stroke="currentColor" stroke-width="2.4">
          <path d="M50 116C50-20 302-20 302 116"/>
          <path d="M134 116C134 36 386 36 386 116"/>
          <path d="M218 116C218 216 470 216 470 116"/>
        </g>
        ${Array.from({length:6}, (_, i) => `<g transform="translate(${50 + 84 * i} 116)"><circle r="19" fill="var(--card)" stroke="currentColor" stroke-width="2"/><text fill="currentColor" text-anchor="middle" y="7" font-size="20">C</text></g>`).join('')}
      </svg>
      <p>Each C marks a cysteine position. The arcs illustrate possible connections in a simplified example.</p>
    </div>
  </figure>`;
}
