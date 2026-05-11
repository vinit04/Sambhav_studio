import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="contact" className="py-32 bg-background relative" ref={ref}>
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary tracking-widest uppercase text-sm font-medium mb-4 block">Get In Touch</span>
            <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-8">
              Visit Our Atelier
            </h2>
            <p className="text-muted-foreground mb-12 max-w-md">
              We welcome you to discuss your vision over coffee at our studio in Nashik. Consultations by appointment.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 border border-primary/30 flex items-center justify-center shrink-0 text-primary">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                </div>
                <div>
                  <h4 className="text-foreground font-medium uppercase tracking-wider text-sm mb-2">Location</h4>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    S2, Second Floor, Designers & Co, <br/>
                    Business Square, Sharanpur Rd, <br/>
                    Near Canada Corner, Nashik, <br/>
                    Maharashtra 422002
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 border border-primary/30 flex items-center justify-center shrink-0 text-primary">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </div>
                <div>
                  <h4 className="text-foreground font-medium uppercase tracking-wider text-sm mb-2">Contact</h4>
                  <p className="text-muted-foreground text-sm mb-1">+91 75887 35290</p>
                  <p className="text-muted-foreground text-sm">info@sambhavarchitects.com</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 border border-primary/30 flex items-center justify-center shrink-0 text-primary">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                </div>
                <div>
                  <h4 className="text-foreground font-medium uppercase tracking-wider text-sm mb-2">Hours</h4>
                  <p className="text-muted-foreground text-sm">Open Daily</p>
                  <p className="text-muted-foreground text-sm">Closes at 7:30 PM</p>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-secondary p-10 md:p-12 border border-border"
          >
            <h3 className="text-2xl font-serif text-foreground mb-8">Send an Inquiry</h3>
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-muted-foreground">Name</label>
                <input 
                  type="text" 
                  className="w-full bg-transparent border-0 border-b border-border/50 py-3 text-foreground focus:ring-0 focus:border-primary focus:outline-none transition-colors"
                  placeholder="Your full name"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-muted-foreground">Email</label>
                <input 
                  type="email" 
                  className="w-full bg-transparent border-0 border-b border-border/50 py-3 text-foreground focus:ring-0 focus:border-primary focus:outline-none transition-colors"
                  placeholder="your.email@example.com"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-muted-foreground">Service Required</label>
                <select className="w-full bg-transparent border-0 border-b border-border/50 py-3 text-foreground focus:ring-0 focus:border-primary focus:outline-none transition-colors appearance-none">
                  <option value="" disabled selected>Select a service...</option>
                  <option value="residential" className="bg-secondary text-foreground">Residential Architecture</option>
                  <option value="commercial" className="bg-secondary text-foreground">Commercial Architecture</option>
                  <option value="interior" className="bg-secondary text-foreground">Interior Design</option>
                  <option value="other" className="bg-secondary text-foreground">Other</option>
                </select>
              </div>
              <div className="space-y-2 pb-4">
                <label className="text-xs uppercase tracking-widest text-muted-foreground">Message</label>
                <textarea 
                  rows={4}
                  className="w-full bg-transparent border-0 border-b border-border/50 py-3 text-foreground focus:ring-0 focus:border-primary focus:outline-none transition-colors resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>
              <button className="w-full py-4 bg-primary text-primary-foreground font-medium tracking-wide uppercase text-sm hover:bg-primary/90 transition-colors">
                Submit Request
              </button>
            </form>
          </motion.div>
          
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/917588735290" 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-8 right-8 z-50 w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer"
        aria-label="Chat on WhatsApp"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-75 duration-1000"></span>
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" className="relative z-10">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
        </svg>
      </a>
    </section>
  );
}