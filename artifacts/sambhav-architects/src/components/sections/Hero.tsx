import React from 'react';
import { motion } from 'framer-motion';
import heroBg from '@/assets/hero-bg.png';

const words = ['Designing', 'Spaces', 'That', 'Define', 'Modern', 'Living'];

export default function Hero() {
  return (
    <div
      className="relative w-full overflow-hidden"
      style={{ height: '100svh', minHeight: '580px' }}
    >
      {/* Full-bleed background image — always visible */}
      <img
        src={heroBg}
        alt="Sambhav Architects — Premium Modern Architecture"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: 'center 35%' }}
      />

      {/* Mobile overlay (dark) — hidden on md+ */}
      <div className="absolute inset-0 md:hidden bg-gradient-to-b from-black/60 via-black/50 to-black/70" />

      {/* Desktop: cream panel covers left half */}
      <div
        className="absolute inset-y-0 left-0 hidden md:block"
        style={{ width: '50%', backgroundColor: 'hsl(38 35% 97%)' }}
      />

      {/* Content grid */}
      <div className="absolute inset-0 grid grid-cols-1 md:grid-cols-2">

        {/* LEFT — text panel */}
        <div className="relative z-10 flex flex-col justify-center px-6 sm:px-10 md:px-14 lg:px-20 pt-20 pb-10 md:pt-24 md:pb-16">

          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-3 mb-6 md:mb-8"
          >
            <span
              className="h-[1.5px] w-8 rounded-full"
              style={{ backgroundColor: 'hsl(165 40% 55%)' }}
            />
            <span className="text-[10px] uppercase tracking-[0.32em] font-semibold text-white md:text-[hsl(165_40%_28%)]">
              Architecture &amp; Interior Design · Nashik
            </span>
          </motion.div>

          {/* Headline */}
          <h1
            className="font-serif font-bold leading-[1.05] mb-5 md:mb-7 flex flex-wrap text-white md:text-[hsl(25_10%_8%)]"
            style={{ fontSize: 'clamp(2.2rem, 6vw, 4.8rem)', gap: '0 0.28em' }}
          >
            {words.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 36, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{
                  duration: 0.75,
                  delay: 0.35 + i * 0.1,
                  ease: [0.215, 0.61, 0.355, 1],
                }}
                className="inline-block"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 1.1, ease: 'easeOut' }}
            className="font-serif italic leading-relaxed mb-8 md:mb-10 max-w-md text-white/80 md:text-[hsl(25_10%_36%)]"
            style={{ fontSize: '1rem' }}
          >
            Luxury architecture and interiors crafted with vision, precision, and timeless elegance.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.4, ease: 'easeOut' }}
            className="flex flex-wrap gap-3"
          >
            <a
              href="#portfolio"
              data-testid="link-hero-portfolio"
              className="inline-flex items-center gap-2 px-6 py-3 md:px-7 md:py-3.5 rounded-full text-sm font-semibold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:scale-[1.03]"
              style={{
                backgroundColor: 'hsl(165 40% 28%)',
                boxShadow: '0 6px 24px hsl(165 40% 28% / 0.35)',
              }}
            >
              View Portfolio
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
            {/* Mobile book button */}
            <a
              href="#contact"
              data-testid="link-hero-contact"
              className="md:hidden inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold uppercase tracking-[0.14em] transition-all duration-300 hover:scale-[1.02] border"
              style={{ color: 'white', borderColor: 'rgba(255,255,255,0.4)', backgroundColor: 'rgba(255,255,255,0.1)' }}
            >
              Book Consult
            </a>
            {/* Desktop book button */}
            <a
              href="#contact"
              className="hidden md:inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold uppercase tracking-[0.14em] transition-all duration-300 hover:scale-[1.02] border"
              style={{ color: 'hsl(25 10% 14%)', borderColor: 'hsl(35 18% 78%)', backgroundColor: 'transparent' }}
            >
              Book Consultation
            </a>
          </motion.div>

          {/* Bottom stats row */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.9 }}
            className="mt-auto pt-8 md:pt-10 flex items-center gap-6 md:gap-8 border-t border-white/20 md:border-[hsl(35_18%_86%)]"
          >
            {[
              { num: '100+', label: 'Projects Completed' },
              { num: '4.9★', label: 'Google Rating' },
              { num: 'Est. 2019', label: 'Since 5+ Years' },
            ].map((s, i) => (
              <React.Fragment key={i}>
                {i > 0 && (
                  <div className="w-px h-7 self-center bg-white/25 md:bg-[hsl(35_18%_86%)]" />
                )}
                <div>
                  <p className="font-serif font-bold text-base md:text-lg text-white md:text-[hsl(165_40%_28%)]">{s.num}</p>
                  <p className="text-[8px] md:text-[9px] uppercase tracking-[0.2em] mt-0.5 text-white/60 md:text-[hsl(25_10%_50%)]">{s.label}</p>
                </div>
              </React.Fragment>
            ))}
          </motion.div>
        </div>

        {/* RIGHT — desktop only: floating tag over the image */}
        <div className="relative hidden md:block">
          {/* Subtle warm tint */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'linear-gradient(270deg, transparent 60%, hsl(38 35% 97% / 0.18) 100%)' }}
          />

          {/* Floating project tag */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.0, duration: 0.7 }}
            className="absolute bottom-10 left-8 z-10 rounded-2xl px-5 py-4"
            style={{
              backgroundColor: 'rgba(249,246,241,0.88)',
              backdropFilter: 'blur(12px)',
              border: '1px solid hsl(35 18% 86%)',
            }}
          >
            <p className="text-[9px] uppercase tracking-[0.28em] font-semibold mb-1" style={{ color: 'hsl(165 40% 28%)' }}>Currently Trending</p>
            <p className="font-serif text-sm font-semibold" style={{ color: 'hsl(25 10% 12%)' }}>Skyline Residence, Nashik</p>
            <p className="text-[10px] mt-0.5" style={{ color: 'hsl(25 10% 45%)' }}>Residential · Completed 2024</p>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 md:left-[25%] flex flex-col items-center gap-1.5 z-20"
      >
        <div
          className="w-[1px] h-10 relative overflow-hidden rounded-full"
          style={{ backgroundColor: 'rgba(255,255,255,0.3)' }}
        >
          <motion.div
            className="absolute top-0 left-0 w-full h-1/2 rounded-full bg-white md:bg-[hsl(165_40%_28%)]"
            animate={{ y: [0, 40] }}
            transition={{ repeat: Infinity, duration: 1.7, ease: 'linear' }}
          />
        </div>
        <span className="text-[8px] uppercase tracking-[0.3em] font-medium text-white/60 md:text-[hsl(25_10%_52%)]">Scroll</span>
      </motion.div>
    </div>
  );
}
