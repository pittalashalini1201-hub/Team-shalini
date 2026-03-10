export type LearningStyle = 'visual' | 'auditory' | 'reading' | 'kinesthetic';

export interface MLTopic {
  id: string;
  title: string;
  description: string;
  category: 'Fundamentals' | 'Supervised' | 'Unsupervised' | 'Deep Learning' | 'Advanced';
}

export interface GeneratedContent {
  text: string;
  code?: string;
  audioUrl?: string;
  imageUrl?: string;
  quiz?: QuizQuestion[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}
