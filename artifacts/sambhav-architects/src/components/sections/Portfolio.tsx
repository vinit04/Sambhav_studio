import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';

import pSkyline from '@/assets/portfolio-skyline.png';
import pPrism from '@/assets/portfolio-prism.png';
import pGrove from '@/assets/portfolio-grove.png';
import pAurum from '@/assets/portfolio-aurum.png';
import pZenith from '@/assets/portfolio-zenith.png';
import pHeritage from '@/assets/portfolio-heritage.png';

const projects = [
  { id: 1, title: 'Skyline Residence', location: 'Nashik, MH', category: 'Residential', image: pSkyline, year: '2024' },
  { id: 2, title: 'Prism Commercial Tower', location: 'Nashik, MH', category: 'Commercial', image: pPrism, year: '2023' },
  { id: 3, title: 'The Grove Villa', location: 'Trimbak Rd, Nashik', category: 'Residential', image: pGrove, year: '2024' },
  { id: 4, title: 'Aurum Interior', location: 'Gangapur Rd, Nashik', category: 'Interior', image: pAurum, year: '2023' },
  { id: 5, title: 'Zenith Elevation', location: 'Nashik, MH', category: 'Modern', image: pZenith, year: '2022' },
  { id: 6, title: 'Heritage Loft Renovation', location: 'Old Nashik', category: 'Interior', image: pHeritage, year: '2024' },
];

const categories = ['All', 'Residential', 'Commercial', 'Interior', 'Modern'];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.215, 0.61, 0.355, 1] }}
      className="group relative cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-testid={`card-project-${project.id}`}
    >
      <div className="relative overflow-hidden rounded-lg aspect-[4/3] bg-[hsl(var(--card))]">
        <motion.img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
          animate={{ scale: hovered ? 1.07 : 1 }}
          transition={{ duration: 0.7, ease: [0.215, 0.61, 0.355, 1] }}
        />
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.4 }}
        />
        <motion.div
          className="absolute inset-x-0 bottom-0 p-6"
          animate={{ y: hovered ? 0 : 12, opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          <span className="inline-block text-[10px] uppercase tracking-[0.2em] text-[hsl(var(--primary))] font-semibold mb-2 bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full">
            {project.category}
          </span>
          <h3 className="text-white text-xl font-serif font-semibold leading-snug">{project.title}</h3>
          <p className="text-white/60 text-xs mt-1 tracking-wide">{project.location} · {project.year}</p>
        </motion.div>
        <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
          <motion.svg
            width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"
            animate={{ rotate: hovered ? 45 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <path d="M7 17L17 7M7 7h10v10"/>
          </motion.svg>
        </div>
      </div>

      <div className="mt-4 flex items-start justify-between">
        <div>
          <span className="text-[10px] uppercase tracking-[0.18em] text-[hsl(var(--muted-foreground))] font-medium">
            {String(index + 1).padStart(2, '0')}
          </span>
          <h4 className="text-[hsl(var(--foreground))] font-serif text-base mt-0.5 leading-snug">{project.title}</h4>
          <p className="text-[hsl(var(--muted-foreground))] text-xs mt-0.5">{project.location}</p>
        </div>
        <span className="text-[hsl(var(--muted-foreground))] text-xs mt-1">{project.year}</span>
      </div>
    </motion.article>
  );
}

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-8%' });

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-16 md:py-32 bg-[hsl(var(--background))] relative" ref={ref}>
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">

        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="text-[hsl(var(--primary))] tracking-[0.25em] uppercase text-xs font-semibold mb-3 block"
            >
              Selected Works
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl font-serif font-bold text-[hsl(var(--foreground))] leading-tight"
            >
              Featured
              <span className="block italic font-normal text-[hsl(var(--primary))]">Projects</span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex overflow-x-auto gap-1 p-1 bg-[hsl(var(--card))] rounded-full border border-[hsl(var(--border))] scrollbar-none"
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            {categories.map(cat => (
              <motion.button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                data-testid={`filter-${cat.toLowerCase()}`}
                className={`relative px-5 py-2 text-xs tracking-wider uppercase font-medium rounded-full transition-colors duration-200 ${
                  activeCategory === cat
                    ? 'text-white'
                    : 'text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]'
                }`}
              >
                {activeCategory === cat && (
                  <motion.span
                    layoutId="pill"
                    className="absolute inset-0 rounded-full bg-[hsl(var(--primary))]"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </motion.button>
            ))}
          </motion.div>
        </div>

        <AnimatePresence mode="popLayout">
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-3 text-sm uppercase tracking-[0.2em] text-[hsl(var(--primary))] font-semibold border-b border-[hsl(var(--primary))] pb-0.5 hover:gap-5 transition-all duration-300"
            data-testid="link-view-all"
          >
            Commission a project
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
