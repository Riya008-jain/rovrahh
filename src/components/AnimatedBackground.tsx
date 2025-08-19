import { motion } from 'framer-motion';

interface AnimatedBackgroundProps {
  variant?: 'particles' | 'waves' | 'grid' | 'matrix';
  className?: string;
}

export default function AnimatedBackground({ variant = 'particles', className = '' }: AnimatedBackgroundProps) {
  switch (variant) {
    case 'particles':
      return (
        <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
          {Array.from({ length: 50 }).map((_, i) => (
            <motion.div
              key={`particle-${i}`}
              className="absolute w-1 h-1 bg-primary/30 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                x: [0, Math.random() * 200 - 100],
                y: [0, Math.random() * 200 - 100],
                scale: [0.5, 1.5, 0.5],
                opacity: [0.3, 1, 0.3]
              }}
              transition={{
                duration: 5 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 3,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
      );

    case 'waves':
      return (
        <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
          {Array.from({ length: 4 }).map((_, i) => (
            <motion.div
              key={`wave-${i}`}
              className="absolute inset-0 opacity-10"
              style={{
                background: `radial-gradient(circle at ${50 + i * 20}% ${30 + i * 15}%, hsl(var(--primary)) 0%, transparent 70%)`
              }}
              animate={{
                scale: [0.8, 1.4, 0.8],
                opacity: [0.1, 0.3, 0.1]
              }}
              transition={{
                duration: 8 + i * 2,
                repeat: Infinity,
                delay: i * 2,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
      );

    case 'grid':
      return (
        <div className={`absolute inset-0 overflow-hidden pointer-events-none opacity-10 ${className}`}>
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: `
                linear-gradient(hsl(var(--primary)) 1px, transparent 1px),
                linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px'
            }}
          />
          {Array.from({ length: 10 }).map((_, i) => (
            <motion.div
              key={`grid-pulse-${i}`}
              className="absolute w-2 h-2 bg-primary/50 rounded-full"
              style={{
                left: `${(i % 5) * 20 + 10}%`,
                top: `${Math.floor(i / 5) * 30 + 20}%`,
              }}
              animate={{
                scale: [1, 2, 1],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.3,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
      );

    case 'matrix':
      return (
        <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
          {Array.from({ length: 30 }).map((_, i) => (
            <motion.div
              key={`matrix-${i}`}
              className="absolute w-0.5 bg-gradient-to-b from-primary via-secondary to-transparent opacity-20"
              style={{
                left: `${(i * 3.33) % 100}%`,
                height: `${100 + Math.random() * 100}px`,
              }}
              animate={{
                y: ['-100%', '100vh'],
                opacity: [0, 0.6, 0]
              }}
              transition={{
                duration: 3 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 3,
                ease: "linear"
              }}
            />
          ))}
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={`matrix-char-${i}`}
              className="absolute text-xs font-mono text-primary/30"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0, 1, 0],
                y: [0, 50]
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 3,
                ease: "easeInOut"
              }}
            >
              {Math.random().toString(36).charAt(0)}
            </motion.div>
          ))}
        </div>
      );

    default:
      return null;
  }
}