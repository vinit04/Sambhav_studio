import React from 'react';
import { motion } from 'framer-motion';

const IG_URL = 'https://www.instagram.com/studio.sambhav/';

const navGroups = [
  {
    title: 'Studio',
    links: [
      { label: 'About Us', href: '#about' },
      { label: 'Services', href: '#services' },
      { label: 'Portfolio', href: '#portfolio' },
      { label: 'Process', href: '#process' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { label: '+91 75887 35290', href: 'tel:+917588735290' },
      { label: 'info@sambhavarchitects.com', href: 'mailto:info@sambhavarchitects.com' },
      { label: 'Book Consultation', href: '#contact' },
    ],
  },
];

function FooterLogo() {
  const accent = 'hsl(165 40% 28%)';
  return (
    <a href="#" className="flex items-center gap-3 group select-none w-fit">
      <svg width="36" height="36" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 22L22 7L38 22" stroke={accent} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="9" y="22" width="26" height="16" rx="0.5" stroke={accent} strokeWidth="2.2" fill="none"/>
        <path d="M18 38V31.5C18 29.567 19.567 28 21.5 28V28C23.433 28 25 29.567 25 31.5V38" stroke={accent} strokeWidth="2" strokeLinecap="round"/>
        <circle cx="29" cy="20" r="1.5" fill="hsl(38 44% 58%)"/>
      </svg>
      <div className="flex flex-col leading-none">
        <span className="font-serif font-bold tracking-[0.25em] uppercase text-base" style={{ color: 'hsl(25 10% 8%)' }}>
          SAMBHAV
        </span>
        <span className="text-[9px] tracking-[0.35em] uppercase font-medium mt-[2px]" style={{ color: accent }}>
          ARCHITECTS
        </span>
      </div>
    </a>
  );
}

export default function Footer() {
  return (
    <footer
      className="border-t pt-16 pb-8"
      style={{ backgroundColor: 'hsl(38 35% 97%)', borderColor: 'hsl(35 18% 88%)' }}
    >
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">

        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-14">

          {/* Brand column */}
          <div className="md:col-span-4">
            <FooterLogo />
            <p
              className="font-serif italic mt-5 max-w-xs leading-relaxed text-sm"
              style={{ color: 'hsl(25 10% 42%)' }}
            >
              Transforming visions into timeless spaces — architecture that tells your story.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3 mt-6">
              {[
                {
                  label: 'Instagram',
                  href: IG_URL,
                  icon: (
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                      <circle cx="12" cy="12" r="4"/>
                      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/>
                    </svg>
                  ),
                },
                {
                  label: 'WhatsApp',
                  href: 'https://wa.me/917588735290',
                  icon: (
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
                    </svg>
                  ),
                },
                {
                  label: 'LinkedIn',
                  href: 'https://www.linkedin.com/company/sambhav-architects',
                  icon: (
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>
                    </svg>
                  ),
                },
              ].map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{
                    borderColor: 'hsl(35 18% 84%)',
                    color: 'hsl(25 10% 40%)',
                    backgroundColor: 'transparent',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'hsl(165 40% 28%)';
                    (e.currentTarget as HTMLElement).style.color = 'hsl(165 40% 28%)';
                    (e.currentTarget as HTMLElement).style.backgroundColor = 'hsl(165 40% 28% / 0.08)';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'hsl(35 18% 84%)';
                    (e.currentTarget as HTMLElement).style.color = 'hsl(25 10% 40%)';
                    (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent';
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav groups */}
          {navGroups.map(group => (
            <div key={group.title} className="md:col-span-2">
              <h4
                className="font-serif font-semibold text-sm tracking-wide mb-5"
                style={{ color: 'hsl(25 10% 12%)' }}
              >
                {group.title}
              </h4>
              <ul className="space-y-3">
                {group.links.map(link => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm transition-colors duration-200 hover:text-[hsl(165_40%_28%)] leading-relaxed"
                      style={{ color: 'hsl(25 10% 44%)' }}
                      onMouseEnter={e => { (e.target as HTMLElement).style.color = 'hsl(165 40% 28%)'; }}
                      onMouseLeave={e => { (e.target as HTMLElement).style.color = 'hsl(25 10% 44%)'; }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Address column */}
          <div className="md:col-span-4">
            <h4
              className="font-serif font-semibold text-sm tracking-wide mb-5"
              style={{ color: 'hsl(25 10% 12%)' }}
            >
              Our Atelier
            </h4>
            <address
              className="not-italic text-sm leading-relaxed mb-5"
              style={{ color: 'hsl(25 10% 44%)' }}
            >
              S2, Second Floor, Designers &amp; Co,<br/>
              Business Square, Sharanpur Rd,<br/>
              Near Canada Corner,<br/>
              Nashik, Maharashtra 422002
            </address>
            <a
              href="https://maps.app.goo.gl/AaRsVQPUDrUY9TdD8"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider transition-colors duration-200"
              style={{ color: 'hsl(165 40% 28%)' }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
              </svg>
              Get Directions
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
          style={{ borderColor: 'hsl(35 18% 88%)' }}
        >
          <p className="text-xs" style={{ color: 'hsl(25 10% 52%)' }}>
            &copy; {new Date().getFullYear()} Sambhav Architects Nashik. All rights reserved.
          </p>
          <div className="flex gap-5">
            {['Privacy Policy', 'Terms of Service'].map(label => (
              <a
                key={label}
                href="#"
                className="text-xs transition-colors duration-200"
                style={{ color: 'hsl(25 10% 52%)' }}
                onMouseEnter={e => { (e.target as HTMLElement).style.color = 'hsl(165 40% 28%)'; }}
                onMouseLeave={e => { (e.target as HTMLElement).style.color = 'hsl(25 10% 52%)'; }}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
