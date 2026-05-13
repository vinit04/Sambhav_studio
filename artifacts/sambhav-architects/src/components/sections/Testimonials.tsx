import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const reviews = [
  {
    name: 'Rahul Deshmukh',
    initials: 'RD',
    project: 'Residential Bungalow · Nashik',
    rating: 5,
    time: '2 months ago',
    review:
      'Sambhav Architects completely transformed our vision into reality. From the very first consultation to handing over the keys, the team was professional, creative, and deeply attentive to every detail. Our home is exactly what we dreamed of.',
  },
  {
    name: 'Anita Patil',
    initials: 'AP',
    project: 'Commercial Office · Nashik',
    rating: 5,
    time: '4 months ago',
    review:
      'Exceptional service and timely delivery! They designed our office space to perfectly reflect our brand identity. The 3D visualization before construction was a game-changer — no surprises, only delight.',
  },
  {
    name: 'Suresh Kulkarni',
    initials: 'SK',
    project: 'Interior Design · Nashik',
    rating: 5,
    time: '5 months ago',
    review:
      'The interior design they created for our living room and master bedroom is stunning. They truly understand how to blend functionality with luxury. Communication throughout the project was smooth and transparent.',
  },
  {
    name: 'Meera Shah',
    initials: 'MS',
    project: 'Villa Renovation · Nashik',
    rating: 5,
    time: '6 months ago',
    review:
      'What impressed me most was their sustainable approach — beautiful design without compromising on eco-conscious practices. The Grove Villa renovation exceeded every expectation. Highly recommend!',
  },
  {
    name: 'Vikram Joshi',
    initials: 'VJ',
    project: 'Modern Elevation · Nashik',
    rating: 5,
    time: '7 months ago',
    review:
      'Sambhav gave our old building an incredible modern facelift. The elevation design is sophisticated and has become a talking point in our neighbourhood. Professional, punctual, and absolutely talented.',
  },
  {
    name: 'Priya Nair',
    initials: 'PN',
    project: 'New Construction · Nashik',
    rating: 5,
    time: '8 months ago',
    review:
      "From space planning to execution, they handled everything seamlessly. The team's attention to structural precision while keeping aesthetics premium is rare. We've been living in our dream home for 6 months now.",
  },
];

const duplicated = [...reviews, ...reviews];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24"
          fill={i < rating ? '#FBBC04' : 'none'}
          stroke={i < rating ? '#FBBC04' : '#d1d5db'}
          strokeWidth="1.5">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
    </div>
  );
}

function GoogleLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
    </svg>
  );
}

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-8%' });

  return (
    <section className="py-16 md:py-32 relative overflow-hidden" style={{ backgroundColor: 'hsl(var(--secondary))' }} ref={ref}>

      {/* Header */}
      <div className="container mx-auto px-6 md:px-12 max-w-7xl mb-14">
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-10">

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="text-[hsl(var(--primary))] tracking-[0.25em] uppercase text-xs font-semibold mb-4 block">
              Client Reviews
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[hsl(var(--foreground))] leading-tight">
              What Our Clients<br/>
              <span className="italic font-normal text-[hsl(var(--primary))]">Say About Us</span>
            </h2>
          </motion.div>

          {/* Google Rating Badge */}
          <motion.a
            href="https://www.google.com/search?q=sambhav+architects+nashik#lrd=0x3bddeb041e85796f:0xfd902543cc87bfde,1,,,,"
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            whileHover={{ scale: 1.03 }}
            className="flex items-center gap-5 px-7 py-5 rounded-2xl border shadow-md cursor-pointer shrink-0 group"
            style={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
          >
            <div className="flex flex-col items-center">
              <GoogleLogo />
              <span className="text-[10px] font-semibold mt-1.5 tracking-wider" style={{ color: 'hsl(var(--muted-foreground))' }}>
                Google
              </span>
            </div>

            <div className="w-px self-stretch" style={{ backgroundColor: 'hsl(var(--border))' }} />

            <div>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-4xl font-bold font-serif" style={{ color: 'hsl(var(--foreground))' }}>4.9</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#FBBC04" stroke="none">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
              </div>
              <div className="flex items-center gap-1 mb-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} width="13" height="13" viewBox="0 0 24 24" fill="#FBBC04" stroke="none">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                  </svg>
                ))}
              </div>
              <span className="text-xs font-medium group-hover:underline" style={{ color: 'hsl(var(--primary))' }}>
                View all reviews ↗
              </span>
            </div>
          </motion.a>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative w-full">
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-40 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, hsl(var(--secondary)), transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-40 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, hsl(var(--secondary)), transparent)' }} />

        <div className="flex overflow-hidden">
          <motion.div
            className="flex gap-6 px-4"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ repeat: Infinity, ease: 'linear', duration: 40 }}
          >
            {duplicated.map((r, idx) => (
              <div
                key={idx}
                className="w-[340px] md:w-[420px] shrink-0 rounded-2xl border p-7 flex flex-col justify-between"
                style={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
              >
                {/* Top row */}
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
                        style={{ backgroundColor: 'hsl(var(--primary) / 0.12)', color: 'hsl(var(--primary))' }}
                      >
                        {r.initials}
                      </div>
                      <div>
                        <p className="text-sm font-semibold leading-tight" style={{ color: 'hsl(var(--foreground))' }}>{r.name}</p>
                        <p className="text-[11px] mt-0.5" style={{ color: 'hsl(var(--muted-foreground))' }}>{r.time}</p>
                      </div>
                    </div>
                    <GoogleLogo />
                  </div>

                  <StarRating rating={r.rating} />

                  <p className="mt-4 text-sm leading-relaxed italic" style={{ color: 'hsl(var(--foreground) / 0.8)' }}>
                    "{r.review}"
                  </p>
                </div>

                {/* Footer */}
                <div
                  className="mt-5 pt-4 border-t text-[11px] font-medium uppercase tracking-wider"
                  style={{ borderColor: 'hsl(var(--border))', color: 'hsl(var(--muted-foreground))' }}
                >
                  {r.project}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.35 }}
        className="text-center mt-14"
      >
        <a
          href="https://www.google.com/search?q=sambhav+architects+nashik#lrd=0x3bddeb041e85796f:0xfd902543cc87bfde,3,,,,"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full border text-sm font-semibold transition-all duration-200 hover:shadow-md hover:scale-[1.02]"
          style={{
            backgroundColor: 'hsl(var(--card))',
            borderColor: 'hsl(var(--border))',
            color: 'hsl(var(--foreground))',
          }}
        >
          <GoogleLogo />
          Leave us a review on Google
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </a>
      </motion.div>

    </section>
  );
}
