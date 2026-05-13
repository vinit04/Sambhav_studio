import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import ctaBg from '@/assets/cta-bg.png';

export default function CTA() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    setMousePos({ x, y });
  };

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <motion.div
          className="absolute inset-0 scale-110"
          animate={{ 
            x: mousePos.x * -30, 
            y: mousePos.y * -30 
          }}
          transition={{ type: "spring", stiffness: 40, damping: 20 }}
        >
          <img 
            src={ctaBg} 
            alt="Architectural Details" 
            className="w-full h-full object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto bg-background/10 backdrop-blur-md border border-white/10 p-8 sm:p-12 md:p-20"
        >
          <span className="text-primary tracking-widest uppercase text-sm font-medium mb-6 block">
            Start Your Project
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-8 leading-tight">
            Let's build something extraordinary together.
          </h2>
          <p className="text-white/70 font-serif italic text-lg mb-12">
            Reach out to schedule a consultation at our Nashik atelier.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a href="#contact" className="px-8 py-4 bg-primary text-primary-foreground font-medium tracking-wide uppercase text-sm hover:bg-primary/90 transition-colors">
              Contact Us
            </a>
            <a href="https://wa.me/917588735290" target="_blank" rel="noreferrer" className="px-8 py-4 border border-white/30 text-white font-medium tracking-wide uppercase text-sm hover:bg-white/10 transition-colors">
              WhatsApp Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}