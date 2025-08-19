import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { PlayCircleIcon, SparklesIcon } from '@heroicons/react/24/outline';
import heroGaming from '@/assets/hero-gaming.jpg';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Hero Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroGaming} 
          alt="Futuristic gaming setup with neon lighting"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />
      </div>

      {/* Crazy Animated Background Elements */}
      <div className="absolute inset-0 opacity-15 z-10 overflow-hidden">
        {/* Floating Energy Orbs */}
        <div className="absolute top-20 left-20 w-32 h-32 bg-primary/20 rounded-full blur-xl animate-float" />
        <div className="absolute top-40 right-32 w-24 h-24 bg-secondary/20 rounded-full blur-xl animate-pulse-glow" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-32 left-1/3 w-40 h-40 bg-accent/20 rounded-full blur-xl animate-float" style={{ animationDelay: '2s' }} />
        
        {/* Digital Grid Lines */}
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={`grid-v-${i}`}
            className="absolute h-full w-px bg-gradient-to-b from-transparent via-primary/10 to-transparent"
            style={{ left: `${(i + 1) * 12.5}%` }}
            animate={{
              opacity: [0.1, 0.3, 0.1],
              scaleY: [0.5, 1, 0.5]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 0.2,
              ease: "easeInOut"
            }}
          />
        ))}
        
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={`grid-h-${i}`}
            className="absolute w-full h-px bg-gradient-to-r from-transparent via-secondary/10 to-transparent"
            style={{ top: `${(i + 1) * 16.67}%` }}
            animate={{
              opacity: [0.1, 0.3, 0.1],
              scaleX: [0.5, 1, 0.5]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: i * 0.3,
              ease: "easeInOut"
            }}
          />
        ))}
        
        {/* Floating Code Fragments */}
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div
            key={`code-${i}`}
            className="absolute text-xs font-mono text-primary/20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0, 1, 0],
              rotate: [0, 360]
            }}
            transition={{
              duration: 5 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut"
            }}
          >
            {['</>','{}','[]','();','AI','VR','3D'][Math.floor(Math.random() * 7)]}
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-6 text-center relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-5xl mx-auto"
        >
          {/* Hero Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-gaming mb-8 magical-border"
          >
            <SparklesIcon className="w-4 h-4" />
            Next-Gen Gaming Platform
            <SparklesIcon className="w-4 h-4" />
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-6xl md:text-8xl font-gaming font-black mb-6 text-glow"
          >
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              ROVRAH
            </span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-2xl md:text-4xl font-bold mb-8 text-foreground/90"
          >
            Where Gaming Meets <span className="text-secondary">Innovation</span>
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-lg md:text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Experience the future of gaming with our cutting-edge platform. 
            Advanced AI, immersive experiences, and unparalleled performance 
            await you in the ultimate gaming ecosystem.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button variant="hero" size="lg" className="px-8 py-6 text-lg">
              <PlayCircleIcon className="w-6 h-6 mr-2" />
              Start Gaming Now
            </Button>
            <Button variant="neon" size="lg" className="px-8 py-6 text-lg">
              Watch Demo
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 max-w-2xl mx-auto"
          >
            {[
              { number: '50K+', label: 'Active Gamers' },
              { number: '99.9%', label: 'Uptime' },
              { number: '1ms', label: 'Latency' }
            ].map((stat, index) => (
              <div key={index} className="text-center hover-glow p-4 rounded-lg">
                <div className="text-3xl font-gaming font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground text-sm uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-3 bg-primary rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>
  );
}