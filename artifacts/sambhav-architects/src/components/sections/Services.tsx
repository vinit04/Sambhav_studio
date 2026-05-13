import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const services = [
  {
    title: 'Architectural Design',
    desc: 'Master planning and building design with structural precision and spatial clarity.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M3 21h18M5 21V7l7-4 7 4v14"/><path d="M9 21v-6h6v6"/>
      </svg>
    ),
  },
  {
    title: 'Residential Architecture',
    desc: 'Bespoke luxury homes tailored precisely to your lifestyle and aspirations.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
  },
  {
    title: 'Commercial Architecture',
    desc: 'Modern, sustainable workspaces and retail environments that perform and inspire.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <rect x="2" y="7" width="20" height="14" rx="1"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><line x1="12" y1="12" x2="12" y2="16"/><line x1="10" y1="14" x2="14" y2="14"/>
      </svg>
    ),
  },
  {
    title: 'Interior Design',
    desc: 'Intimate, warm luxury interiors with natural materials and curated finishes.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
      </svg>
    ),
  },
  {
    title: 'Space Planning',
    desc: 'Optimizing flow, function, and proportion — elegantly and effortlessly.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>
      </svg>
    ),
  },
  {
    title: 'Modern Elevation',
    desc: 'Striking contemporary facades that make a statement from the street.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <polygon points="12 2 22 20 2 20"/><line x1="12" y1="10" x2="12" y2="15"/>
      </svg>
    ),
  },
  {
    title: 'Renovation & Remodeling',
    desc: 'Transforming existing structures into timeless, functional masterpieces.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
      </svg>
    ),
  },
  {
    title: '3D Visualization',
    desc: 'Photorealistic previews of unbuilt spaces — see it before it\'s built.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
      </svg>
    ),
  },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-5%' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: (index % 4) * 0.08, ease: [0.215, 0.61, 0.355, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative rounded-2xl p-7 border cursor-pointer transition-all duration-350"
      style={{
        backgroundColor: hovered ? 'hsl(165 40% 28%)' : 'hsl(var(--card))',
        borderColor: hovered ? 'hsl(165 40% 28%)' : 'hsl(var(--border))',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        boxShadow: hovered ? '0 20px 40px hsl(165 40% 28% / 0.25)' : '0 1px 3px hsl(0 0% 0% / 0.05)',
        transition: 'all 0.35s cubic-bezier(0.215, 0.61, 0.355, 1)',
      }}
      data-testid={`card-service-${index}`}
    >
      <div
        className="w-11 h-11 mb-5 rounded-xl flex items-center justify-center transition-colors duration-350"
        style={{
          backgroundColor: hovered ? 'rgba(255,255,255,0.15)' : 'hsl(165 40% 28% / 0.1)',
          color: hovered ? 'white' : 'hsl(165 40% 28%)',
        }}
      >
        <div className="w-5 h-5">{service.icon}</div>
      </div>

      <h3
        className="font-serif font-semibold text-lg mb-2.5 transition-colors duration-350"
        style={{ color: hovered ? 'white' : 'hsl(var(--foreground))' }}
      >
        {service.title}
      </h3>
      <p
        className="text-sm leading-relaxed transition-colors duration-350"
        style={{ color: hovered ? 'rgba(255,255,255,0.7)' : 'hsl(var(--muted-foreground))' }}
      >
        {service.desc}
      </p>

      <div
        className="mt-5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest transition-colors duration-350"
        style={{ color: hovered ? 'rgba(255,255,255,0.8)' : 'hsl(165 40% 28%)' }}
      >
        <span>Learn more</span>
        <motion.svg
          width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
          animate={{ x: hovered ? 4 : 0 }}
          transition={{ duration: 0.25 }}
        >
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </motion.svg>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <section id="services" className="py-16 md:py-32 bg-background relative" ref={ref}>
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="text-[hsl(165_40%_28%)] tracking-[0.25em] uppercase text-xs font-semibold mb-3 block"
            >
              Our Expertise
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl font-serif font-bold text-[hsl(var(--foreground))] leading-tight"
            >
              What We
              <span className="block italic font-normal text-[hsl(165_40%_28%)]">Design</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-[hsl(var(--muted-foreground))] max-w-sm text-sm leading-relaxed"
          >
            From the first sketch to the final detail — every service designed to exceed expectation.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
