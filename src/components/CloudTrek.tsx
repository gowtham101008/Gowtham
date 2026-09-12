import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { IMAGES } from '@/lib/images';
import { EASE } from '@/lib/anim';

export default function CloudTrek() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const textY = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const glowScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.2, 0.8]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  const lines = ['AWS', 'CLOUD', 'TREK'];
  const subLines = ['LEARN.', 'EXPERIMENT.', 'BUILD.'];

  return (
    <section
      ref={ref}
      className="relative w-full overflow-hidden bg-ink-soft py-32 md:py-56"
    >
      {/* Background image with parallax */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0">
        <img
          src={IMAGES.cloudTrekBg}
          alt="Server rack with blue lighting"
          className="h-full w-full object-cover opacity-20 grayscale"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/80 to-ink" />
      </motion.div>

      {/* Orange ambient glow — scroll-driven */}
      <motion.div
        style={{ scale: glowScale, opacity: glowOpacity }}
        className="pointer-events-none absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-flame/[0.12] blur-[160px]"
      />

      {/* Floating tech elements */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-1/4 right-[10%] hidden h-px w-32 bg-gradient-to-r from-transparent via-flame/40 to-transparent lg:block"
      />
      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-1/4 left-[8%] hidden h-px w-40 bg-gradient-to-r from-transparent via-flame/30 to-transparent lg:block"
      />

      {/* Subtle particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="pointer-events-none absolute h-1 w-1 rounded-full bg-flame/30"
          style={{
            top: `${15 + i * 7}%`,
            left: `${5 + ((i * 37) % 90)}%`,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 3 + (i % 3),
            repeat: Infinity,
            delay: i * 0.5,
          }}
        />
      ))}

      <div className="relative z-10 mx-auto flex max-w-[1600px] flex-col items-center px-6 text-center md:px-12">
        <motion.div style={{ y: textY }} className="flex flex-col items-center">
          {lines.map((line, i) => (
            <div key={i} className="overflow-hidden">
              <motion.h2
                initial={{ opacity: 0, y: 80, filter: 'blur(10px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 1, delay: i * 0.15, ease: EASE }}
                className={`font-display text-6xl font-bold leading-[0.9] tracking-tight sm:text-8xl md:text-9xl lg:text-[12rem] ${
                  i === 1 ? 'flame-gradient' : 'text-bone'
                }`}
              >
                {line}
              </motion.h2>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4 md:gap-8"
        >
          {subLines.map((line, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, filter: 'blur(0px)' }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.7 + i * 0.15, ease: EASE }}
              className="font-display text-xl font-semibold tracking-wide text-bone-soft/70 md:text-3xl"
            >
              {line}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
