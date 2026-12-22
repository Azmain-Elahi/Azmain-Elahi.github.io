import { bkash, lab, profile } from './data/content.mjs';
import { figmaLink, icon, privacyPreview } from './components.mjs';
import { percentageChart } from './figures.mjs';

const screens = [
  {
    id: 'original', label: 'Original', title: 'Original notice',
    alt: 'A long list of data categories and legal terms ends with a checkbox and an “I Agree” button.',
    caption: 'Readers have to search the full text for details before agreeing.',
  },
  {
    id: 'data-journey', label: 'Data journey', title: 'Data journey',
    alt: 'Follow your data shows collection, use and sharing. The expanded sharing step lists five groups and quotes the notice.',
    caption: 'Readers can follow their data from collection to sharing and check each step against the notice.',
  },
  {
    id: 'highlights', label: 'Highlights', title: 'Highlighted terms',
    alt: 'Yellow highlights mark retention terms. An orange note flags the missing retention period.',
    caption: 'We highlighted key terms and flagged questions the notice leaves unanswered.',
  },
  {
    id: 'explanation', label: 'Plain language', title: 'Plain language',
    alt: 'A definition sheet explains that “as long as necessary” gives no specific number of days or years.',
    caption: 'Tapping a phrase opens an explanation in everyday language without losing the reader’s place.',
  },
  {
    id: 'summary', label: 'Summary', title: 'Ranked summary',
    alt: 'A list of ten key points puts critical items first. Each point includes a link to its source.',
    caption: 'We ranked the main points by importance and linked each one back to the relevant passage.',
  },
  {
    id: 'ask', label: 'Q&A', title: 'Questions & answers',
    alt: 'A reader asks whether bKash sells data to advertisers. The response says that the notice does not say.',
    caption: 'Readers can ask a question and see when the notice gives no clear answer.',
  },
];

function overview() {
  return `<header class="privacy-overview" aria-label="Project overview">
    <div class="privacy-lead split">
      <div class="case-title">
        <div class="field">${icon('design')} UI/UX Design · User Research</div>
        <h1>${bkash.name}</h1>
        <p class="privacy-question">${bkash.question}</p>
        <p>Both groups answered just over half the questions correctly. We designed a bilingual Figma prototype to help readers check unfamiliar terms and see where their data goes.</p>
        <div class="actions">
          <a class="button primary" href="#comparison">Compare screens ${icon('down')}</a>
          <a class="button" href="${bkash.pdf}" download>${icon('download')} Download PDF</a>
        </div>
      </div>
      ${privacyPreview()}
    </div>
    <dl class="privacy-credits">
      <div><dt>${profile.name}</dt><dd>${bkash.role}</dd></div>
      <div><dt>${bkash.stage}</dt><dd>Team ${bkash.teamName}</dd></div>
      <div><dt>${bkash.field}</dt><dd>${profile.university}</dd></div>
    </dl>
  </header>`;
}

function gallery() {
  return `<div class="privacy-gallery">
    <div class="privacy-switch" role="group" aria-label="Choose a prototype screen">
      ${screens.map(({ id, label }) => `<button type="button" data-view="${id}" aria-pressed="${id === 'data-journey'}">${label}</button>`).join('')}
    </div>
    <div class="privacy-pair" aria-live="polite">
      ${screens.map(({ id, title, caption, alt }) => `<figure data-screen="${id}" data-title="${title}">
        <figcaption><span><b>${id === 'original' ? 'Before' : 'After'}</b> ${title}</span>${caption}</figcaption>
        <a data-zoom href="/assets/bkash-hci/${id}.png" aria-label="Enlarge ${title}" title="Enlarge ${title}">
          <img data-zoom-content class="privacy-screen" width="780" height="1688" loading="lazy" decoding="async"
            src="/assets/bkash-hci/${id}.webp" alt="${alt}">
          <span>${icon('expand')} Enlarge</span>
        </a>
      </figure>`).join('')}
    </div>
    <div class="actions">
      ${figmaLink()}
      <a class="text-link" href="${bkash.pdf}" target="_blank" rel="noopener noreferrer">${icon('file')} View case study PDF ${icon('external')}</a>
    </div>
    <p class="privacy-hint">Figma may ask you to sign in. You can view all six screens here without an account.</p>
  </div>`;
}

export const privacyStudy = {
  project: bkash,
  next: lab,
  intro: bkash.summary,
  overview,
  sections: [
    ['problem', 'The problem', `
      <p>How long will a company keep my data? A phrase like <strong>“as long as necessary”</strong> can be easy to read and still leave that question open.</p>
      <p>For our independent academic study, we used the bKash privacy notice to explore how readers make sense of these gaps before giving consent.</p>`],
    ['research', 'User research', `
      <dl class="privacy-counts">
        <div><dt>Research participants</dt><dd>47</dd></div>
        <div><dt>Follow-up interviews</dt><dd>5</dd></div>
      </dl>
      <p>We gave 25 students an English excerpt from the notice and 22 students the same passage in Bangla. Each student answered seven comprehension questions.</p>`],
    ['findings', 'Research findings', `
      <figure class="figure results privacy-chart">
        ${percentageChart('Mean comprehension', [['English · 25 students', 53.1], ['Bangla · 22 students', 53.9]])}
      </figure>
      <p>The two groups scored similarly in this sample. In the interviews, <strong>four of five students</strong> asked for a visual explanation. That gave us a specific design question. How could we show where personal data goes and still let readers verify the details?</p>`],
    ['design', 'Design decisions', `
      <dl class="notes privacy-decisions">
        <div><dt>Trace the path of personal data</dt><dd>We mapped collection, use and sharing as steps. Opening a step reveals the relevant sentence in the notice.</dd></div>
        <div><dt>Make uncertainty visible</dt><dd>We paired highlighted terms with plain-language definitions. When the notice gives no time limit or leaves a question open, the prototype says so.</dd></div>
        <div><dt>Keep the source within reach</dt><dd>We linked each ranked summary point to its source and kept the full text available in English and Bangla.</dd></div>
      </dl>`],
    ['comparison', 'Before and after', `
      <p>Explore the prototype gallery and compare each design with the original notice. Select any screen to enlarge it.</p>
      ${gallery()}`],
    ['testing', 'Usability testing', `
      <p>Five students returned to try the prototype. We recorded which tasks they could complete without help and asked them to rate usability.</p>
      <div class="privacy-testing">
        <div>
          <strong>24 <small>of 30</small></strong>
          <span>Task attempts completed independently</span>
          <div class="privacy-attempts" aria-hidden="true">${Array.from({ length: 30 }, (_, i) => `<i${i < 24 ? ' class="completed"' : ''}></i>`).join('')}</div>
        </div>
        <div>
          <strong>80<small>/100</small></strong>
          <span>Average System Usability Scale score</span>
          <div class="track" aria-hidden="true"><span style="width:80%"></span></div>
        </div>
      </div>
      <p>Four students corrected an earlier misunderstanding on their own. Four also missed information outside the summary. With five returning students, we can describe how they used the prototype, but we can’t establish a gain in comprehension.</p>`],
    ['learnings', 'Key learnings', `
      <p>A summary can become a stopping point. Even with links to the source, readers may assume the first few items cover everything they need to know.</p>
      <p>We proposed adding <strong>“What else the notice says”</strong> below the summary to guide readers back to the full text. The next question is whether that prompt helps them find details they previously missed.</p>`],
  ],
};
