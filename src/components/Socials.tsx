import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { setCursorVariant } from '@/lib/cursorStore';
import { EASE, staggerParent, staggerChild } from '@/lib/anim';

const SOCIALS = [
  { name: 'INSTAGRAM', url: '#' },
  { name: 'LINKEDIN', url: '#' },
];

export default function Socials() {
  return (
    <section className="relative w-full overflow-hidden bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="flex flex-col items-center gap-12"
        >
          <motion.p
            variants={staggerChild}
            className="font-body text-xs uppercase tracking-ultra text-bone-muted"
          >
            Follow the journey
          </motion.p>

          <div className="flex flex-col items-center gap-8 sm:flex-row sm:gap-16">
            {SOCIALS.map((social, i) => (
              <motion.a
                key={i}
                variants={staggerChild}
                href={social.url}
                onMouseEnter={() => setCursorVariant('cta', 'GO')}
                onMouseLeave={() => setCursorVariant('default')}
                className="group relative flex items-center gap-3"
              >
                <span className="font-display text-3xl font-bold tracking-tight text-bone transition-colors duration-300 group-hover:text-flame md:text-5xl">
                  {social.name}
                </span>
                <ArrowUpRight
                  size={24}
                  className="text-bone-muted transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-flame"
                />
                <span className="absolute -bottom-2 left-0 h-0.5 w-0 bg-flame transition-all duration-400 group-hover:w-full" />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
