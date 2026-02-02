import React from 'react';
import { motion } from 'framer-motion';
import { Quote, MoodCategory } from '../types';
import { Button } from '../components/ui/Button';
import { ShareButton } from '../components/ShareButton';
import { Quote as QuoteIcon, RefreshCw, ArrowLeft } from 'lucide-react';

interface QuoteDisplayViewProps {
  quote: Quote | null;
  isLoading: boolean;
  error: string | null;
  onGenerateAgain: () => void;
  onChangeMood: () => void;
  category: MoodCategory;
}

export const QuoteDisplayView: React.FC<QuoteDisplayViewProps> = ({
  quote,
  isLoading,
  error,
  onGenerateAgain,
  onChangeMood,
  category
}) => {
  const cardRef = React.useRef<HTMLDivElement>(null);

  return (
    <div className="w-full max-w-2xl mx-auto px-4">
      <motion.div
        ref={cardRef}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white/40 backdrop-blur-xl rounded-3xl p-8 md:p-12 shadow-2xl border border-white/50 relative overflow-hidden"
      >
        {/* Decorative background element */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-pastel-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-pastel-pink/20 rounded-full blur-3xl" />

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-12 space-y-4">
            <div className="w-12 h-12 border-4 border-pastel-primary border-t-transparent rounded-full animate-spin" />
            <p className="text-gray-500 animate-pulse">Consulting the AI muse...</p>
          </div>
        ) : error ? (
          <div className="text-center py-8">
            <p className="text-red-500 mb-4">{error}</p>
            <Button onClick={onGenerateAgain}>Try Again</Button>
          </div>
        ) : quote ? (
          <div className="relative z-10">
            <div className="flex justify-between items-center mb-6">
              <span className="px-3 py-1 bg-white/50 rounded-full text-sm font-medium text-gray-600 border border-white/30">
                {category}
              </span>
              <QuoteIcon className="w-8 h-8 text-pastel-primary opacity-50" />
            </div>

            <h3 className="text-2xl md:text-3xl font-display font-medium text-gray-800 leading-relaxed mb-6">
              "{quote.text}"
            </h3>

            <div className="flex items-center mb-8">
              <div className="h-px flex-1 bg-gray-300/50" />
              <p className="pl-4 font-serif italic text-gray-600 text-lg">
                — {quote.author}
              </p>
            </div>

            <div className="bg-white/30 rounded-xl p-6 mb-8 border border-white/20">
              <h4 className="text-sm font-bold text-pastel-primary uppercase tracking-wider mb-2">Reflection</h4>
              <p className="text-gray-700 leading-relaxed">
                {quote.reflection}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={onGenerateAgain} variant="primary" className="w-full sm:w-auto">
                <RefreshCw className="w-4 h-4 mr-2" />
                Generate Another
              </Button>
              <ShareButton targetRef={cardRef} quoteText={quote.text} />
              <Button onClick={onChangeMood} variant="secondary" className="w-full sm:w-auto">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Change Mood
              </Button>
            </div>
          </div>
        ) : null}
      </motion.div>
    </div>
  );
};
