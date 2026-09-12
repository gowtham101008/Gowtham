import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { IMAGES } from '@/lib/images';
import { EASE } from '@/lib/anim';

const LINES = [
  { text: 'LEARN TOGETHER.', highlight: false },
  { text: 'BUILD TOGETHER.', highlight: false },
  { text: 'GROW TOGETHER.', highlight: true },
];

export default function Community() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.4, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section
      ref={ref}
      id="community"
      className="relative w-full overflow-hidden bg-ink-soft py-32 md:py-56"
    >
      {/* Abstract background visual with parallax */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0 opacity-15">
        <img
          src={IMAGES.circuitGlow}
          alt="Abstract circuit board with neon glow"
          className="h-full w-full object-cover grayscale"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-soft via-ink-soft/70 to-ink-soft" />
      </motion.div>

      {/* Scroll-driven orange lighting */}
      <motion.div
        style={{ opacity: glowOpacity }}
        className="pointer-events-none absolute bottom-0 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-flame/[0.08] blur-[140px]"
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
