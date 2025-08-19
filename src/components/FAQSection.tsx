import { motion } from 'framer-motion';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqData = [
  {
    question: "What makes Rovrah different from other gaming platforms?",
    answer: "Rovrah combines cutting-edge AI technology with ultra-low latency gaming infrastructure. Our platform offers personalized gaming experiences, advanced matchmaking algorithms, and a seamless social ecosystem that adapts to your playstyle."
  },
  {
    question: "Can I play on any device?",
    answer: "Yes! Rovrah is designed to work across all devices - PC, Mac, mobile phones, tablets, and gaming consoles. Our cloud gaming technology ensures consistent performance regardless of your hardware."
  },
  {
    question: "Is there a free trial available?",
    answer: "Absolutely! We offer a 14-day free trial for all our paid plans. You can experience the full Rovrah platform without any commitments. No credit card required to start your trial."
  },
  {
    question: "How does the AI-powered gaming work?",
    answer: "Our AI analyzes your gaming patterns, preferences, and skill level to create personalized experiences. It adjusts game difficulty, suggests new games you'll love, and optimizes matchmaking to ensure fair and exciting gameplay."
  },
  {
    question: "What kind of games are available?",
    answer: "Rovrah features over 150 games across all genres - from competitive FPS and strategy games to casual puzzles and indie titles. We add new games monthly and offer exclusive early access to upcoming releases."
  },
  {
    question: "How secure is my data on Rovrah?",
    answer: "Security is our top priority. We use enterprise-grade encryption, secure cloud infrastructure, and comply with international data protection standards. Your gaming data, progress, and personal information are fully protected."
  },
  {
    question: "Can I cancel my subscription anytime?",
    answer: "Yes, you can cancel your subscription at any time with no cancellation fees. Your access will continue until the end of your current billing period, and you can always rejoin later."
  },
  {
    question: "Do you offer support for streamers and content creators?",
    answer: "Our Elite plan includes advanced streaming integration, custom overlays, analytics dashboard, and priority support for content creators. We also have a partner program for established streamers."
  }
];

export default function FAQSection() {
  return (
    <section id="faq" className="py-32 bg-background">
      <div className="container mx-auto px-6">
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
            className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-gaming mb-6"
          >
            Got Questions?
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-5xl font-gaming font-bold mb-6"
          >
            Frequently Asked{' '}
            <span className="bg-gradient-primary bg-clip-text text-transparent">Questions</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
          >
            Everything you need to know about Rovrah and how it works.
          </motion.p>
        </motion.div>

        {/* FAQ Content */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqData.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.6 }}
                viewport={{ once: true }}
              >
                <AccordionItem 
                  value={`item-${index}`}
                  className="bg-card/50 border border-border/50 rounded-lg px-6 hover:border-primary/30 transition-all duration-300 magical-border"
                >
                  <AccordionTrigger className="text-left font-gaming hover:text-primary hover:no-underline py-6">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center gap-4 px-8 py-6 bg-gradient-glow rounded-xl border border-primary/20 hover:border-primary/40 transition-all duration-300"
          >
            <div className="text-left">
              <div className="font-gaming font-semibold text-primary mb-1">
                Still have questions?
              </div>
              <div className="text-sm text-muted-foreground">
                Our support team is here to help 24/7
              </div>
            </div>
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-8 h-8 bg-primary rounded-full flex items-center justify-center"
            >
              <span className="text-primary-foreground text-sm">?</span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}