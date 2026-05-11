import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const services = [
  { title: "Architectural Design", desc: "Master planning and building design with precision." },
  { title: "Residential Architecture", desc: "Bespoke luxury homes tailored to your lifestyle." },
  { title: "Commercial Architecture", desc: "Modern, sustainable workspaces and retail." },
  { title: "Interior Design", desc: "Intimate, warm luxury with natural materials." },
  { title: "Space Planning", desc: "Optimizing flow and function elegantly." },
  { title: "Modern Elevation Design", desc: "Striking contemporary facades." },
  { title: "Renovation & Remodeling", desc: "Transforming existing structures." },
  { title: "3D Visualization", desc: "Photorealistic previews of unbuilt spaces." },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="services" className="py-32 bg-background relative" ref={ref}>
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-primary tracking-widest uppercase text-sm font-medium mb-4 block"
          >
            Our Expertise
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif text-foreground"
          >
            Comprehensive Design Services
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative bg-card p-8 border border-card-border hover:-translate-y-2 hover:shadow-2xl transition-all duration-400 ease-out flex flex-col items-start"
            >
              <div className="absolute top-0 left-0 w-full h-[2px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              
              <div className="w-12 h-12 mb-6 text-primary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="square">
                  <path d="M3 21h18M5 21V5l7-3 7 3v16M9 9h6M9 13h6M9 17h6" />
                </svg>
              </div>
              
              <h3 className="text-xl font-serif text-card-foreground mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}