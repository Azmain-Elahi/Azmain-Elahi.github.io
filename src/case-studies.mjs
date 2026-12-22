import { lab, pcos, peptide, bkash, profile } from './data/content.mjs';
import { privacyStudy } from './bkash.mjs';
import { arrow, contact, icon, projectMeta, sourceLink, tags } from './components.mjs';
import { explorer, resultsChart, topology } from './figures.mjs';

const [internal, external] = pcos.results;
const difference = (internal.accuracy - external.accuracy).toFixed(2);

export const cases = [
  {
    project: lab,
    next: pcos,
    intro: `I led a team of four building a laboratory equipment management system for the CSE department at ${profile.university}.`,
    visual: explorer,
    sections: [
      ['problem', 'The problem', `
        <p>A list of equipment tells a lab assistant what the department owns. Preparing for a class calls for a different answer. How many components are available today, how many are on loan, and how many need repair?</p>
        <p>We brought inventory, requisitions and returns together in one application so staff could account for equipment across those situations.</p>`],
      ['contribution', 'What I led', `
        <p>${lab.contribution}</p>
        <p>The workflows I coordinated included students requesting components, lab assistants managing equipment, and staff in Central Store, Office Admin and System Admin roles.</p>
        <p>One distinction mattered across these workflows. A component can be back in the lab and still be unavailable for a class. Our scope covered both the return itself and any maintenance it required.</p>`],
      ['system', 'System scope', `
        <dl class="notes">
          <div><dt>Stock and loans</dt><dd>Inventory records track stock. Requisitions capture what a class needs, while loan records track equipment that has been issued.</dd></div>
          <div><dt>Procurement</dt><dd>Purchasing and receipt records cover equipment the department needs to acquire.</dd></div>
          <div><dt>Returns and maintenance</dt><dd>Returned items can need repair. Damage records keep that work visible alongside the equipment record.</dd></div>
          <div><dt>Financial settlement</dt><dd>The system also covers assessing charges for damage and tracking their settlement.</dd></div>
        </dl>`],
      ['evidence', 'How we built it', `
        <p>We built the interface in React and TypeScript. A Node.js server exposes an Express.js API, with Prisma handling access to PostgreSQL.</p>
        <p>The software was a team project. My responsibility was coordinating the work and keeping requirements and documentation aligned across the team.</p>
        ${sourceLink(lab)}`],
    ],
  },
  {
    project: pcos,
    next: peptide,
    intro: 'I lead a study of polycystic ovary syndrome (PCOS) classification in ultrasound images. We look at both classification accuracy and the parts of an image that influence a prediction.',
    visual: resultsChart,
    sections: [
      ['overview', 'The research question', `
        <p>${pcos.summary}</p>
        <p>I wanted to see what the internal score could tell us about performance on a different dataset. That’s why I report the external evaluation alongside our best internal result.</p>`],
      ['methods', 'My work on the study', `
        <dl class="notes">
          <div><dt>Dataset preparation</dt><dd>I combined two source datasets into a common collection for analysis and model development.</dd></div>
          <div><dt>Image processing</dt><dd>I worked on follicle segmentation to distinguish follicle regions from the surrounding image.</dd></div>
          <div><dt>Classification</dt><dd>I developed and evaluated classification approaches using VGG16, SVM and XGBoost. The best reported internal accuracy came from VGG16 with SVM.</dd></div>
          <div><dt>Visual inspection</dt><dd>I used Grad-CAM to inspect regions that influenced individual predictions. This gives us a way to examine model behavior alongside the accuracy scores.</dd></div>
        </dl>`],
      ['evaluation', 'Reading the results', `
        <p>The best internal accuracy was <strong>${internal.accuracy}%</strong>. On the external dataset, the reported accuracy was <strong>${external.accuracy}%</strong>. The difference is ${difference} percentage points.</p>
        <p>Those figures describe two evaluations. Attributing the difference to a change in data would require comparable model configurations and evaluation procedures.</p>
        ${sourceLink(pcos)}`],
      ['limits', 'What the scores leave open', `
        <p>Accuracy alone leaves out which kinds of errors the model makes. Class balance, the way images are split and whether the evaluation counts images or patients all matter when interpreting the scores.</p>
        <p>Grad-CAM highlights where a model responds. It can’t tell us whether that response is medically meaningful. These research results alone cannot establish clinical performance.</p>`],
    ],
  },
  {
    project: peptide,
    next: bkash,
    intro: `${peptide.summary} ${peptide.contribution}`,
    visual: topology,
    sections: [
      ['question', 'The question', `
        <p>How much can we learn about a peptide from the order of its amino acids, and what changes when we also consider connections between positions in that chain?</p>
        <p>Our thesis looks at those two descriptions together. The schematic illustrates the idea of connectivity using a simplified chain.</p>`],
      ['approach', 'My contribution', `
        <p>I work with the team on computational experiments and the evaluation of predicted structures. My part of the review focuses on how a predicted structure compares with the connections we’re studying.</p>
        <p>Our work brings together language modeling and structure prediction. The tools in the project include ${peptide.stack.join(', ')}.</p>`],
      ['terms', 'Key terms', `
        <details><summary>Peptide and cysteine</summary><p>A peptide is a short chain of amino acids. Cysteine is the amino acid marked C in the figure.</p></details>
        <details><summary>Topology</summary><p>Here, topology describes which positions in the chain are connected to one another.</p></details>
        <details><summary>Predicted structure</summary><p>A predicted structure is a computational estimate of how a molecule might be arranged in three dimensions.</p></details>`],
      ['stage', 'Where the research stands', `
        <p>We’re still evaluating the predicted structures. The work is computational, and predictions alone cannot establish a peptide’s physical structure or biological activity.</p>`],
    ],
  },
  privacyStudy,
];

function caseOverview({ project, intro, visual }) {
  return `<header class="case-title">
      <div class="field">${project.field}</div>
      <h1>${project.title && project !== lab ? project.title : project.name}</h1>
      ${projectMeta(project)}
    </header>
    <div class="split case-intro">
      <div>
        <p>${intro}</p>
        ${tags(project.stack)}
        ${project.repository ? sourceLink(project) : ''}
      </div>
      ${visual()}
    </div>`;
}

export function caseStudy(study) {
  const { next, sections, overview = caseOverview } = study;
  return `<article class="container case">
    <a class="breadcrumb" href="/work/">${icon('back')} All work</a>
    ${overview(study)}
    <div class="case-body">
      <nav aria-label="On this page" class="contents">
        <h2>On this page</h2>
        ${sections.map(([id, title]) => `<a href="#${id}">${title}</a>`).join('')}
      </nav>
      <div class="prose">
        ${sections.map(([id, title, content]) => `<section id="${id}" tabindex="-1">
          <h2>${title}</h2>${content}
        </section>`).join('')}
      </div>
    </div>
    <a class="next" href="${next.url}"><span>Next project</span><strong>${next.name}</strong>${arrow}</a>
  </article>${contact()}`;
}
