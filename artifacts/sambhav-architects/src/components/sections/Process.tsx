import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const steps = [
  { num: '01', title: 'Consultation', desc: 'Understanding your vision and lifestyle requirements.' },
  { num: '02', title: 'Concept Design', desc: 'Initial sketches and spatial planning concepts.' },
  { num: '03', title: 'Development', desc: 'Detailed architectural drawings and 3D rendering.' },
  { num: '04', title: 'Material Selection', desc: 'Curating bespoke finishes and textures.' },
  { num: '05', title: 'Execution', desc: 'Precise on-site implementation.' },
  { num: '06', title: 'Handover', desc: 'The final reveal of your timeless space.' }
];

export default function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  // Calculate the drawing line progress based on scroll
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="process" className="py-32 bg-background relative overflow-hidden" ref={containerRef}>
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-24">
          <span className="text-primary tracking-widest uppercase text-sm font-medium mb-4 block">
            How We Work
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-foreground">
            Our Design Process
          </h2>
        </div>

        <div className="relative">
          {/* Animated Line - Desktop */}
          <div className="hidden md:block absolute top-12 left-[8%] right-[8%] h-[2px] bg-secondary z-0">
            <motion.div 
              className="h-full bg-primary origin-left"
              style={{ scaleX: pathLength }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-8 relative z-10">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center text-center relative group">
                {/* Mobile animated line connector */}
                {index !== steps.length - 1 && (
                  <div className="md:hidden absolute top-24 bottom-0 left-1/2 w-[2px] bg-secondary -translate-x-1/2 -z-10 h-full" />
                )}
                
                <motion.div 
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="w-24 h-24 rounded-full bg-secondary border-2 border-primary flex items-center justify-center mb-8 relative"
                >
                  <span className="font-serif text-xl text-primary">{step.num}</span>
                  <div className="absolute inset-0 rounded-full border border-primary scale-110 opacity-0 group-hover:scale-125 group-hover:opacity-100 transition-all duration-500" />
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
                >
                  <h3 className="font-serif text-lg text-foreground mb-3">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.desc}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}