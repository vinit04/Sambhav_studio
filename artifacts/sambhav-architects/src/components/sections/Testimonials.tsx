import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    quote: "Sambhav Architects completely transformed our vision into a reality that exceeded our expectations. The attention to detail is truly remarkable.",
    name: "R. Desai",
    project: "Skyline Residence"
  },
  {
    quote: "Working with them was a seamless experience. They bring a rare combination of structural precision and aesthetic warmth.",
    name: "A. Patel",
    project: "Prism Tower"
  },
  {
    quote: "They don't just design buildings; they craft experiences. Our office space now reflects the true ethos of our brand.",
    name: "S. Kulkarni",
    project: "Corporate HQ"
  },
  {
    quote: "The team's dedication to sustainable practices while maintaining high-end luxury is what sets them apart in Nashik.",
    name: "M. Shah",
    project: "The Grove Villa"
  }
];

// Duplicate for marquee effect
const duplicatedTestimonials = [...testimonials, ...testimonials];

export default function Testimonials() {
  return (
    <section className="py-32 bg-secondary relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 mb-16 text-center">
        <span className="text-primary tracking-widest uppercase text-sm font-medium mb-4 block">
          Client Words
        </span>
        <h2 className="text-4xl md:text-5xl font-serif text-foreground">
          Timeless Relationships
        </h2>
      </div>

      <div className="relative w-full max-w-7xl mx-auto">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-secondary to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-secondary to-transparent z-10 pointer-events-none" />

        <div className="flex overflow-hidden">
          <motion.div 
            className="flex gap-8 px-4"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ 
              repeat: Infinity, 
              ease: "linear", 
              duration: 30
            }}
          >
            {duplicatedTestimonials.map((item, idx) => (
              <div 
                key={idx} 
                className="w-[350px] md:w-[450px] shrink-0 bg-background p-10 border border-border"
              >
                <div className="text-6xl text-primary/20 font-serif leading-none mb-4">"</div>
                <p className="font-serif italic text-lg text-foreground/80 mb-8 leading-relaxed">
                  {item.quote}
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-serif font-bold text-sm">
                    {item.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-foreground">{item.name}</h4>
                    <p className="text-xs text-muted-foreground">{item.project}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}