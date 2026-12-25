import { personalInfo } from './personalInfo';

const repos = personalInfo.githubUrl;
const nlp = repos + '/Detecting-Offensive-Text-Using-NLP';
const models =
  'https://huggingface.co/prudhvi19/ToxicClassificationModels_DistilBertFineTuned';
export const metricsUrl =
  nlp +
  '/blob/f3a003c9b99f8ed4865d3b78a6000e082f218104/jigsaw-toxic-comment-classification-codes/metrics_summary.txt';

// Aggregate counts from two Jigsaw evaluations. The repository link above
// documents the logistic regression baseline. The transformer counts come
// from the team's saved DistilBERT test results at a threshold of 0.5.
export const jigsawResults = [
  {
    label: 'Threat',
    baseline: { tp: 80, fn: 131, tn: 63714, fp: 53 },
    transformer: { tp: 154, fn: 57, tn: 63570, fp: 197 },
  },
  {
    label: 'Toxic',
    baseline: { tp: 4764, fn: 1326, tn: 54903, fp: 2985 },
    transformer: { tp: 5781, fn: 309, tn: 50434, fp: 7454 },
  },
  {
    label: 'Severe toxicity',
    baseline: { tp: 140, fn: 227, tn: 63350, fp: 261 },
    transformer: { tp: 255, fn: 112, tn: 62889, fp: 722 },
  },
  {
    label: 'Obscene',
    baseline: { tp: 2529, fn: 1162, tn: 59303, fp: 984 },
    transformer: { tp: 3089, fn: 602, tn: 57688, fp: 2599 },
  },
  {
    label: 'Insult',
    baseline: { tp: 1890, fn: 1537, tn: 59875, fp: 676 },
    transformer: { tp: 2761, fn: 666, tn: 58601, fp: 1950 },
  },
  {
    label: 'Identity hate',
    baseline: { tp: 276, fn: 436, tn: 63118, fp: 148 },
    transformer: { tp: 511, fn: 201, tn: 62804, fp: 462 },
  },
];

export const projectsData = [
  {
    id: 'nlp',
    title: 'Toxicity detection',
    summary:
      'Our fine-tuned DistilBERT model caught 154 of 211 threats on Jigsaw. Logistic regression caught 80, with fewer false alarms.',
    technologies: ['Python', 'PyTorch', 'Transformers'],
    links: [
      { label: 'GitHub', url: nlp },
      { label: 'Hugging Face', url: models },
    ],
    disclosure: 'Compare the models',
    details:
      'We trained DistilBERT first on the full dataset and then on a balanced subset. Compare it with the logistic regression baseline across 63,978 test comments.',
  },
  {
    id: 'serving',
    title: 'Image inference API',
    summary:
      'I updated a waste classifier to serve a legacy fast.ai model on a CPU, keeping image processing off the web server’s event loop.',
    technologies: ['Starlette', 'fast.ai', 'Docker'],
    links: [
      { label: 'GitHub', url: repos + '/Waste-Classifier' },
      {
        label: 'Server code',
        url: repos + '/Waste-Classifier/blob/master/app/server.py',
      },
    ],
    disclosure: 'How it handles requests',
    details:
      'The learner changes state during prediction. I serialized access to it with a lock and ran inference on a worker thread. I also limited upload size and made the health check return HTTP 503 when the model is unavailable.',
    note: 'The original weights are unavailable. The tests use generated model exports to check the serving code.',
  },
  {
    id: 'vision',
    title: 'Histology classification',
    summary:
      'Our team combined three DenseNet-201 models to classify tissue images into four categories, reaching 88% accuracy on 100 test images.',
    technologies: ['OpenCV', 'fast.ai', 'DenseNet'],
    links: [
      {
        label: 'Project report',
        url:
          repos +
          '/Breast-Cancer-Classification-using-CNN/blob/main/Final_Year_Project_Report.pdf',
      },
    ],
    disclosure: 'How the models voted',
    details:
      'We trained on original images, color-normalized images and smaller patches. The individual models scored 81%, 84% and 86%. We used a majority vote, with the patch model breaking three-way ties.',
    note: 'This was an undergraduate research project at NIT Calicut.',
  },
];

export const otherProjects = [
  {
    title: 'QR attendance tracker',
    description:
      'I worked with a Purdue Fort Wayne professor on an Android app for classroom check-in. I built a student attendance view and automated reports by course, student and date range using Java and SQLite.',
  },
  {
    title: 'Poker trainer',
    description:
      'I built a browser app for practicing poker decisions. It estimates the cost of a choice and uses spaced repetition to bring back mistakes. Practice history stays in the browser, and a service worker supports offline sessions.',
    link: repos + '/Poker-Trainer',
  },
];
