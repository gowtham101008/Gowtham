import { motion } from 'framer-motion';
import { scrollToSection } from '@/lib/hooks';
import { setCursorVariant } from '@/lib/cursorStore';
import { ArrowUpRight } from 'lucide-react';
import { EASE, staggerParent, staggerChild } from '@/lib/anim';

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'what-we-do', label: 'What We Do' },
  { id: 'events', label: 'Events' },
  { id: 'resources', label: 'Resources' },
  { id: 'contact', label: 'Contact' },
];

const SOCIALS = [
  { name: 'Instagram', url: '#' },
  { name: 'LinkedIn', url: '#' },
];

export default function Footer() {
  return (
    <footer className="relative w-full overflow-hidden bg-ink-soft pt-24 pb-10 md:pt-32">
      {/* Animated orange line at top */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: EASE }}
        className="absolute inset-x-0 top-0 h-px origin-left bg-gradient-to-r from-transparent via-flame to-transparent"
      />

      <motion.div
        variants={staggerParent}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-40px' }}
        className="mx-auto max-w-[1600px] px-6 md:px-12"
      >
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
          {/* Brand */}
          <motion.div variants={staggerChild}>
            <button
              onClick={() => scrollToSection('home')}
              onMouseEnter={() => setCursorVariant('hover', '')}
              onMouseLeave={() => setCursorVariant('default')}
              className="font-display text-3xl font-bold tracking-tight text-bone"
            >
              SCOPE<span className="text-flame">.</span>
            </button>
            <p className="mt-4 font-body text-xs uppercase tracking-ultra text-bone-muted">
              Technology
              <br />
              Community
              <br />
              Innovation
            </p>
          </motion.div>

          {/* Navigation */}
          <motion.div variants={staggerChild}>
            <p className="font-body text-xs uppercase tracking-ultra text-bone-muted">
              Navigate
            </p>
            <div className="mt-6 flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  onMouseEnter={() => setCursorVariant('hover', '')}
                  onMouseLeave={() => setCursorVariant('default')}
                  className="group w-fit font-body text-base text-bone-soft/70 transition-colors duration-300 hover:text-flame"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Social */}
          <motion.div variants={staggerChild}>
            <p className="font-body text-xs uppercase tracking-ultra text-bone-muted">
              Social
            </p>
            <div className="mt-6 flex flex-col gap-3">
              {SOCIALS.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  onMouseEnter={() => setCursorVariant('cta', 'GO')}
                  onMouseLeave={() => setCursorVariant('default')}
                  className="group flex w-fit items-center gap-2 font-body text-base text-bone-soft/70 transition-colors duration-300 hover:text-flame"
                >
                  {social.name}
                  <ArrowUpRight
                    size={14}
                    className="transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Footer statement */}
        <motion.div
          variants={staggerChild}
          className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 md:flex-row md:items-center"
        >
          <p className="font-display text-xl font-semibold tracking-tight text-bone-soft/50 md:text-2xl">
            Built with curiosity.
          </p>
          <p className="font-body text-xs uppercase tracking-wider text-bone-muted">
            © {new Date().getFullYear()} SCOPE Club
          </p>
        </motion.div>
      </motion.div>
    </footer>
  );
}
