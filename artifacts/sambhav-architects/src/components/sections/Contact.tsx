import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useForm, ValidationError } from '@formspree/react';

const WA_NUMBER = '917588735290';
const WA_DEFAULT_MSG = encodeURIComponent(
  "Hello Sambhav Architects! 👋 I'm interested in discussing my project with you. Could we schedule a consultation?"
);

function buildWaMsg(name: string, service: string, budget: string) {
  const parts = ["Hello Sambhav Architects! 👋 I just submitted an inquiry through your website."];
  if (name) parts.push(`My name is ${name}.`);
  if (service) parts.push(`I'm looking for: ${service}.`);
  if (budget) parts.push(`Estimated budget: ${budget}.`);
  parts.push("Looking forward to hearing from you!");
  return encodeURIComponent(parts.join('\n'));
}

const services = [
  'Residential Architecture',
  'Commercial Architecture',
  'Interior Design',
  'Space Planning',
  'Sustainable Design',
  'Modern Elevation Design',
  'Renovation & Remodeling',
  '3D Visualization',
  'Turnkey Consultation',
];

const budgets = ['Under ₹25L', '₹25L – ₹50L', '₹50L – ₹1Cr', 'Above ₹1Cr', 'Discuss Later'];

function FloatingInput({
  label, type = 'text', placeholder = '', testId, name, onChange,
}: {
  label: string; type?: string; placeholder?: string; testId?: string; name: string; onChange?: (v: string) => void;
}) {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState('');
  const active = focused || value.length > 0;

  return (
    <div className="relative pt-5">
      <motion.label
        animate={{ y: active ? -22 : 0, scale: active ? 0.78 : 1, color: focused ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))' }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="absolute left-0 top-5 text-sm font-medium origin-left pointer-events-none"
        style={{ color: 'hsl(var(--muted-foreground))' }}
      >
        {label}
      </motion.label>
      <input
        type={type}
        name={name}
        placeholder={focused ? placeholder : ''}
        value={value}
        onChange={e => { setValue(e.target.value); onChange?.(e.target.value); }}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        data-testid={testId}
        className="w-full bg-transparent border-0 border-b-2 border-[hsl(var(--border))] py-3 text-[hsl(var(--foreground))] text-sm focus:outline-none transition-colors duration-200 placeholder:text-[hsl(var(--muted-foreground)/0.5)]"
        style={{ borderBottomColor: focused ? 'hsl(var(--primary))' : 'hsl(var(--border))' }}
      />
    </div>
  );
}

