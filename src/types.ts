export interface Artwork {
  id: string;
  title: string;
  artist: string;
  year: string;
  description: string;
  imageUrl: string;
  educationalContent: string;
  category: 'obras' | 'tradicoes' | 'elementos' | 'origens';
  emoji: string;
  color: string;
  externalUrl?: string;
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  artworkId: string;
  rewardPoints: number;
  type: string;
  status: 'locked' | 'available' | 'completed';
}

export interface UserProfile {
  uid: string;
  displayName: string;
  points: number;
  level: number;
  completedMissions: string[];
  certificates: string[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  answer: number;
}

export interface Quiz {
  id: string;
  title: string;
  artworkId: string;
  questions: QuizQuestion[];
}

export interface LessonStep {
  title: string;
  text: string;
  emoji: string;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  steps: LessonStep[];
}

