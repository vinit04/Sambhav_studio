import React, { useState } from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';

function Logo({ dark = false }: { dark?: boolean }) {
  const fg = dark ? '#1A1714' : '#1A1714';
  const accent = 'hsl(165 40% 28%)';
  return (
    <a href="#" className="flex items-center gap-3 group select-none" data-testid="link-logo">
      {/* House icon matching Figma reference */}
      <svg width="38" height="38" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Roof triangle */}
        <path
          d="M6 22L22 7L38 22"
          stroke={accent}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* House body rectangle */}
        <rect
          x="9"
          y="22"
          width="26"
          height="16"
          rx="0.5"
          stroke={accent}
          strokeWidth="2.2"
          fill="none"
        />
        {/* Door arch */}
        <path
          d="M18 38V31.5C18 29.567 19.567 28 21.5 28V28C23.433 28 25 29.567 25 31.5V38"
          stroke={accent}
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Chimney accent dot */}
        <circle cx="29" cy="20" r="1.5" fill="hsl(38 44% 58%)" />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className="font-serif font-bold tracking-[0.25em] uppercase text-base"
          style={{ color: fg }}
        >
          SAMBHAV
        </span>
        <span
          className="text-[9px] tracking-[0.35em] uppercase font-medium mt-[2px]"
          style={{ color: 'hsl(165 40% 28%)' }}
        >
          ARCHITECTS
        </span>
      </div>
    </a>
  );
}

const navLinks = ['About', 'Services', 'Portfolio', 'Process', 'Contact'];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 40);
  });

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.215, 0.61, 0.355, 1] }}
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          backgroundColor: 'rgba(249,246,241,0.97)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid hsl(35 18% 88%)',
          boxShadow: isScrolled ? '0 4px 24px rgba(0,0,0,0.06)' : '0 1px 8px rgba(0,0,0,0.04)',
          padding: isScrolled ? '10px 0' : '14px 0',
          transition: 'padding 0.4s ease, box-shadow 0.4s ease',
        }}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center max-w-7xl">
          <Logo />

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                data-testid={`link-nav-${item.toLowerCase()}`}
                className="text-sm font-medium tracking-wide transition-colors duration-200 relative group"
                style={{ color: 'hsl(25 10% 32%)' }}
                onMouseEnter={e => { (e.target as HTMLElement).style.color = 'hsl(165 40% 28%)'; }}
                onMouseLeave={e => { (e.target as HTMLElement).style.color = 'hsl(25 10% 32%)'; }}
              >
                {item}
                <span className="absolute -bottom-0.5 left-0 w-0 h-[1.5px] bg-[hsl(165_40%_28%)] group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+917588735290"
              className="text-xs font-medium tracking-wide transition-colors duration-200"
              style={{ color: 'hsl(25 10% 45%)' }}
              onMouseEnter={e => { (e.target as HTMLElement).style.color = 'hsl(165 40% 28%)'; }}
              onMouseLeave={e => { (e.target as HTMLElement).style.color = 'hsl(25 10% 45%)'; }}
              data-testid="link-nav-phone"
            >
              +91 75887 35290
            </a>
            <div className="w-px h-4 bg-[hsl(35_18%_82%)]" />
            <a
              href="#contact"
              className="text-xs font-semibold uppercase tracking-[0.18em] px-5 py-2.5 rounded-full text-white transition-all duration-200 hover:opacity-90 hover:scale-[1.02]"
              style={{ backgroundColor: 'hsl(165 40% 28%)' }}
              data-testid="link-nav-cta"
            >
              Book Consult
            </a>
          </div>

          <button
            className="md:hidden p-1"
            style={{ color: 'hsl(25 10% 10%)' }}
            onClick={() => setMobileOpen(o => !o)}
            data-testid="button-mobile-menu"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              {mobileOpen
                ? <path d="M6 18L18 6M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                : <path d="M4 6H20M4 12H20M4 18H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              }
            </svg>
          </button>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="fixed top-[61px] left-0 right-0 z-40 shadow-xl md:hidden"
            style={{ backgroundColor: 'rgba(249,246,241,0.98)', borderBottom: '1px solid hsl(35 18% 88%)' }}
          >
            <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
              {navLinks.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-medium py-2 border-b border-[hsl(35_18%_90%)] last:border-0"
                  style={{ color: 'hsl(25 10% 18%)' }}
                >
                  {item}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 text-center text-xs font-semibold uppercase tracking-[0.18em] px-5 py-3 rounded-full text-white"
                style={{ backgroundColor: 'hsl(165 40% 28%)' }}
              >
                Book Consultation
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
