import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

function Counter({ end, duration = 2.2, suffix = '' }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '0px' });

  useEffect(() => {
    if (!isInView) return;
    let startTime: number;
    let raf: number;
    const animate = (ts: number) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / (duration * 1000), 1);
      const ease = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(ease * end));
      if (progress < 1) raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [end, duration, isInView]);

  return <span ref={ref}>{count}{suffix}</span>;
}

const stats = [
  { num: 100, suffix: '+', label: 'Projects Completed', desc: 'Residential & commercial' },
  { num: 4, suffix: '.9★', label: 'Google Rating', desc: 'Verified client reviews' },
  { num: 2019, suffix: '', label: 'Established', desc: 'Crafting spaces since' },
  { num: 5, suffix: '+', label: 'Years of Excellence', desc: 'Design & delivery' },
];

export default function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <section className="py-24 relative overflow-hidden" ref={ref}
      style={{ backgroundColor: 'hsl(165 40% 28%)' }}>
      <div className="absolute inset-0 opacity-5 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 50%, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-white/20">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="flex flex-col items-center text-center px-6 py-6"
              data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <span className="text-5xl md:text-6xl font-serif font-bold text-white leading-none mb-2">
                <Counter end={stat.num} suffix={stat.suffix} />
              </span>
              <span className="text-xs uppercase tracking-[0.2em] text-white/60 font-medium mb-1">{stat.desc}</span>
              <span className="text-sm font-semibold text-white/90">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
