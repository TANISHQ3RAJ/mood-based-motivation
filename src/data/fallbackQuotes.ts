import { Quote, MoodCategory } from '../types';

export const fallbackQuotes: Record<MoodCategory, Quote[]> = {
  'Motivation': [
    {
      text: "The only way to do great work is to love what you do.",
      author: "Steve Jobs",
      category: "Motivation",
      reflection: "Passion is the fuel that drives excellence. When you love your work, challenges become opportunities."
    },
    {
      text: "Believe you can and you're halfway there.",
      author: "Theodore Roosevelt",
      category: "Motivation",
      reflection: "Self-belief is the foundation of all achievement. Trust in your capabilities."
    }
  ],
  'Productivity': [
    {
      text: "Amateurs sit and wait for inspiration, the rest of us just get up and go to work.",
      author: "Stephen King",
      category: "Productivity",
      reflection: "Consistency beats intensity. Showing up every day is the secret to getting things done."
    },
    {
      text: "Focus on being productive instead of busy.",
      author: "Tim Ferriss",
      category: "Productivity",
      reflection: "Activity does not always equal achievement. Direct your energy toward what truly matters."
    }
  ],
  'Self-Confidence': [
    {
      text: "No one can make you feel inferior without your consent.",
      author: "Eleanor Roosevelt",
      category: "Self-Confidence",
      reflection: "Your value is defined by you, not by the opinions of others."
    },
    {
      text: "Confidence comes not from always being right but from not fearing to be wrong.",
      author: "Peter T. McIntyre",
      category: "Self-Confidence",
      reflection: "Embrace mistakes as learning opportunities. True confidence is resilience."
    }
  ],
  'Stress Relief': [
    {
      text: "Within you, there is a stillness and a sanctuary to which you can retreat at any time and be yourself.",
      author: "Hermann Hesse",
      category: "Stress Relief",
      reflection: "Peace is an internal state available to you regardless of external chaos."
    },
    {
      text: "Breath is the power behind all things. I breathe in and know that good things will happen.",
      author: "Tao Porchon-Lynch",
      category: "Stress Relief",
      reflection: "A simple deep breath can reset your nervous system and bring clarity."
    }
  ],
  'Success': [
    {
      text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
      author: "Winston Churchill",
      category: "Success",
      reflection: "Perseverance is the true measure of success. Keep moving forward."
    },
    {
      text: "Success usually comes to those who are too busy to be looking for it.",
      author: "Henry David Thoreau",
      category: "Success",
      reflection: "Immerse yourself in your craft, and recognition will follow naturally."
    }
  ],
  'Happiness': [
    {
      text: "Happiness depends upon ourselves.",
      author: "Aristotle",
      category: "Happiness",
      reflection: "Joy is a choice and a perspective, not merely a result of circumstances."
    },
    {
      text: "The most wasted of all days is one without laughter.",
      author: "E.E. Cummings",
      category: "Happiness",
      reflection: "Lightness of heart is essential for a fulfilling life. Find reasons to smile."
    }
  ]
};
