
export type AppMode = 'love' | 'study';

export interface Tip {
  id: string;
  title: string;
  category: string;
  content: string;
  icon: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface DailyInsight {
  quote: string;
  author: string;
  mainTip: string;
}
