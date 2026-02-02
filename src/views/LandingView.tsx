import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { Sparkles } from 'lucide-react';

interface LandingViewProps {
  onStart: () => void;
}

export const LandingView: React.FC<LandingViewProps> = ({ onStart }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mb-8 p-4 bg-white/30 backdrop-blur-sm rounded-full"
      >
        <Sparkles className="w-12 h-12 text-pastel-primary" />
      </motion.div>

      <h1 className="text-4xl md:text-6xl font-display font-bold text-pastel-text mb-4">
        Daily AI Motivation
      </h1>
      
      <p className="text-lg md:text-xl text-gray-600 mb-12 max-w-lg font-light">
        Discover wisdom tailored to your mood. Let AI guide your day with personalized inspiration.
      </p>

      <Button onClick={onStart} className="text-lg px-8 py-4">
        Get Today's Motivation
      </Button>
    </motion.div>
  );
};
