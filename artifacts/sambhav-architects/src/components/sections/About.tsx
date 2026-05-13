import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import workspaceBg from '@/assets/about-workspace.png';

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-20%" });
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
      id="about" 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="py-16 md:py-32 bg-secondary relative overflow-hidden"
    >
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">
          
          <div className="relative aspect-[4/5] md:aspect-square overflow-hidden rounded-sm w-full max-w-md mx-auto lg:mx-0">
            <motion.div 
              className="absolute inset-0 scale-[1.1]"
              animate={{ 
                x: mousePos.x * -20, 
                y: mousePos.y * -20 
              }}
              transition={{ type: "spring", stiffness: 50, damping: 20 }}
            >
              <img 
                src={workspaceBg} 
                alt="Sambhav Architects Atelier" 
                className="w-full h-full object-cover"
              />
            </motion.div>
            <motion.div 
              className="absolute inset-0 bg-secondary"
              initial={{ height: "100%" }}
              animate={isInView ? { height: "0%" } : { height: "100%" }}
              transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1] }}
            />
          </div>
          
          <div>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="text-primary tracking-widest uppercase text-sm font-medium mb-4 block">The Studio</span>
              <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-8 leading-tight">
                Spaces designed by someone who genuinely cares about your life in it.
              </h2>
              
              <div className="space-y-6 text-muted-foreground">
                <p>
                  Sambhav Architects is a boutique luxury architecture and interior design firm based in Nashik, Maharashtra. Founded in 2019, we specialize in bespoke residential homes, modern commercial spaces, and sustainable interiors.
                </p>
                <p>
                  Our brand radiates precision, calm authority, and timeless craft. We believe in an unhurried, confident approach to design—where every detail is intentional, and every space is a reflection of the people who inhabit it.
                </p>
              </div>
              
              <div className="mt-12 pt-8 border-t border-border flex items-center gap-8">
                <div>
                  <h4 className="text-3xl font-serif text-primary mb-1">4.9</h4>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">Google Rating</p>
                </div>
                <div className="w-[1px] h-10 bg-border"></div>
                <div>
                  <h4 className="text-3xl font-serif text-primary mb-1">2019</h4>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">Established</p>
                </div>
              </div>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}