export enum ViewMode {
  NEWSROOM = 'NEWSROOM',
  LUNAR_SIM = 'LUNAR_SIM',
  THEORY_LAB = 'THEORY_LAB',
}

export interface NewsItem {
  id: string;
  headline: string;
  script: string;
  date: string;
  category: 'SpaceX' | 'NASA' | 'Cosmos';
}

export interface TheoryPost {
  id: string;
  author: string;
  title: string;
  content: string;
  peerReview?: string; // AI feedback
  votes: number;
}

export interface RetroKnobProps {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange?: (val: number) => void;
}
