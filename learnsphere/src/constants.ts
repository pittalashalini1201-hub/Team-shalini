import { MLTopic } from './types';

export const ML_TOPICS: MLTopic[] = [
  {
    id: 'linear-regression',
    title: 'Linear Regression',
    description: 'The foundation of predictive modeling, finding relationships between variables.',
    category: 'Supervised',
  },
  {
    id: 'neural-networks',
    title: 'Neural Networks',
    description: 'Bio-inspired systems that learn complex patterns from data.',
    category: 'Deep Learning',
  },
  {
    id: 'decision-trees',
    title: 'Decision Trees',
    description: 'Flowchart-like structures for classification and regression.',
    category: 'Supervised',
  },
  {
    id: 'k-means',
    title: 'K-Means Clustering',
    description: 'Grouping similar data points together without labels.',
    category: 'Unsupervised',
  },
  {
    id: 'gradient-descent',
    title: 'Gradient Descent',
    description: 'The optimization algorithm behind training most ML models.',
    category: 'Fundamentals',
  },
  {
    id: 'transformers',
    title: 'Transformers',
    description: 'The architecture powering modern LLMs like Gemini.',
    category: 'Deep Learning',
  },
  {
    id: 'random-forest',
    title: 'Random Forest',
    description: 'An ensemble of decision trees for robust classification and regression.',
    category: 'Supervised',
  },
  {
    id: 'pca',
    title: 'Principal Component Analysis',
    description: 'Reducing dimensionality while preserving the most important information.',
    category: 'Unsupervised',
  },
  {
    id: 'reinforcement-learning',
    title: 'Reinforcement Learning',
    description: 'Learning through trial and error to maximize rewards in an environment.',
    category: 'Advanced',
  },
  {
    id: 'svm',
    title: 'Support Vector Machines',
    description: 'Finding the optimal hyperplane to separate data points into classes.',
    category: 'Supervised',
  },
];
