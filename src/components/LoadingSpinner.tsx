import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, BookOpen, Wand2 } from 'lucide-react';

interface LoadingSpinnerProps {
  message?: string;
  subtext?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  message = 'Weaving Story Magic...',
  subtext = 'Our AI storyteller is crafting personalized illustrations & adventures just for your child!',
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center my-12">
      
      {/* Animated Floating Book Icon */}
      <div className="relative mb-6">
        <motion.div
          animate={{
            y: [-8, 8, -8],
            rotate: [-2, 2, -2],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-primary via-accent to-secondary flex items-center justify-center text-white shadow-playful"
        >
          <BookOpen className="w-12 h-12 stroke-[2.5]" />
        </motion.div>

        {/* Orbiting Wand / Sparkle */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-primary"
        >
          <Wand2 className="w-5 h-5" />
        </motion.div>

        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute -bottom-2 -left-2 text-accent"
        >
          <Sparkles className="w-7 h-7 fill-accent" />
        </motion.div>
      </div>

      {/* Message */}
      <h3 className="font-heading font-bold text-2xl text-warm-text mb-2">
        {message}
      </h3>
      
      {subtext && (
        <p className="text-warm-muted text-sm sm:text-base max-w-md leading-relaxed">
          {subtext}
        </p>
      )}

      {/* Progress Pulsing Dots */}
      <div className="flex items-center gap-2 mt-6">
        {[0, 1, 2].map((idx) => (
          <motion.div
            key={idx}
            animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
            transition={{
              duration: 1,
              repeat: Infinity,
              delay: idx * 0.2,
            }}
            className="w-3 h-3 rounded-full bg-primary"
          />
        ))}
      </div>

    </div>
  );
};
