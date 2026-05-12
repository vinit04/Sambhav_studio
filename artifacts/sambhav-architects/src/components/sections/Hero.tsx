import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import heroBg from '@/assets/hero-bg.png';

gsap.registerPlugin(ScrollTrigger);

const words = ['Designing', 'Spaces', 'That', 'Define', 'Modern', 'Living'];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const imgEl = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!containerRef.current || !imageRef.current) return;
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: '+=120%',
        pin: true,
        scrub: 1.2,
        animation: gsap.timeline()
          .to(imgEl.current, { scale: 1.10, ease: 'none' }, 0),
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden"
      style={{ height: '100svh', minHeight: '620px' }}
    >
      {/* ── GRID: left text panel + right image ── */}
      <div className="absolute inset-0 grid grid-cols-1 md:grid-cols-2">

        {/* LEFT — cream text panel */}
        <div
          className="relative z-10 flex flex-col justify-center px-10 md:px-14 lg:px-20 pt-24 pb-16"
          style={{ backgroundColor: 'hsl(38 35% 97%)' }}
        >
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-3 mb-8"
          >
            <span className="h-[1.5px] w-10 rounded-full" style={{ backgroundColor: 'hsl(165 40% 28%)' }} />
            <span
              className="text-[10px] uppercase tracking-[0.32em] font-semibold"
              style={{ color: 'hsl(165 40% 28%)' }}
            >
              Architecture &amp; Interior Design · Nashik
            </span>
          </motion.div>

          {/* Headline — word by word reveal */}
          <h1
            className="font-serif font-bold leading-[1.05] mb-7 flex flex-wrap"
            style={{ fontSize: 'clamp(2.6rem, 4.8vw, 4.8rem)', color: 'hsl(25 10% 8%)', gap: '0 0.28em' }}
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
            className="font-serif italic leading-relaxed mb-10 max-w-md"
            style={{ color: 'hsl(25 10% 36%)', fontSize: '1.05rem' }}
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
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:scale-[1.03]"
              style={{
                backgroundColor: 'hsl(165 40% 28%)',
                boxShadow: '0 6px 24px hsl(165 40% 28% / 0.28)',
              }}
            >
              View Portfolio
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
            <a
              href="#contact"
              data-testid="link-hero-contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold uppercase tracking-[0.14em] transition-all duration-300 hover:scale-[1.02] border"
              style={{
                color: 'hsl(25 10% 14%)',
                borderColor: 'hsl(35 18% 78%)',
                backgroundColor: 'transparent',
              }}
            >
              Book Consultation
            </a>
          </motion.div>

          {/* Bottom stats row */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.9 }}
            className="mt-auto pt-10 flex items-center gap-8 border-t"
            style={{ borderColor: 'hsl(35 18% 86%)' }}
          >
            {[
              { num: '100+', label: 'Projects Completed' },
              { num: '4.9★', label: 'Google Rating' },
              { num: 'Est. 2019', label: 'Since 5+ Years' },
            ].map((s, i) => (
              <React.Fragment key={i}>
                {i > 0 && <div className="w-px h-8 self-center" style={{ backgroundColor: 'hsl(35 18% 86%)' }} />}
                <div>
                  <p className="font-serif font-bold text-lg" style={{ color: 'hsl(165 40% 28%)' }}>{s.num}</p>
                  <p className="text-[9px] uppercase tracking-[0.2em] mt-0.5" style={{ color: 'hsl(25 10% 50%)' }}>{s.label}</p>
                </div>
              </React.Fragment>
            ))}
          </motion.div>
        </div>

        {/* RIGHT — architectural image with GSAP zoom */}
        <div ref={imageRef} className="relative overflow-hidden hidden md:block">
          <img
            ref={imgEl}
            src={heroBg}
            alt="Sambhav Architects — Premium Modern Architecture"
            className="absolute inset-0 w-full h-full object-cover origin-center"
            style={{ objectPosition: 'center 35%' }}
          />
          {/* Subtle warm tint for cohesion */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'linear-gradient(270deg, transparent 60%, hsl(38 35% 97% / 0.18) 100%)' }}
          />

          {/* Floating tag bottom-left of image */}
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

      {/* Scroll indicator — centered bottom */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.6, duration: 1 }}
        className="absolute bottom-7 left-[25%] -translate-x-1/2 hidden md:flex flex-col items-center gap-1.5 z-20"
      >
        <div
          className="w-[1px] h-12 relative overflow-hidden rounded-full"
          style={{ backgroundColor: 'hsl(35 18% 84%)' }}
        >
          <motion.div
            className="absolute top-0 left-0 w-full h-1/2 rounded-full"
            style={{ backgroundColor: 'hsl(165 40% 28%)' }}
            animate={{ y: [0, 48] }}
            transition={{ repeat: Infinity, duration: 1.7, ease: 'linear' }}
          />
        </div>
        <span className="text-[8px] uppercase tracking-[0.3em] font-medium" style={{ color: 'hsl(25 10% 52%)' }}>Scroll</span>
      </motion.div>
    </div>
  );
}
