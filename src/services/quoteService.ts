import OpenAI from 'openai';
import { Quote, QuoteResponse, MoodCategory } from '../types';
import { fallbackQuotes } from '../data/fallbackQuotes';

const apiKey = import.meta.env.VITE_OPENAI_API_KEY;

// Initialize OpenAI only if key is present
const openai = apiKey && apiKey !== "YOUR_API_KEY" 
  ? new OpenAI({ apiKey, dangerouslyAllowBrowser: true }) 
  : null;

const getRandomFallback = (category: MoodCategory): Quote => {
  const quotes = fallbackQuotes[category];
  const randomIndex = Math.floor(Math.random() * quotes.length);
  return quotes[randomIndex];
};

export const generateQuote = async (category: MoodCategory): Promise<QuoteResponse> => {
  // 1. Check if OpenAI is configured
  if (!openai) {
    console.warn("OpenAI API key missing or invalid. Using fallback data.");
    // Simulate network delay for better UX
    await new Promise(resolve => setTimeout(resolve, 800));
    return { quote: getRandomFallback(category), source: 'local' };
  }

  try {
    // 2. Attempt to fetch from OpenAI
    const completion = await openai.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "You are a wise and calming assistant. Generate a JSON object with a 'text' (the quote), 'author', and a short 'reflection' (1-2 sentences explaining the deeper meaning) for the given category."
        },
        {
          role: "user",
          content: `Give me a quote about ${category}.`
        }
      ],
      model: "gpt-3.5-turbo", // Using a cost-effective model
      response_format: { type: "json_object" },
    });

    const content = completion.choices[0].message.content;
    if (!content) throw new Error("No content received");

    const parsedData = JSON.parse(content);
    
    return {
      quote: {
        text: parsedData.text,
        author: parsedData.author || "Unknown",
        category: category,
        reflection: parsedData.reflection
      },
      source: 'api'
    };

  } catch (error) {
    console.error("OpenAI API Error:", error);
    // 3. Fallback on error
    return { quote: getRandomFallback(category), source: 'local' };
  }
};
