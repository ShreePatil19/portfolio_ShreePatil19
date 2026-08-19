export const EDUCATION = [
  {
    id: 'uts-mai',
    degree: 'Master of Artificial Intelligence',
    school: 'University of Technology Sydney',
    location: 'Sydney, Australia',
    period: '2026 to 2027',
    status: 'In progress',
    details: [
      'Coursework: Neural Networks and Fuzzy Logic, Reasoning Under Uncertainty, Advanced Machine Learning, Deep Learning Systems, Natural Language Processing, Distributed Computing for AI.',
      'Research: federated expert-fusion for cross-bank fraud detection (first-author conference manuscript).',
    ],
  },
  {
    id: 'mumbai-be',
    degree: 'B.E. Electronics and Computer Engineering',
    school: 'Fr. C. Rodrigues College of Engineering, University of Mumbai',
    location: 'Navi Mumbai, India',
    period: '2020 to 2024',
    status: 'CGPA 8.49 / 10',
    details: [
      'Honours project in blockchain systems: Ethereum smart contracts and IPFS (Organ Donation Management System).',
      'Modules: Statistics and Probability, Linear Algebra, Data Structures and Algorithms, Multithreading and Concurrent Programming, Algorithmic Complexity Analysis.',
    ],
  },
];

export const CERTIFICATIONS = [
  {
    id: 'gcp-foundations',
    title: 'Google Cloud Computing Foundations',
    issuer: 'Google',
    year: '2024',
    detail: 'Four-course specialisation: Cloud Computing Fundamentals; Infrastructure in Google Cloud; Networking and Security; Data, ML and AI in Google Cloud.',
  },
  {
    id: 'project-cell',
    title: 'Project Cell, ML Member',
    issuer: 'Fr. C. Rodrigues College of Engineering',
    year: '2023',
    detail: 'Built ML analysis workflows (Linear and Logistic Regression, K-Means, Random Forests) and optimised preprocessing pipelines for a 15 percent reduction in model-training time.',
  },
];

export const RESEARCH = [
  {
    id: 'federated-expert-fusion',
    title: 'A Federated Expert-Fusion Framework for Cross-Bank Fraud Detection',
    venue: 'Six-page conference manuscript, first author. University of Technology Sydney, 2026.',
    summary: 'Mixture-of-Experts gating over per-bank gradient-boosted experts and federated global models, benchmarked across six FL algorithms, five datasets and three non-IID levels with differential privacy and Byzantine filtering. Multi-seed, Wilcoxon-tested, fully reproducible per experiment cell.',
    href: 'https://github.com/ShreePatil19/Federated-Expert-Fusion-Framework-for-Cross-Bank-Fraud-Detection',
  },
];
