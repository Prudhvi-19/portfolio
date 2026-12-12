export const projectsData = [
  {
    title: 'Toxic comment detection',
    summary:
      'A text classifier that flags six types of toxic language in real time.',
    technologies: ['Python', 'PyTorch', 'DistilBERT'],
    description: [
      'Compared logistic regression, LSTM and DistilBERT across six categories. DistilBERT reached 98.23% AUC.',
      'Trained in two phases using complete and balanced datasets. PR-AUC reached 0.6137 on Civil Comments and 0.6476 on Jigsaw.',
      'Published the models and an interactive demo on Hugging Face.',
    ],
    link: 'https://huggingface.co/spaces/prudhvi19/ToxicCommentsClassifier',
  },
  {
    title: 'QR attendance tracker',
    summary:
      'An Android app for recording attendance and generating reports at Purdue Fort Wayne.',
    technologies: ['Java', 'SQLite', 'ZXing', 'Outlook API'],
    description: [
      'Worked with a professor to improve QR check-in and make attendance status easier to read for each student.',
      'Automated reports by student, course and date range.',
    ],
  },
  {
    title: 'Histology image classifier',
    summary:
      'Three neural networks vote on how to classify breast cancer histology images.',
    technologies: ['Python', 'OpenCV', 'fast.ai'],
    description: [
      'Normalized colors, split images into patches and augmented the training data.',
      'Trained three DenseNet-201 models and achieved 88% accuracy using majority voting.',
    ],
    link: 'https://github.com/Prudhvi-19/Breast-Cancer-Classification-using-CNN',
  },
];
