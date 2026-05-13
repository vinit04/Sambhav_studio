import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Services from '@/components/sections/Services';
import Portfolio from '@/components/sections/Portfolio';
import BeforeAfter from '@/components/sections/BeforeAfter';
import Process from '@/components/sections/Process';
import Testimonials from '@/components/sections/Testimonials';
import Stats from '@/components/sections/Stats';
import CTA from '@/components/sections/CTA';
import Contact from '@/components/sections/Contact';
import InstagramStrip from '@/components/sections/InstagramStrip';

export default function Home() {
  return (
    <div className="bg-background text-foreground min-h-screen font-sans selection:bg-primary selection:text-primary-foreground">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <BeforeAfter />
        <Process />
        <Testimonials />
        <Stats />
        <CTA />
        <Contact />
        <InstagramStrip />
      </main>
      <Footer />
    </div>
  );
}
