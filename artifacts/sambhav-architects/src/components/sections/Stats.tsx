import React, { useEffect, useState, useRef } from 'react';
import { useInView } from 'framer-motion';

function Counter({ end, duration = 2, suffix = '' }: { end: number, duration?: number, suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px" });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      
      const percentage = Math.min(progress / (duration * 1000), 1);
      
      // Easing function (easeOutExpo)
      const easeOut = percentage === 1 ? 1 : 1 - Math.pow(2, -10 * percentage);
      
      setCount(Math.floor(easeOut * end));

      if (progress < duration * 1000) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, isInView]);

  return (
    <div ref={ref}>
      <span className="text-5xl md:text-6xl font-serif text-primary mb-2 block">
        {count}{suffix}
      </span>
    </div>
  );
}

export default function Stats() {
  const stats = [
    { num: 100, suffix: '+', label: 'Projects Completed' },
    { num: 4, suffix: '.9', label: 'Google Rating' },
    { num: 2019, suffix: '', label: 'Established' },
    { num: 5, suffix: '+', label: 'Years Experience' }
  ];

  return (
    <section className="py-24 bg-background border-y border-border">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center divide-x divide-border/0 md:divide-border">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <Counter end={stat.num} suffix={stat.suffix} />
              <span className="text-sm uppercase tracking-widest text-muted-foreground mt-2">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}