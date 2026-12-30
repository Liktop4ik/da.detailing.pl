import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import StatementBand from '@/components/StatementBand';
import Services from '@/components/Services';
import BeforeAfter from '@/components/BeforeAfter';
import WhyUs from '@/components/WhyUs';
import Gallery from '@/components/Gallery';
import HowItWorks from '@/components/HowItWorks';
import Locations from '@/components/Locations';
import Faq from '@/components/Faq';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';
import { type ServiceId } from '@/data/services';

function App() {
  const [selectedService, setSelectedService] = useState<ServiceId | 'unsure'>(
    'kompleksowy-detailing-wnetrza'
  );

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Smooth anchor navigation integrated with Lenis
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const el = document.querySelector(hash);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el as HTMLElement, { offset: -88 });
    };
    document.addEventListener('click', handleAnchorClick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('click', handleAnchorClick);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-obsidian-950 text-ivory">
        <CustomCursor />
        <Navbar />
        <main>
          <Hero />
          <StatementBand />
          <Services onSelectService={(id) => setSelectedService(id)} />
          <BeforeAfter />
          <WhyUs />
          <Gallery />
          <HowItWorks />
          <Locations />
          <Faq />
          <Contact
            selectedService={selectedService}
            onChangeService={setSelectedService}
          />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
