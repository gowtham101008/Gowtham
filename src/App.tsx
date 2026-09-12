import CustomCursor from '@/components/CustomCursor';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import InteractiveStatement from '@/components/InteractiveStatement';
import WhatWeDo from '@/components/WhatWeDo';
import Gallery from '@/components/Gallery';
import Events from '@/components/Events';
import CloudTrek from '@/components/CloudTrek';
import Resources from '@/components/Resources';
import Community from '@/components/Community';
import Socials from '@/components/Socials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-ink">
      {/* Film grain overlay */}
      <div className="grain-overlay" />

      {/* Custom cursor — desktop only */}
      <CustomCursor />

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />
        <InteractiveStatement />
        <WhatWeDo />
        <Gallery />
        <Events />
        <CloudTrek />
        <Resources />
        <Community />
        <Socials />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
