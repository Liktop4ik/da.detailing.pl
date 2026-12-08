import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Locations from '@/components/Locations';
import WhyUs from '@/components/WhyUs';
import Services from '@/components/Services';
import Gallery from '@/components/Gallery';
import Membership from '@/components/Membership';
import Testimonials from '@/components/Testimonials';
import HowItWorks from '@/components/HowItWorks';
import CtaBanner from '@/components/CtaBanner';
import Faq from '@/components/Faq';
import Footer from '@/components/Footer';
import { useReveal } from '@/hooks/useReveal';

function App() {
  useReveal();

  return (
    <div className="relative min-h-screen bg-ink-950">
      <Navbar />
      <main>
        <Hero />
        <Locations />
        <WhyUs />
        <Services />
        <Gallery />
        <Membership />
        <Testimonials />
        <HowItWorks />
        <CtaBanner />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}

export default App;
