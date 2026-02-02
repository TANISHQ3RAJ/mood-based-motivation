export type MoodCategory = 
  | 'Motivation' 
  | 'Productivity' 
  | 'Self-Confidence' 
  | 'Stress Relief' 
  | 'Success' 
  | 'Happiness';

export interface Quote {
  text: string;
  author: string;
  category: MoodCategory;
  reflection: string; // A short AI-generated reflection or context
}

export interface QuoteResponse {
  quote: Quote;
  source: 'api' | 'local';
}
