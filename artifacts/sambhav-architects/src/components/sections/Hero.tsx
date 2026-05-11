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
      // Pinning and zooming effect
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "+=150%",
        pin: true,
        scrub: true,
        animation: gsap.timeline()
          .to(imageRef.current, { scale: 1.15, ease: "none" }, 0)
          .to(textRef.current, { y: -100, opacity: 0, ease: "none" }, 0)
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const headline = "Designing Spaces That Define Modern Living".split(" ");

  return (
    <div ref={containerRef} className="relative h-screen w-full overflow-hidden bg-background">
      <div className="absolute inset-0 z-0">
        <img 
          ref={imageRef}
          src={heroBg} 
          alt="Luxury Modern Home Night" 
          className="w-full h-full object-cover origin-center"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>
      
      <div 
        ref={textRef}
        className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6"
      >
        <div className="max-w-4xl">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-[1.08] mb-6 flex flex-wrap justify-center gap-x-3">
            {headline.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: i * 0.09 + 0.15, ease: [0.215, 0.61, 0.355, 1] }}
                className="inline-block"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85, ease: "easeOut" }}
            className="text-base md:text-lg text-white/75 font-serif italic max-w-xl mx-auto mb-10 leading-relaxed"
          >
            Luxury architecture and interiors crafted with vision, precision, and timeless elegance.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href="#portfolio"
              className="px-8 py-4 rounded-full font-semibold tracking-wide uppercase text-sm text-white transition-all duration-300 hover:scale-[1.03]"
              style={{ backgroundColor: 'hsl(165 40% 28%)' }}
              data-testid="link-hero-portfolio"
            >
              View Portfolio
            </a>
            <a
              href="#contact"
              className="px-8 py-4 rounded-full font-semibold tracking-wide uppercase text-sm text-white border border-white/40 backdrop-blur-sm hover:bg-white/10 transition-all duration-300"
              data-testid="link-hero-contact"
            >
              Book Consultation
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-[9px] uppercase tracking-[0.28em] text-white/50">Scroll</span>
        <div className="w-[1px] h-14 bg-white/15 relative overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 w-full h-1/2 bg-white/60"
            animate={{ y: [0, 56] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "linear" }}
          />
        </div>
      </motion.div>

      {/* Floating stats */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-10 left-10 z-10 hidden md:flex text-[9px] uppercase tracking-[0.22em] text-white/50 gap-4 items-center"
      >
        <span>100+ Projects</span>
        <span className="w-1 h-1 rounded-full bg-white/40" />
        <span>Est. 2019</span>
        <span className="w-1 h-1 rounded-full bg-white/40" />
        <span>4.9 Rating</span>
      </motion.div>
    </div>
  );
}