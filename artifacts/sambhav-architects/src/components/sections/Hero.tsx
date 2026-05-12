import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import heroBg from '@/assets/hero-bg.png';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: '+=150%',
        pin: true,
        scrub: 1,
        animation: gsap.timeline()
          .to(imageRef.current, { scale: 1.12, ease: 'none' }, 0)
          .to(textRef.current, { y: -80, opacity: 0, ease: 'none' }, 0),
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const headline = 'Designing Spaces That Define Modern Living'.split(' ');

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden"
      style={{ height: '100svh', minHeight: '600px', backgroundColor: 'hsl(38 35% 97%)' }}
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          ref={imageRef}
          src={heroBg}
          alt="Premium Modern Architecture Daytime"
          className="w-full h-full object-cover origin-center"
          style={{ objectPosition: 'center 40%' }}
        />
        {/* Light warm gradient overlay — keeps text readable, preserves airy aesthetic */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(180deg, rgba(249,246,241,0.30) 0%, rgba(249,246,241,0.10) 40%, rgba(249,246,241,0.55) 85%, rgba(249,246,241,0.92) 100%)',
          }}
        />
        {/* Subtle left side vignette for text readability */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(90deg, rgba(249,246,241,0.45) 0%, transparent 55%)',
          }}
        />
      </div>

      {/* Content — left-aligned editorial layout */}
      <div
        ref={textRef}
        className="relative z-10 h-full flex flex-col justify-end px-8 md:px-16 lg:px-24 pb-28 md:pb-32"
      >
        <div className="max-w-2xl">
          {/* Eyebrow label */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="w-8 h-[1.5px]" style={{ backgroundColor: 'hsl(165 40% 28%)' }} />
            <span
              className="text-[10px] uppercase tracking-[0.3em] font-semibold"
              style={{ color: 'hsl(165 40% 28%)' }}
            >
              Architecture &amp; Interior Design · Nashik
            </span>
          </motion.div>

          {/* Headline */}
          <h1
            className="font-serif font-bold leading-[1.05] mb-6 flex flex-wrap gap-x-3"
            style={{ fontSize: 'clamp(2.4rem, 5.5vw, 5rem)' }}
          >
            {headline.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 32, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{
                  duration: 0.85,
                  delay: i * 0.09 + 0.35,
                  ease: [0.215, 0.61, 0.355, 1],
                }}
                className="inline-block"
                style={{ color: 'hsl(25 10% 10%)' }}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0, ease: 'easeOut' }}
            className="font-serif italic leading-relaxed mb-10 max-w-lg"
            style={{ color: 'hsl(25 10% 30%)', fontSize: '1.05rem' }}
          >
            Luxury architecture and interiors crafted with vision, precision, and timeless elegance.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3, ease: 'easeOut' }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#portfolio"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold tracking-wide uppercase text-sm text-white transition-all duration-300 hover:scale-[1.03] hover:shadow-lg"
              style={{ backgroundColor: 'hsl(165 40% 28%)', boxShadow: '0 4px 20px hsl(165 40% 28% / 0.3)' }}
              data-testid="link-hero-portfolio"
            >
              View Portfolio
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold tracking-wide uppercase text-sm transition-all duration-300 hover:scale-[1.02] border"
              style={{
                color: 'hsl(25 10% 14%)',
                borderColor: 'hsl(35 18% 76%)',
                backgroundColor: 'rgba(249,246,241,0.7)',
                backdropFilter: 'blur(8px)',
              }}
              data-testid="link-hero-contact"
            >
              Book Consultation
            </a>
          </motion.div>
        </div>
      </div>

      {/* Floating stats — bottom right */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.0, duration: 0.8 }}
        className="absolute bottom-10 right-8 md:right-16 z-10 hidden md:flex items-center gap-8"
      >
        {[
          { num: '100+', label: 'Projects' },
          { num: '4.9★', label: 'Rating' },
          { num: '2019', label: 'Est.' },
        ].map((s, i) => (
          <div key={i} className="text-center">
            <p className="font-serif font-bold text-xl" style={{ color: 'hsl(165 40% 28%)' }}>{s.num}</p>
            <p className="text-[9px] uppercase tracking-[0.22em]" style={{ color: 'hsl(25 10% 45%)' }}>{s.label}</p>
          </div>
        ))}
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <div
          className="w-[1px] h-14 relative overflow-hidden"
          style={{ backgroundColor: 'hsl(35 18% 80%)' }}
        >
          <motion.div
            className="absolute top-0 left-0 w-full h-1/2"
            style={{ backgroundColor: 'hsl(165 40% 28%)' }}
            animate={{ y: [0, 56] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'linear' }}
          />
        </div>
        <span
          className="text-[8px] uppercase tracking-[0.3em] font-medium"
          style={{ color: 'hsl(25 10% 50%)' }}
        >
          Scroll
        </span>
      </motion.div>
    </div>
  );
}
