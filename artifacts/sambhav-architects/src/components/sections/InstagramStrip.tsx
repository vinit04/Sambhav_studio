import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import imgAurum from '@/assets/portfolio-aurum.png';
import imgGrove from '@/assets/portfolio-grove.png';
import imgHeritage from '@/assets/portfolio-heritage.png';
import imgPrism from '@/assets/portfolio-prism.png';
import imgSkyline from '@/assets/portfolio-skyline.png';
import imgZenith from '@/assets/portfolio-zenith.png';

const IG_URL = 'https://www.instagram.com/studio.sambhav/';

const posts = [
  { src: imgSkyline, caption: 'Skyline Residence · Nashik', tag: '#ModernLiving' },
  { src: imgAurum, caption: 'Aurum Villa · Nashik', tag: '#LuxuryInteriors' },
  { src: imgGrove, caption: 'Grove Farmhouse · Nashik', tag: '#SustainableDesign' },
  { src: imgPrism, caption: 'Prism Tower · Nashik', tag: '#CommercialArchitecture' },
  { src: imgHeritage, caption: 'Heritage Bungalow · Nashik', tag: '#HeritageRevival' },
  { src: imgZenith, caption: 'Zenith Penthouse · Nashik', tag: '#ZenithLiving' },
];

function PostCell({ post, index }: { post: typeof posts[0]; index: number }) {
  return (
    <motion.a
      href={IG_URL}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-5%' }}
      transition={{ duration: 0.55, delay: index * 0.07, ease: [0.215, 0.61, 0.355, 1] }}
      className="relative aspect-square overflow-hidden group block"
      style={{ borderRadius: '2px' }}
      aria-label={post.caption}
    >
      {/* Photo */}
      <img
        src={post.src}
        alt={post.caption}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />

      {/* Hover overlay */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ backgroundColor: 'rgba(46,107,94,0.82)' }}
      >
        {/* Instagram icon */}
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
          <circle cx="12" cy="12" r="4"/>
          <circle cx="17.5" cy="6.5" r="1.2" fill="white" stroke="none"/>
        </svg>
        <div className="text-center px-3">
          <p className="text-white font-serif text-xs font-semibold leading-snug">{post.caption}</p>
          <p className="text-white/70 text-[10px] mt-1 tracking-wide">{post.tag}</p>
        </div>
      </div>
    </motion.a>
  );
}

export default function InstagramStrip() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-8%' });

  return (
    <section
      ref={ref}
      className="py-20 overflow-hidden"
      style={{ backgroundColor: 'hsl(38 35% 97%)' }}
    >
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8"
        >
          <div>
            <span
              className="text-[10px] uppercase tracking-[0.32em] font-semibold block mb-2"
              style={{ color: 'hsl(165 40% 28%)' }}
            >
              On Instagram
            </span>
            <h2
              className="font-serif font-bold text-3xl md:text-4xl leading-tight"
              style={{ color: 'hsl(25 10% 10%)' }}
            >
              Follow Our Work
            </h2>
          </div>

          <a
            href={IG_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border text-sm font-semibold transition-all duration-200 hover:scale-[1.03] shrink-0"
            style={{
              borderColor: 'hsl(165 40% 28%)',
              color: 'hsl(165 40% 28%)',
              backgroundColor: 'transparent',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.backgroundColor = 'hsl(165 40% 28%)';
              (e.currentTarget as HTMLElement).style.color = 'white';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent';
              (e.currentTarget as HTMLElement).style.color = 'hsl(165 40% 28%)';
            }}
          >
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
              <circle cx="12" cy="12" r="4"/>
              <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/>
            </svg>
            @studio.sambhav
          </a>
        </motion.div>

        {/* Photo grid — 3 cols mobile, 6 cols desktop */}
        <div className="grid grid-cols-3 md:grid-cols-6 gap-1.5 md:gap-2">
          {posts.map((post, i) => (
            <PostCell key={i} post={post} index={i} />
          ))}
        </div>

        {/* Bottom CTA bar */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t"
          style={{ borderColor: 'hsl(35 18% 88%)' }}
        >
          <p className="text-sm text-center sm:text-left" style={{ color: 'hsl(25 10% 42%)' }}>
            See our latest projects, behind-the-scenes, and design process on Instagram.
          </p>
          <a
            href={IG_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-semibold text-white uppercase tracking-[0.14em] transition-all duration-200 hover:scale-[1.03] shrink-0"
            style={{
              backgroundColor: 'hsl(165 40% 28%)',
              boxShadow: '0 4px 18px hsl(165 40% 28% / 0.25)',
            }}
          >
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
              <circle cx="12" cy="12" r="4"/>
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
            </svg>
            Follow on Instagram
          </a>
        </motion.div>
      </div>
    </section>
  );
}
