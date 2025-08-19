import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gamerCharacter from '@/assets/gamer-character.jpg';

interface ThreeIntroProps {
  onComplete: () => void;
}

export default function ThreeIntro({ onComplete }: ThreeIntroProps) {
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState<'loading' | 'logo' | 'complete'>('loading');

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      setTimeout(() => setStage('logo'), 500);
      setTimeout(() => setStage('complete'), 2500);
      setTimeout(() => onComplete(), 3000);
    }
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      <motion.div 
        className="fixed inset-0 z-50 bg-background flex items-center justify-center overflow-hidden"
        initial={{ opacity: 1 }}
        exit={{ 
          opacity: 0,
          scale: 0.8,
          filter: "blur(10px)"
        }}
        transition={{ 
          duration: 1.5,
          ease: "easeInOut"
        }}
      >
        {/* Crazy Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Matrix Rain Effect */}
          <div className="absolute inset-0 opacity-10">
            {Array.from({ length: 50 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 bg-gradient-to-b from-primary via-secondary to-transparent"
                style={{
                  left: `${Math.random() * 100}%`,
                  height: `${100 + Math.random() * 100}px`,
                }}
                animate={{
                  y: ['-100%', '100vh'],
                  opacity: [0, 1, 0]
                }}
                transition={{
                  duration: 2 + Math.random() * 3,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                  ease: "linear"
                }}
              />
            ))}
          </div>
          
          {/* Floating Particles */}
          {Array.from({ length: 30 }).map((_, i) => (
            <motion.div
              key={`particle-${i}`}
              className="absolute w-2 h-2 bg-primary/30 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                x: [0, Math.random() * 100 - 50],
                y: [0, Math.random() * 100 - 50],
                scale: [0.5, 1.5, 0.5],
                opacity: [0.3, 1, 0.3]
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: "easeInOut"
              }}
            />
          ))}
          
          {/* Energy Waves */}
          <div className="absolute inset-0">
            {Array.from({ length: 3 }).map((_, i) => (
              <motion.div
                key={`wave-${i}`}
                className="absolute inset-0 border-2 border-primary/20 rounded-full"
                style={{
                  transform: 'translate(-50%, -50%)',
                  left: '50%',
                  top: '50%',
                }}
                animate={{
                  scale: [0, 4],
                  opacity: [0.8, 0]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  delay: i * 1.3,
                  ease: "easeOut"
                }}
              />
            ))}
          </div>
        </div>
        <div className="text-center relative z-10">
          {/* Gamer Character */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotateY: 180 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="relative w-48 h-48 mx-auto mb-8"
          >
            <div className="absolute inset-0 bg-gradient-primary rounded-full opacity-30 blur-xl animate-pulse-glow" />
            <img 
              src={gamerCharacter} 
              alt="Futuristic Gamer Character"
              className="relative w-full h-full object-cover rounded-full border-4 border-primary shadow-glow-primary"
            />
            {/* Character Glow Effect */}
            <motion.div
              className="absolute inset-0 border-4 border-secondary rounded-full"
              animate={{ 
                rotate: 360,
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                rotate: { duration: 8, repeat: Infinity, ease: "linear" },
                scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
              }}
            />
          </motion.div>

          {/* Animated Loading Ring */}
          <motion.div
            className="relative w-32 h-32 mx-auto mb-8"
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            <div className="absolute inset-0 border-4 border-primary/20 rounded-full" />
            <motion.div
              className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full"
              animate={{ rotate: -360 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            />
            <div className="absolute inset-2 border-2 border-secondary/40 rounded-full" />
          </motion.div>

          {/* Logo Section */}
          {stage === 'logo' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="mb-8"
            >
              <h1 className="text-6xl font-gaming font-bold bg-gradient-primary bg-clip-text text-transparent">
                ROVRAH
              </h1>
            </motion.div>
          )}

          {/* Progress Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-center"
          >
            <div className="text-primary font-gaming text-lg mb-4">
              {stage === 'loading' ? 'INITIALIZING GAMING MATRIX' : 
               stage === 'logo' ? 'WELCOME TO ROVRAH' : 'ENTERING GAME WORLD'}
            </div>
            <div className="w-64 h-1 bg-muted rounded-full overflow-hidden mx-auto">
              <motion.div
                className="h-full bg-gradient-primary"
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <div className="text-muted-foreground text-sm mt-2 font-gaming">
              {Math.round(progress)}%
            </div>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}