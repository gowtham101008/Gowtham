import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import { useScrollDirection, useActiveSection, scrollToSection } from '@/lib/hooks';
import { setCursorVariant } from '@/lib/cursorStore';

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'what-we-do', label: 'What We Do' },
  { id: 'events', label: 'Events' },
  { id: 'resources', label: 'Resources' },
  { id: 'contact', label: 'Contact' },
];

const SECTION_IDS = ['home', 'about', 'what-we-do', 'events', 'resources', 'contact'];

export default function Navbar() {
  const { scrolled } = useScrollDirection();
  const active = useActiveSection(SECTION_IDS);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Scroll progress bar
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    damping: 30,
    stiffness: 200,
    mass: 0.3,
  });

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNav = (id: string) => {
    setMobileOpen(false);
    setTimeout(() => scrollToSection(id), 100);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-white/10 bg-ink/80 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-5 md:px-12 md:py-6">
          {/* Logo */}
          <button
            onClick={() => handleNav('home')}
            onMouseEnter={() => setCursorVariant('hover', '')}
            onMouseLeave={() => setCursorVariant('default')}
            className="group relative flex items-center"
            aria-label="SCOPE Club home"
          >
            <span className="font-display text-2xl font-bold tracking-tight text-bone transition-colors duration-300 group-hover:text-flame">
              SCOPE
            </span>
            <span className="ml-1 mt-1 h-1.5 w-1.5 rounded-full bg-flame transition-transform duration-300 group-hover:scale-150" />
          </button>

          {/* Desktop nav */}
          <div className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNav(link.id)}
                onMouseEnter={() => setCursorVariant('hover', '')}
                onMouseLeave={() => setCursorVariant('default')}
                className="group relative font-body text-sm font-medium tracking-wide text-bone-soft/70 transition-colors duration-300 hover:text-bone"
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-px bg-flame transition-all duration-300 ${
                    active === link.id ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </button>
            ))}
          </div>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => handleNav('contact')}
              onMouseEnter={() => setCursorVariant('cta', 'GO')}
              onMouseLeave={() => setCursorVariant('default')}
              className="group hidden items-center gap-2 rounded-full bg-flame px-5 py-2.5 font-body text-sm font-semibold text-ink transition-all duration-300 hover:bg-flame-bright hover:shadow-[0_0_25px_rgba(255,90,0,0.4)] active:scale-95 sm:flex"
            >
              JOIN
              <ArrowRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(true)}
              className="flex items-center justify-center rounded-full border border-white/15 p-2.5 text-bone transition-colors hover:border-flame hover:text-flame lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </nav>

        {/* Scroll progress bar */}
        <motion.div
          style={{ scaleX: progressScale }}
          className="absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-flame to-flame-light"
        />
      </motion.header>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[100] flex flex-col bg-ink lg:hidden"
          >
            {/* Ambient glow */}
            <div className="pointer-events-none absolute top-1/4 left-1/2 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-flame/10 blur-[120px]" />

            <div className="relative flex items-center justify-between px-6 py-5">
              <span className="font-display text-2xl font-bold text-bone">
                SCOPE
                <span className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-flame align-middle" />
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center rounded-full border border-white/15 p-2.5 text-bone transition-colors hover:border-flame hover:text-flame"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            <div className="relative flex flex-1 flex-col justify-center px-6">
              {NAV_LINKS.map((link, i) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{
                    duration: 0.6,
                    delay: 0.1 + i * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onClick={() => handleNav(link.id)}
                  className="group flex items-center justify-between border-b border-white/10 py-6 text-left"
                >
                  <span className="font-display text-4xl font-bold text-bone transition-colors duration-300 group-hover:text-flame sm:text-5xl">
                    {link.label}
                  </span>
                  <ArrowRight
                    size={24}
                    className="text-bone-dim transition-all duration-300 group-hover:translate-x-2 group-hover:text-flame"
                  />
                </motion.button>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="relative px-6 pb-10"
            >
              <p className="font-body text-xs uppercase tracking-ultra text-bone-muted">
                Technology • Community • Innovation
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
