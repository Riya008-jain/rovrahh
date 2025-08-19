import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  CpuChipIcon, 
  BoltIcon, 
  ShieldCheckIcon,
  GlobeAltIcon,
  ChatBubbleLeftRightIcon,
  TrophyIcon
} from '@heroicons/react/24/outline';

const features = [
  {
    icon: CpuChipIcon,
    title: 'AI-Powered Gaming',
    description: 'Advanced artificial intelligence creates dynamic, personalized gaming experiences that adapt to your playstyle.',
    gradient: 'from-primary to-primary-glow'
  },
  {
    icon: BoltIcon,
    title: 'Lightning Performance',
    description: 'Ultra-low latency and high-performance architecture ensure smooth gameplay even in the most demanding scenarios.',
    gradient: 'from-secondary to-secondary-glow'
  },
  {
    icon: ShieldCheckIcon,
    title: 'Secure Platform',
    description: 'Enterprise-grade security protects your data and ensures fair play across all gaming environments.',
    gradient: 'from-accent to-accent-glow'
  },
  {
    icon: GlobeAltIcon,
    title: 'Global Network',
    description: 'Connect with players worldwide through our optimized global infrastructure and matchmaking systems.',
    gradient: 'from-primary to-accent'
  },
  {
    icon: ChatBubbleLeftRightIcon,
    title: 'Social Features',
    description: 'Built-in communication tools, communities, and social features enhance your gaming experience.',
    gradient: 'from-secondary to-primary'
  },
  {
    icon: TrophyIcon,
    title: 'Competitive Gaming',
    description: 'Professional esports features, tournaments, and ranking systems for competitive gamers.',
    gradient: 'from-accent to-secondary'
  }
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-32 bg-background relative overflow-hidden">
      {/* Animated Circuit Lines Background */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 1200 800">
          {Array.from({ length: 15 }).map((_, i) => (
            <motion.path
              key={`circuit-${i}`}
              d={`M${Math.random() * 1200},${Math.random() * 800} L${Math.random() * 1200},${Math.random() * 800} L${Math.random() * 1200},${Math.random() * 800}`}
              stroke="hsl(var(--primary))"
              strokeWidth="1"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.3 }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                repeatType: "loop",
                delay: Math.random() * 2,
                ease: "easeInOut"
              }}
            />
          ))}
        </svg>
      </div>

      {/* Floating Tech Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 25 }).map((_, i) => (
          <motion.div
            key={`tech-${i}`}
            className="absolute text-xs font-mono opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              color: `hsl(var(--${['primary', 'secondary', 'accent'][Math.floor(Math.random() * 3)]}))`
            }}
            animate={{
              y: [0, -50, 0],
              opacity: [0.1, 0.4, 0.1],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 6 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 4,
              ease: "easeInOut"
            }}
          >
            {['AI', 'ML', 'VR', 'AR', '3D', 'GPU', 'CPU', 'API', 'SDK', 'RTX'][Math.floor(Math.random() * 10)]}
          </motion.div>
        ))}
      </div>

      {/* Energy Pulses */}
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.div
          key={`pulse-${i}`}
          className="absolute w-96 h-96 border border-primary/20 rounded-full"
          style={{
            left: `${20 + Math.random() * 60}%`,
            top: `${20 + Math.random() * 60}%`,
            transform: 'translate(-50%, -50%)'
          }}
          animate={{
            scale: [0.5, 2.5, 0.5],
            opacity: [0.3, 0, 0.3]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            delay: i * 1.6,
            ease: "easeInOut"
          }}
        />
      ))}
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-gaming mb-6"
          >
            Platform Features
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-5xl font-gaming font-bold mb-6"
          >
            What We <span className="bg-gradient-accent bg-clip-text text-transparent">Offer</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
          >
            Discover the cutting-edge features that make Rovrah the ultimate gaming platform
          </motion.p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                ease: "easeOut"
              }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <Card className="h-full bg-card/50 border-border/50 hover:border-primary/30 transition-all duration-300 hover-glow magical-border group">
                <CardHeader className="pb-4">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${feature.gradient} p-3 mb-4 group-hover:shadow-glow-primary transition-all duration-300`}>
                    <feature.icon className="w-full h-full text-primary-foreground" />
                  </div>
                  <CardTitle className="text-xl font-gaming group-hover:text-primary transition-colors">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-4 px-8 py-4 bg-gradient-glow rounded-xl border border-primary/20 hover:border-primary/40 transition-all duration-300"
          >
            <div className="text-left">
              <div className="font-gaming font-semibold text-primary mb-1">
                Ready to Experience the Future?
              </div>
              <div className="text-sm text-muted-foreground">
                Join thousands of gamers already on Rovrah
              </div>
            </div>
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="text-primary"
            >
              →
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}