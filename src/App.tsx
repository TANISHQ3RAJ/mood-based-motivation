import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LandingView } from './views/LandingView';
import { MoodSelectionView } from './views/MoodSelectionView';
import { QuoteDisplayView } from './views/QuoteDisplayView';
import { MoodCategory, Quote } from './types';
import { generateQuote } from './services/quoteService';
import { SoundManager } from './components/SoundManager';

type ViewState = 'landing' | 'mood' | 'quote';

function App() {
  const [view, setView] = useState<ViewState>('landing');
  const [selectedMood, setSelectedMood] = useState<MoodCategory | null>(null);
  const [currentQuote, setCurrentQuote] = useState<Quote | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleStart = () => {
    setView('mood');
  };

  const handleSelectMood = async (mood: MoodCategory) => {
    setSelectedMood(mood);
    setView('quote');
    await fetchQuote(mood);
  };

  const fetchQuote = async (mood: MoodCategory) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await generateQuote(mood);
      setCurrentQuote(response.quote);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateAgain = () => {
    if (selectedMood) {
      fetchQuote(selectedMood);
    }
  };

  const handleChangeMood = () => {
    setView('mood');
    setCurrentQuote(null);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-soft font-sans text-pastel-text overflow-hidden relative">
      {/* Abstract Background Shapes */}
      <div className="fixed top-[-10%] left-[-10%] w-[50vh] h-[50vh] bg-pastel-lavender rounded-full blur-[100px] opacity-60 pointer-events-none animate-blob" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[60vh] h-[60vh] bg-pastel-blue rounded-full blur-[100px] opacity-60 pointer-events-none animate-blob animation-delay-2000" />
      <div className="fixed top-[20%] right-[20%] w-[40vh] h-[40vh] bg-pastel-pink rounded-full blur-[100px] opacity-40 pointer-events-none animate-blob animation-delay-4000" />

      <main className="relative z-10 min-h-screen flex flex-col">
        {/* Header/Nav could go here */}
        <header className="p-6 flex justify-center">
          {view !== 'landing' && (
            <button
              onClick={() => setView('landing')}
              className="text-sm font-medium tracking-widest uppercase text-gray-400 hover:text-pastel-primary transition-colors"
            >
              Daily AI Motivation
            </button>
          )}
        </header>

        <SoundManager mood={selectedMood} />

        <div className="flex-1 flex items-center justify-center p-4">
          <AnimatePresence mode="wait">
            {view === 'landing' && (
              <motion.div
                key="landing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="w-full"
              >
                <LandingView onStart={handleStart} />
              </motion.div>
            )}

            {view === 'mood' && (
              <motion.div
                key="mood"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="w-full"
              >
                <MoodSelectionView onSelectMood={handleSelectMood} />
              </motion.div>
            )}

            {view === 'quote' && selectedMood && (
              <motion.div
                key="quote"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.5 }}
                className="w-full"
              >
                <QuoteDisplayView
                  category={selectedMood}
                  quote={currentQuote}
                  isLoading={isLoading}
                  error={error}
                  onGenerateAgain={handleGenerateAgain}
                  onChangeMood={handleChangeMood}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <footer className="p-4 text-center text-xs text-gray-400">
          <p>© 2025 Daily AI Motivation. Built with React & OpenAI.</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
