import { useState, useEffect } from 'react';
import { Suspense } from 'react';
import ThreeIntro from '@/components/ThreeIntro';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import FeaturesSection from '@/components/FeaturesSection';
import PricingSection from '@/components/PricingSection';
import FAQSection from '@/components/FAQSection';
import Footer from '@/components/Footer';
import ChatbotWidget from '@/components/ChatbotWidget';

export default function Landing() {
  const [showIntro, setShowIntro] = useState(true);
  const [contentLoaded, setContentLoaded] = useState(false);

  useEffect(() => {
    // Preload content while intro is playing
    const timer = setTimeout(() => {
      setContentLoaded(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleIntroComplete = () => {
    setShowIntro(false);
  };

  if (showIntro) {
    return (
      <Suspense fallback={<div className="fixed inset-0 bg-background flex items-center justify-center">
        <div className="text-primary font-gaming">Loading...</div>
      </div>}>
        <ThreeIntro onComplete={handleIntroComplete} />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main>
        <section id="home">
          <HeroSection />
        </section>
        
        <AboutSection />
        <FeaturesSection />
        <PricingSection />
        <FAQSection />
      </main>
      
      <Footer />
      <ChatbotWidget />
    </div>
  );
}