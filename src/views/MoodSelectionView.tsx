import React from 'react';
import { motion } from 'framer-motion';
import { MoodCategory } from '../types';
import { 
  Zap, 
  Briefcase, 
  Smile, 
  Coffee, 
  Trophy, 
  Heart 
} from 'lucide-react';

interface MoodSelectionViewProps {
  onSelectMood: (mood: MoodCategory) => void;
}

const moods: { id: MoodCategory; icon: React.ElementType; color: string }[] = [
  { id: 'Motivation', icon: Zap, color: 'bg-yellow-100 text-yellow-600' },
  { id: 'Productivity', icon: Briefcase, color: 'bg-blue-100 text-blue-600' },
  { id: 'Self-Confidence', icon: Trophy, color: 'bg-purple-100 text-purple-600' },
  { id: 'Stress Relief', icon: Coffee, color: 'bg-green-100 text-green-600' },
  { id: 'Success', icon: SparklesIcon, color: 'bg-orange-100 text-orange-600' },
  { id: 'Happiness', icon: Smile, color: 'bg-pink-100 text-pink-600' },
];

// Helper component for icon
function SparklesIcon(props: any) {
    return (
        <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            {...props}
        >
            <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
        </svg>
    )
}


export const MoodSelectionView: React.FC<MoodSelectionViewProps> = ({ onSelectMood }) => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4">
      <motion.h2 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-display font-semibold text-center text-pastel-text mb-10"
      >
        How are you feeling today?
      </motion.h2>

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6"
      >
        {moods.map((mood) => (
          <motion.button
            key={mood.id}
            variants={item}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelectMood(mood.id)}
            className="group relative flex flex-col items-center justify-center p-6 md:p-8 bg-white/60 backdrop-blur-md rounded-2xl border border-white/40 shadow-sm hover:shadow-xl transition-all duration-300"
          >
            <div className={`p-4 rounded-full mb-4 ${mood.color} transition-transform group-hover:scale-110`}>
              <mood.icon className="w-8 h-8" />
            </div>
            <span className="font-medium text-gray-700">{mood.id}</span>
          </motion.button>
        ))}
      </motion.div>
    </div>
  );
};
