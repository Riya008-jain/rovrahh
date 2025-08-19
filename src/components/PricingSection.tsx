import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckIcon, StarIcon } from '@heroicons/react/24/solid';

const plans = [
  {
    name: 'Starter',
    price: 'Free',
    period: '',
    description: 'Perfect for casual gamers getting started',
    features: [
      'Access to basic games',
      'Standard graphics quality',
      'Community support',
      'Basic matchmaking',
      '5 hours per day'
    ],
    cta: 'Get Started',
    variant: 'outline' as const,
    popular: false
  },
  {
    name: 'Pro',
    price: '$19',
    period: '/month',
    description: 'Ideal for serious gamers and enthusiasts',
    features: [
      'Access to all games',
      'Ultra HD graphics',
      'Priority support',
      'Advanced matchmaking',
      'Unlimited gaming',
      'Cloud saves',
      'Early access to new games'
    ],
    cta: 'Start Pro Trial',
    variant: 'hero' as const,
    popular: true
  },
  {
    name: 'Elite',
    price: '$49',
    period: '/month',
    description: 'For professional gamers and streamers',
    features: [
      'Everything in Pro',
      '8K gaming support',
      'Dedicated servers',
      'Personal gaming coach',
      'Tournament access',
      'Stream integration',
      'Custom game modes',
      'Analytics dashboard'
    ],
    cta: 'Go Elite',
    variant: 'magical' as const,
    popular: false
  }
];

export default function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section id="pricing" className="py-32 bg-card/30 relative overflow-hidden">
      {/* Hexagonal Pattern Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23${encodeURIComponent('hsl(var(--primary))')}'%3E%3Cpath d='M30 30l15-8.66v17.32L30 30zM30 30L15 21.34v17.32L30 30z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px'
        }} />
      </div>

      {/* Animated Price Tags */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={`price-tag-${i}`}
            className="absolute text-lg font-gaming opacity-10"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              color: `hsl(var(--${['primary', 'secondary', 'accent'][Math.floor(Math.random() * 3)]}))`
            }}
            animate={{
              y: [0, -40, 0],
              opacity: [0.05, 0.15, 0.05],
              rotate: [0, 360],
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 4,
              ease: "easeInOut"
            }}
          >
            {['$', '€', '£', '¥', '₿', '💎', '🏆', '⭐'][Math.floor(Math.random() * 8)]}
          </motion.div>
        ))}
      </div>

      {/* Gradient Waves */}
      <div className="absolute inset-0 opacity-20">
        {Array.from({ length: 3 }).map((_, i) => (
          <motion.div
            key={`wave-bg-${i}`}
            className="absolute inset-0"
            style={{
              background: `linear-gradient(${45 + i * 60}deg, transparent 40%, hsl(var(--primary)/${0.1 + i * 0.05}) 50%, transparent 60%)`
            }}
            animate={{
              backgroundPosition: ['0% 0%', '100% 100%']
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>
      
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
            className="inline-flex items-center px-4 py-2 rounded-full bg-secondary/10 text-secondary text-sm font-gaming mb-6"
          >
            Choose Your Level
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-5xl font-gaming font-bold mb-6"
          >
            Pricing <span className="bg-gradient-secondary bg-clip-text text-transparent">Plans</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8"
          >
            Choose the perfect plan for your gaming journey. Upgrade or downgrade at any time.
          </motion.p>

          {/* Billing Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="inline-flex items-center p-1 bg-muted rounded-lg"
          >
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                !isAnnual 
                  ? 'bg-primary text-primary-foreground shadow-sm' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                isAnnual 
                  ? 'bg-primary text-primary-foreground shadow-sm' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Annual <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-full ml-2">-20%</span>
            </button>
          </motion.div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                ease: "easeOut"
              }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative"
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <div className="bg-gradient-secondary text-secondary-foreground px-4 py-1 rounded-full text-sm font-gaming font-semibold flex items-center gap-1">
                    <StarIcon className="w-4 h-4" />
                    Most Popular
                  </div>
                </div>
              )}

              <Card className={`h-full relative overflow-hidden ${
                plan.popular 
                  ? 'border-2 border-primary shadow-glow-primary bg-card/80' 
                  : 'border-border/50 bg-card/50'
              } hover:border-primary/30 transition-all duration-300 magical-border`}>
                <CardHeader className="pb-8">
                  <CardTitle className="text-xl font-gaming mb-2">{plan.name}</CardTitle>
                  <div className="flex items-baseline mb-4">
                    <span className="text-4xl font-gaming font-bold">
                      {plan.price === 'Free' ? plan.price : 
                       isAnnual && plan.price !== 'Free' 
                         ? `$${Math.round(parseInt(plan.price.slice(1)) * 0.8)}`
                         : plan.price
                      }
                    </span>
                    {plan.period && (
                      <span className="text-muted-foreground ml-1">
                        {isAnnual ? '/year' : plan.period}
                      </span>
                    )}
                  </div>
                  <p className="text-muted-foreground text-sm">{plan.description}</p>
                </CardHeader>

                <CardContent>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <motion.li
                        key={featureIndex}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: (index * 0.1) + (featureIndex * 0.05) + 0.8 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-3"
                      >
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                          plan.popular ? 'bg-primary' : 'bg-accent'
                        }`}>
                          <CheckIcon className="w-3 h-3 text-primary-foreground" />
                        </div>
                        <span className="text-sm">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <Button 
                    variant={plan.variant} 
                    className="w-full" 
                    size="lg"
                  >
                    {plan.cta}
                  </Button>
                </CardContent>

                {/* Decorative Elements */}
                {plan.popular && (
                  <>
                    <div className="absolute top-4 right-4 w-2 h-2 bg-primary rounded-full animate-pulse-glow" />
                    <div className="absolute bottom-4 left-4 w-1 h-1 bg-secondary rounded-full animate-float" />
                  </>
                )}
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground text-sm">
            All plans include a 14-day free trial. No credit card required. 
            <span className="text-primary"> Questions? Contact our support team.</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}