function AnimatedSelect({ label, options, testId, name, onChange }: { label: string; options: string[]; testId?: string; name: string; onChange?: (v: string) => void; }) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState('');
  const ref = useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div className="relative pt-5" ref={ref}>
      <input type="hidden" name={name} value={selected} />
      <motion.label
        animate={{ y: selected || open ? -22 : 0, scale: selected || open ? 0.78 : 1, color: open ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))' }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="absolute left-0 top-5 text-sm font-medium origin-left pointer-events-none"
        style={{ color: 'hsl(var(--muted-foreground))' }}
      >
        {label}
      </motion.label>
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        data-testid={testId}
        className="w-full bg-transparent border-0 border-b-2 py-3 text-sm text-left flex items-center justify-between transition-colors duration-200 focus:outline-none"
        style={{ borderBottomColor: open ? 'hsl(var(--primary))' : 'hsl(var(--border))' }}
      >
        <span className={selected ? 'text-[hsl(var(--foreground))]' : 'text-transparent'}>
          {selected || 'placeholder'}
        </span>
        <motion.svg animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--muted-foreground))" strokeWidth="2">
          <path d="M6 9l6 6 6-6"/>
        </motion.svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scaleY: 0.92 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -8, scaleY: 0.92 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            style={{ transformOrigin: 'top', backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
            className="absolute z-50 top-full left-0 right-0 mt-1 border rounded-xl shadow-2xl overflow-hidden"
          >
            {options.map((opt, i) => (
              <motion.button
                key={opt} type="button"
                initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03, duration: 0.2 }}
                onClick={() => { setSelected(opt); setOpen(false); onChange?.(opt); }}
                className="w-full text-left px-5 py-3 text-sm transition-colors duration-150"
                style={{ color: selected === opt ? 'hsl(var(--primary))' : 'hsl(var(--foreground))', backgroundColor: selected === opt ? 'hsl(var(--primary) / 0.08)' : 'transparent' }}
                onMouseEnter={e => { (e.target as HTMLElement).style.backgroundColor = 'hsl(var(--primary) / 0.06)'; }}
                onMouseLeave={e => { (e.target as HTMLElement).style.backgroundColor = selected === opt ? 'hsl(var(--primary) / 0.08)' : 'transparent'; }}
              >
                <span className="flex items-center justify-between">
                  {opt}
                  {selected === opt && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--primary))" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  )}
                </span>
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function BudgetSelector({ name, onChange }: { name: string; onChange?: (v: string) => void; }) {
  const [selected, setSelected] = useState('');
  return (
    <div className="pt-5">
      <input type="hidden" name={name} value={selected} />
      <p className="text-[0.68rem] uppercase tracking-[0.18em] text-[hsl(var(--muted-foreground))] font-medium mb-3">Estimated Budget</p>
      <div className="flex flex-wrap gap-2">
        {budgets.map(b => (
          <button
            key={b} type="button"
            onClick={() => { setSelected(b); onChange?.(b); }}
            className="px-4 py-2 text-xs font-medium rounded-full border transition-all duration-200"
            style={{ borderColor: selected === b ? 'hsl(var(--primary))' : 'hsl(var(--border))', backgroundColor: selected === b ? 'hsl(var(--primary))' : 'transparent', color: selected === b ? 'white' : 'hsl(var(--muted-foreground))' }}
            data-testid={`budget-${b}`}
          >
            {b}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });
  const [state, handleSubmit] = useForm('maqvkolw');

  const [submittedName, setSubmittedName] = useState('');
  const [submittedService, setSubmittedService] = useState('');
  const [submittedBudget, setSubmittedBudget] = useState('');

  const nameRef = useRef('');
  const serviceRef = useRef('');
  const budgetRef = useRef('');

  const wrappedSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    setSubmittedName(nameRef.current);
    setSubmittedService(serviceRef.current);
    setSubmittedBudget(budgetRef.current);
    handleSubmit(e);
  };

  const successWaMsg = buildWaMsg(submittedName, submittedService, submittedBudget);

  return (
    <section id="contact" className="py-16 md:py-32 relative overflow-hidden" style={{ backgroundColor: 'hsl(var(--background))' }} ref={ref}>
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-30 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at top right, hsl(var(--primary) / 0.12) 0%, transparent 70%)' }}
      />

      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2"
          >
            <span className="text-[hsl(var(--primary))] tracking-[0.25em] uppercase text-xs font-semibold mb-4 block">Get In Touch</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[hsl(var(--foreground))] mb-6 leading-tight">
              Let's Build<br/>
              <span className="italic font-normal text-[hsl(var(--primary))]">Something</span>
              <br/>Remarkable.
            </h2>
            <p className="text-[hsl(var(--muted-foreground))] mb-10 leading-relaxed">
              Every great space begins with a conversation. Tell us about your vision and we'll show you what's possible.
            </p>

            <div className="space-y-7">
              {[
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                    </svg>
                  ),
                  label: 'Our Atelier',
                  value: 'S2, Second Floor, Designers & Co,\nBusiness Square, Sharanpur Rd,\nNear Canada Corner, Nashik 422002',
                },
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.11 12 19.79 19.79 0 0 1 1.04 3.36 2 2 0 0 1 3 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                  ),
                  label: 'Call or WhatsApp',
                  value: '+91 75887 35290',
                },
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                    </svg>
                  ),
                  label: 'Working Hours',
                  value: 'Open Daily · Closes 7:30 PM',
                },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-[hsl(var(--primary))]"
                    style={{ backgroundColor: 'hsl(var(--primary) / 0.1)' }}>
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-[hsl(var(--foreground))] text-xs font-semibold uppercase tracking-widest mb-1">{item.label}</p>
                    <p className="text-[hsl(var(--muted-foreground))] text-sm leading-relaxed whitespace-pre-line">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Google Maps embed */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="mt-10 rounded-2xl overflow-hidden border"
              style={{ borderColor: 'hsl(var(--border))', boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}
            >
              <iframe
                title="Sambhav Architects Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3749.3!2d73.7666345!3d20.0005465!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddeb041e85796f%3A0xfd902543cc87bfde!2sSambhav%20Architects%20Nashik!5e0!3m2!1sen!2sin!4v1715000000000!5m2!1sen!2sin"
                width="100%" height="220"
                style={{ border: 0, display: 'block' }}
                allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="px-4 py-3 flex items-center justify-between" style={{ backgroundColor: 'hsl(var(--card))', borderTop: '1px solid hsl(var(--border))' }}>
                <p className="text-xs font-medium" style={{ color: 'hsl(var(--muted-foreground))' }}>
                  S2, Business Square, Sharanpur Rd, Nashik
                </p>
                <a
                  href="https://maps.google.com/?q=Business+Square+Sharanpur+Road+Canada+Corner+Nashik+Maharashtra+422002"
                  target="_blank" rel="noreferrer"
                  className="text-[10px] font-semibold uppercase tracking-wider flex items-center gap-1 transition-opacity hover:opacity-70"
                  style={{ color: 'hsl(var(--primary))' }}
                >
                  Get Directions
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </a>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="p-8 md:p-10 rounded-2xl border shadow-xl"
              style={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}>

              <AnimatePresence mode="wait">
                {state.succeeded ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center"
                  >
                    <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                      style={{ backgroundColor: 'hsl(var(--primary) / 0.12)' }}>
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--primary))" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    </div>
                    <h3 className="text-2xl font-serif font-semibold text-[hsl(var(--foreground))] mb-3">Message Received</h3>
                    <p className="text-[hsl(var(--muted-foreground))] mb-8">
                      We'll be in touch within 24 hours. Looking forward to working together.
                    </p>
                    <a
                      href={`https://wa.me/${WA_NUMBER}?text=${successWaMsg}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-3 px-6 py-3.5 rounded-xl font-semibold text-sm text-white transition-all duration-200 hover:opacity-90 hover:scale-[1.02] active:scale-[0.98]"
                      style={{ backgroundColor: '#25D366' }}
                    >
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
                      </svg>
                      Continue on WhatsApp
                    </a>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-2"
                    onSubmit={wrappedSubmit}
                  >
                    <div className="mb-6">
                      <h3 className="text-2xl font-serif font-semibold text-[hsl(var(--foreground))]">Send an Inquiry</h3>
                      <p className="text-[hsl(var(--muted-foreground))] text-sm mt-1">Fill in the details and we'll respond promptly.</p>
                    </div>

                    {state.errors && state.errors.length > 0 && (
                      <div className="mb-4 px-4 py-3 rounded-xl text-sm text-red-600 bg-red-50 border border-red-200">
                        Something went wrong. Please try again or call us directly.
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
                      <FloatingInput label="Full Name" placeholder="Rahul Deshmukh" testId="input-name" name="name" onChange={v => { nameRef.current = v; }} />
                      <FloatingInput label="Phone Number" type="tel" placeholder="+91 98765 43210" testId="input-phone" name="phone" />
                    </div>

                    <FloatingInput label="Email Address" type="email" placeholder="you@example.com" testId="input-email" name="email" />
                    <ValidationError field="email" prefix="Email" errors={state.errors} className="text-xs text-red-500 mt-1" />

                    <AnimatedSelect label="Service Required" options={services} testId="select-service" name="service" onChange={v => { serviceRef.current = v; }} />
                    <AnimatedSelect label="Project Type" options={['New Construction', 'Renovation', 'Interior Only', 'Consultation', 'Other']} testId="select-project-type" name="project_type" />

                    <BudgetSelector name="budget" onChange={v => { budgetRef.current = v; }} />

                    <div className="relative pt-5">
                      <label className="text-[0.68rem] uppercase tracking-[0.18em] text-[hsl(var(--muted-foreground))] font-medium">Your Message</label>
                      <textarea
                        rows={3} name="message" data-testid="input-message"
                        className="w-full mt-2 bg-transparent border-0 border-b-2 border-[hsl(var(--border))] py-3 text-[hsl(var(--foreground))] text-sm focus:outline-none resize-none placeholder:text-[hsl(var(--muted-foreground))/0.5] transition-colors duration-200"
                        placeholder="Tell us about your dream project..."
                        onFocus={e => { e.target.style.borderBottomColor = 'hsl(var(--primary))'; }}
                        onBlur={e => { e.target.style.borderBottomColor = 'hsl(var(--border))'; }}
                      />
                      <ValidationError field="message" prefix="Message" errors={state.errors} className="text-xs text-red-500 mt-1" />
                    </div>

                    <div className="pt-6">
                      <motion.button
                        type="submit"
                        disabled={state.submitting}
                        data-testid="button-submit"
                        whileHover={{ scale: state.submitting ? 1 : 1.01 }}
                        whileTap={{ scale: state.submitting ? 1 : 0.98 }}
                        className="w-full py-4 rounded-xl font-semibold text-sm uppercase tracking-[0.15em] text-white relative overflow-hidden group disabled:opacity-60 disabled:cursor-not-allowed"
                        style={{ background: 'linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--primary) / 0.75) 100%)' }}
                      >
                        <span className="relative z-10 flex items-center justify-center gap-2">
                          {state.submitting ? 'Sending…' : 'Submit Inquiry'}
                          {!state.submitting && (
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                              <path d="M5 12h14M12 5l7 7-7 7"/>
                            </svg>
                          )}
                        </span>
                        <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </motion.button>
                      <p className="text-center text-[hsl(var(--muted-foreground))] text-xs mt-4">
                        Or call directly:{' '}
                        <a href="tel:+917588735290" className="text-[hsl(var(--primary))] font-medium hover:underline">
                          +91 75887 35290
                        </a>
                      </p>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating WhatsApp button with pre-filled message */}
      <a
        href={`https://wa.me/${WA_NUMBER}?text=${WA_DEFAULT_MSG}`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-8 right-8 z-50 w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform cursor-pointer"
        aria-label="Chat on WhatsApp"
        data-testid="button-whatsapp"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-60" />
        <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" className="relative z-10">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
        </svg>
      </a>
    </section>
  );
}
