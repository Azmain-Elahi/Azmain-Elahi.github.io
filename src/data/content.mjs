// This public data supplies the website, the case studies and the printable CV.
export const profile = {
  name: 'Azmain Elahi',
  focus: 'Software development & applied machine learning',
  email: 'azmainelahi@gmail.com',
  location: 'Dhaka, Bangladesh',
  university: 'United International University',
  degree: 'B.Sc. in Computer Science and Engineering',
  graduation: 'January 2027',
  cgpa: '3.31/4.00',
  github: 'https://github.com/Azmain-Elahi',
  cv: '/cv/',
  portrait: '/assets/azmain-elahi.webp',
  recognition: 'Finalist — Hackathon Competition, BUP CSE Fest 2026',
};

export const filters = {
  all: 'All',
  software: 'Software',
  ml: 'Machine Learning',
  research: 'Research',
  bioinformatics: 'Bioinformatics',
};

// `question` and `story` introduce a project on the website. The CV doesn’t use them.
export const lab = {
  id: 'lablink',
  name: 'LabLink',
  title: 'CSE Laboratory Equipment Management System',
  categories: ['software'],
  field: 'Software engineering',
  role: 'Project Leader',
  stage: 'October 2026',
  team: 4,
  roles: 6,
  stack: ['React', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma'],
  url: '/work/lablink/',
  repository: 'https://github.com/Sibgatul-Hassen/LabLink',
  question: 'How much of a department’s equipment can a class actually use today?',
  story: 'An equipment list shows what a department owns. LabLink also tracks what’s on loan and what needs repair. I coordinated team responsibilities and requirements, and oversaw documentation for workflows across six user roles.',
  summary: 'We built LabLink for UIU’s CSE department to track lab equipment, manage requests and keep a record of loans.',
  contribution: 'I coordinated team responsibilities and project requirements, and oversaw documentation for workflows across six user roles.',
  scope: [
    { id: 'inventory', name: 'Inventory', text: 'Lab staff can check which components are in stock and how many are available for a class.' },
    { id: 'loans', name: 'Requests & loans', text: 'Equipment requests and loan records connect the components people need with the stock they borrow.' },
    { id: 'returns', name: 'Returns & maintenance', text: 'Staff record returned equipment and flag damaged components that need maintenance.' },
  ],
};

export const pcos = {
  id: 'explainable-pcos',
  name: 'Explainable PCOS Detection',
  title: 'Explainable PCOS Detection from Ultrasound Images',
  categories: ['ml', 'research'],
  field: 'Computer vision',
  role: 'Research Lead',
  stage: 'Ongoing',
  stack: ['Python', 'Image processing', 'Segmentation', 'VGG16', 'SVM', 'XGBoost', 'Grad-CAM'],
  url: '/work/explainable-pcos/',
  repository: profile.github + '/pcos-detection-explainable-ai',
  question: 'What happens to a model’s accuracy on a different dataset?',
  story: 'I combined two ultrasound datasets, worked on follicle segmentation and evaluated approaches using VGG16, SVM and XGBoost. I report the external score beside our best internal result, and use Grad-CAM to see which regions influenced a prediction.',
  summary: 'How accurately can a model classify ovarian ultrasound images, and which regions influence its predictions?',
  contribution: 'I combined two datasets, worked on follicle segmentation and evaluated approaches using VGG16, SVM and XGBoost. I used Grad-CAM to inspect where the model focused.',
  research: 'I study how classification accuracy varies across datasets and which image regions influence predictions.',
  results: [
    { label: 'Best internal result', accuracy: 98.26 },
    { label: 'External dataset', accuracy: 85.75 },
  ],
};

export const peptide = {
  id: 'peptide-design',
  name: 'Topology-Conditioned Peptide Design',
  categories: ['ml', 'research', 'bioinformatics'],
  field: 'Computational biology',
  role: 'Research Team Member',
  stage: 'Ongoing',
  stack: ['DPLM-150M', 'LoRA', 'ESMFold', 'AlphaFold2'],
  url: '/research/peptide-design/',
  question: 'How do the connections within a peptide relate to its predicted structure?',
  summary: 'Our undergraduate thesis explores how the connections within a peptide relate to its predicted structure.',
  contribution: 'I collaborate on computational experiments and evaluate predicted peptide structures with the research team.',
};

export const audit = {
  id: 'amp-discord',
  name: 'AMP-Discord',
  title: 'Antimicrobial Peptide Database Audit',
  categories: ['research', 'bioinformatics'],
  field: 'Computational biology',
  role: 'Research Team Member',
  stage: 'Ongoing',
  stack: ['Python', 'Biological data analysis'],
  question: 'Do databases that describe the same peptide agree on what it does?',
  summary: 'Different databases can describe the activity of the same antimicrobial peptide in different ways.',
  contribution: 'I use Python to compare activity annotations across antimicrobial peptide databases and review the consistency of the experimental evidence.',
  detail: 'The audit asks whether database entries that describe the same peptide agree on its activity and whether the supporting evidence is consistent.',
};

export const gym = {
  id: 'gym-recommendation',
  name: 'Gym Recommendation System',
  categories: ['ml'],
  field: 'Machine learning',
  stage: 'Machine learning project',
  stack: ['Python', 'Machine learning'],
  repository: profile.github + '/gym-recommendation-system',
  summary: 'I built a Python project that recommends workouts and diet categories, predicts BMI and classifies fitness levels.',
};

export const bkash = {
  id: 'privacy-comprehension', // Preserve the original work index anchor.
  name: 'Rethinking the bKash Privacy Notice',
  categories: ['research'],
  field: 'Human–Computer Interaction',
  role: 'Co-author and research team member',
  stage: 'Academic team project',
  teamName: 'Binary Brains',
  stack: ['Figma', 'UI/UX', 'HCI'],
  url: '/work/bkash-hci/',
  prototype: 'https://www.figma.com/proto/XvpfAy3NVWZBji3w1MuOcM/HCI?node-id=8-66',
  pdf: '/assets/bkash-hci/Azmain_Elahi_HCI_Portfolio.pdf',
  question: 'Does reading in Bangla make a privacy notice easier to understand?',
  story: 'We gave 47 students the same excerpt in one of two languages. Both groups averaged just over half the answers correct. Translation alone left gaps, so we designed a bilingual prototype that explains legal terms and shows where personal data goes.',
  summary: 'We tested how 47 students understood the bKash privacy notice in English and Bangla. Their answers helped us design a bilingual prototype that explains legal terms and shows where personal data goes.',
};

export const projects = [lab, pcos, bkash, peptide, audit, gym];
// The printable CV and its reviewed PDF share a separate, curated selection.
export const cvProjects = [lab, pcos, peptide, audit, gym];
export const studies = [peptide, audit]; // PCOS already appears under Selected work.

export const explorations = [
  {
    id: 'videogamevault',
    name: 'VideoGameVault',
    categories: ['software'],
    stage: 'Design in progress',
    stack: ['React (planned)', 'Spring Boot (planned)', 'MySQL (planned)'],
    summary: 'A design concept for discovering games and organizing a personal collection.',
    detail: 'I’m planning the product structure and considering React, Spring Boot and MySQL for the application.',
  },
  {
    id: 'model-retraining',
    name: 'Energy-Efficient Model Retraining',
    categories: ['ml', 'research'],
    stage: 'Experiment design',
    stack: ['Model retraining', 'Evaluation design'],
    summary: 'I’m designing experiments to compare the accuracy gained from retraining with the computational cost.',
    detail: 'The research question is when an improvement in accuracy justifies retraining. Measuring energy use requires more than timing a training run.',
  },
];

export const skills = [
  { name: 'Programming', tools: ['Python', 'C', 'C++', 'JavaScript', 'TypeScript', 'SQL'], example: gym },
  { name: 'Web and databases', tools: ['React', 'Node.js', 'Express.js', 'HTML', 'CSS', 'MySQL', 'PostgreSQL', 'Prisma'], example: lab },
  { name: 'Computer vision', tools: ['Image processing', 'Segmentation', 'Grad-CAM', 'VGG16', 'Model evaluation'], example: pcos },
  { name: 'AI and data', tools: ['PyTorch', 'TensorFlow', 'scikit-learn', 'Hugging Face', 'LoRA', 'NumPy', 'Pandas', 'Matplotlib'], example: peptide },
  { name: 'Tools', tools: ['Git', 'GitHub', 'LaTeX'] },
];
