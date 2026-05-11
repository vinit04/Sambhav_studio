import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-background border-t border-primary/20 pt-20 pb-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <a href="#" className="flex items-center gap-3 text-primary mb-6">
              <svg width="32" height="32" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 30L20 10L30 30" stroke="currentColor" strokeWidth="2" strokeLinejoin="bevel"/>
                <path d="M15 20L25 40L35 20" stroke="currentColor" strokeWidth="2" strokeLinejoin="bevel"/>
              </svg>
              <span className="font-serif font-semibold text-xl tracking-[0.3em] uppercase">SAMBHAV</span>
            </a>
            <p className="text-muted-foreground font-serif italic max-w-sm">
              Transforming Visions Into Timeless Spaces.
            </p>
          </div>
          
          <div>
            <h4 className="font-serif text-lg text-foreground mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>+91 75887 35290</li>
              <li>info@sambhavarchitects.com</li>
              <li className="leading-relaxed">S2, Second Floor, Designers & Co, Business Square, Sharanpur Rd, Near Canada Corner, Nashik, Maharashtra 422002</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-serif text-lg text-foreground mb-4">Follow Us</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">LinkedIn</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Facebook</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Sambhav Architects Nashik. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}