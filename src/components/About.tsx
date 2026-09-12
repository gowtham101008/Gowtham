import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import SectionLabel from '@/components/ui/SectionLabel';
import { IMAGES } from '@/lib/images';
import { EASE, clipReveal, innerImageScale } from '@/lib/anim';

const WORDS = ['LEARN', 'BUILD', 'COMPETE', 'CREATE'];

export default function About() {
  const [hovered, setHovered] = useState<number | null>(null);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const glowX = useTransform(scrollYProgress, [0, 1], [-30, 60]);

  return (
    <section
      ref={ref}
      id="about"
      className="relative w-full overflow-hidden bg-ink py-32 md:py-48"
    >
      {/* Scroll-driven radial glow */}
      <motion.div
        style={{ x: glowX }}
        className="pointer-events-none absolute top-1/3 -right-20 h-[400px] w-[400px] rounded-full bg-flame/[0.06] blur-[120px]"
      />

      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <SectionLabel number="01" label="INSIDE SCOPE" />

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left — huge typography */}
          <div className="lg:col-span-7">
            {['MORE THAN A CLUB.', 'A PLACE TO BUILD', 'WHAT COMES NEXT.'].map(
              (line, i) => (
                <div key={i} className="overflow-hidden">
                  <motion.h2
                    initial={{ opacity: 0, y: 60, filter: 'blur(8px)' }}
                    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8, delay: i * 0.12, ease: EASE }}
                    className="font-display text-5xl font-bold leading-[1] tracking-tight text-bone sm:text-6xl md:text-7xl lg:text-8xl"
                  >
                    {line}
                  </motion.h2>
                </div>
              )
            )}

            {/* Interactive words */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
              className="mt-14 flex flex-wrap gap-x-8 gap-y-4"
            >
              {WORDS.map((word, i) => (
                <button
                  key={word}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  className="group relative"
                >
                  <span
                    className={`font-display text-2xl font-semibold tracking-tight transition-all duration-400 sm:text-3xl ${
                      hovered === null
                        ? 'text-bone-soft/80'
                        : hovered === i
                        ? 'text-flame scale-105'
                        : 'text-bone-muted/40'
                    }`}
                  >
                    {word}
                  </span>
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 bg-flame transition-all duration-400 ${
                      hovered === i ? 'w-full' : 'w-0'
                    }`}
                  />
                </button>
              ))}
            </motion.div>
          </div>

          {/* Right — description + visual */}
          <div className="lg:col-span-5 lg:pl-8">
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
              className="font-body text-base leading-relaxed text-bone-soft/60 md:text-lg"
            >
              SCOPE is a technology-focused community built around learning by
              doing. Explore technologies, collaborate with others, participate
              in challenges and turn ideas into real projects.
            </motion.p>

            <motion.div
              variants={clipReveal('up')}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 1, delay: 0.5, ease: EASE }}
              className="relative mt-10 aspect-[4/5] w-full overflow-hidden rounded-3xl border border-white/10"
            >
              <motion.img
                variants={innerImageScale}
                style={{ y: imageY }}
                src={IMAGES.aboutPortrait}
                alt="Software engineer working in dimly lit office"
                className="h-full w-full object-cover grayscale"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-flame/[0.08] via-transparent to-transparent" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
