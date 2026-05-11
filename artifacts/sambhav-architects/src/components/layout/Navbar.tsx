import React, { useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        backgroundColor: isScrolled ? 'rgba(249,246,241,0.88)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(16px)' : 'none',
        borderBottom: isScrolled ? '1px solid hsl(35 18% 84%)' : '1px solid transparent',
        padding: isScrolled ? '14px 0' : '24px 0',
      }}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#" className="flex items-center gap-3 group" data-testid="link-logo">
          <svg width="28" height="28" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 32L20 8L32 32" stroke="hsl(165 40% 28%)" strokeWidth="2.5" strokeLinejoin="round"/>
            <path d="M14 22H26" stroke="hsl(165 40% 28%)" strokeWidth="2" strokeLinecap="round"/>
            <circle cx="20" cy="8" r="2" fill="hsl(38 44% 58%)"/>
          </svg>
          <span className="font-serif font-bold text-lg tracking-[0.28em] uppercase" style={{ color: 'hsl(25 10% 10%)' }}>
            SAMBHAV
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {['About', 'Services', 'Portfolio', 'Process', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              data-testid={`link-nav-${item.toLowerCase()}`}
              className="text-sm font-medium tracking-wide transition-colors duration-200 relative group"
              style={{ color: 'hsl(25 10% 30%)' }}
              onMouseEnter={e => { (e.target as HTMLElement).style.color = 'hsl(165 40% 28%)'; }}
              onMouseLeave={e => { (e.target as HTMLElement).style.color = 'hsl(25 10% 30%)'; }}
            >
              {item}
              <span className="absolute -bottom-0.5 left-0 w-0 h-[1.5px] bg-[hsl(165_40%_28%)] group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden md:flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] px-5 py-2.5 rounded-full text-white transition-all duration-200 hover:opacity-90 hover:scale-[1.02]"
          style={{ backgroundColor: 'hsl(165 40% 28%)' }}
          data-testid="link-nav-cta"
        >
          Book Consult
        </a>

        <button className="md:hidden" style={{ color: 'hsl(25 10% 10%)' }} data-testid="button-mobile-menu">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M4 6H20M4 12H20M4 18H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      </div>
    </motion.nav>
  );
}