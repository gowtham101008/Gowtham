import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { EASE } from '@/lib/anim';

const LINES = [
  { text: 'CURIOUS MINDS.', highlight: false },
  { text: 'REAL PROJECTS.', highlight: false },
  { text: 'ONE COMMUNITY.', highlight: true },
];

export default function InteractiveStatement() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const glowScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.7, 1.3, 0.7]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section
      ref={ref}
      className="relative w-full overflow-hidden bg-ink-soft py-32 md:py-48"
    >
      {/* Scroll-driven ambient glow */}
      <motion.div
        style={{ scale: glowScale, opacity: glowOpacity }}
        className="pointer-events-none absolute bottom-0 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-flame/[0.07] blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="flex flex-col items-center text-center">
          {LINES.map((line, i) => (
            <div key={i} className="overflow-hidden">
              <motion.h2
                initial={{ opacity: 0, y: 80, filter: 'blur(10px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 1, delay: i * 0.2, ease: EASE }}
                className={`font-display text-5xl font-bold leading-[1] tracking-tight sm:text-7xl md:text-8xl lg:text-9xl ${
                  line.highlight ? 'flame-gradient' : 'text-bone'
                }`}
              >
                {line.text}
              </motion.h2>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
