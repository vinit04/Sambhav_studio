import React, { useRef, useState, useCallback, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

const projects = [
  {
    label: 'Skyline Residence',
    category: 'Residential Architecture',
    location: 'Nashik, Maharashtra',
    before: {
      caption: 'Initial 3D Render',
      bg: 'linear-gradient(135deg, #d4c5a9 0%, #b8a88a 40%, #a09070 100%)',
      lines: [
        { x: '8%', y: '30%', w: '84%', h: '2px' },
        { x: '8%', y: '55%', w: '84%', h: '1px' },
        { x: '20%', y: '25%', w: '1px', h: '55%' },
        { x: '80%', y: '25%', w: '1px', h: '55%' },
        { x: '40%', y: '35%', w: '20%', h: '35%' },
      ],
    },
    after: {
      caption: 'Completed Project',
      bg: 'linear-gradient(135deg, #2d4a3e 0%, #3d6b58 40%, #4a8068 100%)',
      accent: 'rgba(255,255,255,0.08)',
    },
  },
  {
    label: 'Prism Corporate HQ',
    category: 'Commercial Architecture',
    location: 'Nashik, Maharashtra',
    before: {
      caption: 'Design Blueprint',
      bg: 'linear-gradient(135deg, #c9d4dc 0%, #a8b8c4 40%, #8fa0b0 100%)',
      lines: [
        { x: '10%', y: '20%', w: '80%', h: '2px' },
        { x: '10%', y: '40%', w: '80%', h: '1px' },
        { x: '10%', y: '60%', w: '80%', h: '1px' },
        { x: '10%', y: '75%', w: '80%', h: '2px' },
        { x: '30%', y: '20%', w: '1px', h: '55%' },
        { x: '70%', y: '20%', w: '1px', h: '55%' },
      ],
    },
    after: {
      caption: 'Final Outcome',
      bg: 'linear-gradient(135deg, #1a2a3a 0%, #2a4060 40%, #3a5878 100%)',
      accent: 'rgba(255,255,255,0.07)',
    },
  },
  {
    label: 'The Grove Villa',
    category: 'Luxury Interior Design',
    location: 'Nashik, Maharashtra',
    before: {
      caption: 'Concept Sketch',
      bg: 'linear-gradient(135deg, #e8ddd0 0%, #d4c4b0 40%, #bfaa94 100%)',
      lines: [
        { x: '15%', y: '20%', w: '70%', h: '2px' },
        { x: '15%', y: '70%', w: '70%', h: '2px' },
        { x: '15%', y: '20%', w: '2px', h: '50%' },
        { x: '85%', y: '20%', w: '2px', h: '50%' },
        { x: '30%', y: '30%', w: '40%', h: '25%' },
      ],
    },
    after: {
      caption: 'Delivered Space',
      bg: 'linear-gradient(135deg, #3d2a1a 0%, #5a3f28 40%, #7a5538 100%)',
      accent: 'rgba(255,255,255,0.06)',
    },
  },
];

function SliderCard({ project, index, isInView }: { project: typeof projects[0]; index: number; isInView: boolean }) {
  const [sliderPos, setSliderPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePos = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    setSliderPos(pct);
  }, []);

  const onMouseDown = (e: React.MouseEvent) => { e.preventDefault(); setDragging(true); updatePos(e.clientX); };
  const onTouchStart = (e: React.TouchEvent) => { setDragging(true); updatePos(e.touches[0].clientX); };

  useEffect(() => {
    if (!dragging) return;
    const onMove = (e: MouseEvent) => updatePos(e.clientX);
    const onTouchMove = (e: TouchEvent) => { e.preventDefault(); updatePos(e.touches[0].clientX); };
    const onUp = () => setDragging(false);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onUp);
    };
  }, [dragging, updatePos]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      className="rounded-2xl overflow-hidden border shadow-xl"
      style={{ borderColor: 'hsl(var(--border))' }}
    >
      {/* Slider area */}
      <div
        ref={containerRef}
        className="relative h-72 md:h-80 overflow-hidden select-none"
        style={{ cursor: dragging ? 'ew-resize' : 'col-resize' }}
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
      >
        {/* AFTER (full width, underneath) */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ background: project.after.bg }}
        >
          {/* Architectural "finished" visual */}
          <div className="absolute inset-0" style={{ background: project.after.accent }} />
          <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-2 p-8 opacity-20">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="rounded-sm" style={{ backgroundColor: 'rgba(255,255,255,0.3)' }} />
            ))}
          </div>
          <div className="relative z-10 text-center px-6">
            <div className="w-16 h-1 mx-auto mb-3 rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.5)' }} />
            <p className="text-white/70 text-xs uppercase tracking-[0.25em] font-medium">{project.after.caption}</p>
            <p className="text-white text-lg font-serif font-semibold mt-1">{project.label}</p>
          </div>
        </div>

        {/* BEFORE (clipped to left of slider) */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ background: project.before.bg, clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
        >
          {/* Blueprint grid lines */}
          <div className="absolute inset-0">
            {project.before.lines.map((line, i) => (
              <div
                key={i}
                className="absolute"
                style={{
                  left: line.x, top: line.y,
                  width: line.w, height: line.h,
                  backgroundColor: 'rgba(60,40,20,0.35)',
                }}
              />
            ))}
            {/* Dot grid */}
            <div className="absolute inset-0 opacity-15"
              style={{ backgroundImage: 'radial-gradient(circle, rgba(60,40,20,0.8) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
          </div>
          <div className="relative z-10 text-center px-6">
            <div className="w-16 h-1 mx-auto mb-3 rounded-full" style={{ backgroundColor: 'rgba(60,40,20,0.4)' }} />
            <p className="text-[rgba(60,40,20,0.6)] text-xs uppercase tracking-[0.25em] font-medium">{project.before.caption}</p>
            <p className="text-[rgba(40,25,10,0.85)] text-lg font-serif font-semibold mt-1">{project.label}</p>
          </div>
        </div>

        {/* Divider line */}
        <div
          className="absolute top-0 bottom-0 w-0.5 z-20 pointer-events-none"
          style={{ left: `${sliderPos}%`, backgroundColor: 'white', boxShadow: '0 0 12px rgba(0,0,0,0.4)' }}
        />

        {/* Handle */}
        <div
          className="absolute top-1/2 z-30 -translate-y-1/2 -translate-x-1/2 flex items-center justify-center"
          style={{ left: `${sliderPos}%` }}
          onMouseDown={onMouseDown}
          onTouchStart={onTouchStart}
        >
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center shadow-xl"
            style={{ backgroundColor: 'white', boxShadow: '0 4px 20px rgba(0,0,0,0.35)' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="hsl(165 40% 28%)" strokeWidth="2.5" strokeLinecap="round">
              <path d="M8 9l-4 3 4 3M16 9l4 3-4 3"/>
            </svg>
          </div>
        </div>

        {/* Labels */}
        <div className="absolute bottom-3 left-4 z-20 pointer-events-none">
          <span
            className="text-[10px] font-semibold uppercase tracking-[0.18em] px-2.5 py-1 rounded-full"
            style={{ backgroundColor: 'rgba(60,40,20,0.6)', color: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(8px)' }}
          >
            Before
          </span>
        </div>
        <div className="absolute bottom-3 right-4 z-20 pointer-events-none">
          <span
            className="text-[10px] font-semibold uppercase tracking-[0.18em] px-2.5 py-1 rounded-full"
            style={{ backgroundColor: 'rgba(0,0,0,0.5)', color: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(8px)' }}
          >
            After
          </span>
        </div>
      </div>

      {/* Card footer */}
      <div
        className="px-6 py-4 flex items-center justify-between"
        style={{ backgroundColor: 'hsl(var(--card))', borderTop: '1px solid hsl(var(--border))' }}
      >
        <div>
          <p className="text-sm font-semibold" style={{ color: 'hsl(var(--foreground))' }}>{project.label}</p>
          <p className="text-xs mt-0.5" style={{ color: 'hsl(var(--muted-foreground))' }}>{project.category} · {project.location}</p>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] font-medium" style={{ color: 'hsl(var(--primary))' }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M8 9l-4 3 4 3M16 9l4 3-4 3"/>
          </svg>
          Drag to compare
        </div>
      </div>
    </motion.div>
  );
}

export default function BeforeAfter() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-8%' });

  return (
    <section id="transformations" className="py-16 md:py-32 relative overflow-hidden" style={{ backgroundColor: 'hsl(var(--background))' }} ref={ref}>
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle, hsl(var(--primary)) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="text-[hsl(var(--primary))] tracking-[0.25em] uppercase text-xs font-semibold mb-4 block">
              Project Transformations
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[hsl(var(--foreground))] leading-tight">
              From Vision to
              <span className="italic font-normal text-[hsl(var(--primary))]"> Reality</span>
            </h2>
            <p className="text-[hsl(var(--muted-foreground))] mt-5 max-w-xl mx-auto leading-relaxed">
              Drag the slider to reveal the transformation — from initial design concept to the finished space delivered to our clients.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <SliderCard key={project.label} project={project} index={i} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}
