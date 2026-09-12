import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import SectionLabel from '@/components/ui/SectionLabel';
import { setCursorVariant } from '@/lib/cursorStore';
import { EASE, staggerParent, staggerChild } from '@/lib/anim';

const RESOURCES = [
  { num: '01', title: 'APP DEVELOPMENT' },
  { num: '02', title: 'PYTHON' },
  { num: '03', title: 'FRONTEND' },
  { num: '04', title: 'BACKEND' },
  { num: '05', title: 'CLOUD' },
  { num: '06', title: 'MORE' },
];

export default function Resources() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section
      id="resources"
      className="relative w-full overflow-hidden bg-ink py-32 md:py-48"
    >
      <div className="pointer-events-none absolute top-1/2 -left-20 h-[400px] w-[400px] rounded-full bg-flame/[0.05] blur-[120px]" />

      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <SectionLabel number="04" label="RESOURCES" />

        <div className="mt-10 max-w-5xl">
          {['LEARN SOMETHING.', 'BUILD SOMETHING.'].map((line, i) => (
            <div key={i} className="overflow-hidden">
              <motion.h2
                initial={{ opacity: 0, y: 60, filter: 'blur(8px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8, delay: i * 0.12, ease: EASE }}
                className={`font-display text-5xl font-bold leading-[1] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl ${
                  i === 1 ? 'flame-gradient' : 'text-bone'
                }`}
              >
                {line}
              </motion.h2>
            </div>
          ))}
        </div>

        {/* Resource list */}
        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-20 flex flex-col"
        >
          {RESOURCES.map((resource, i) => (
            <motion.div
              key={i}
              variants={staggerChild}
              onMouseEnter={() => {
                setHovered(i);
                setCursorVariant('hover', '');
              }}
              onMouseLeave={() => {
                setHovered(null);
                setCursorVariant('default');
              }}
              className="group relative cursor-pointer overflow-hidden border-t border-white/10 py-7 transition-all duration-500 last:border-b md:py-9"
            >
              {/* Background change */}
              <div className="absolute inset-0 bg-white/[0.02] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              {/* Orange line grows */}
              <div className="absolute left-0 top-0 h-full w-1 origin-top scale-y-0 bg-flame transition-transform duration-500 group-hover:scale-y-100" />

              <div className="relative flex items-center justify-between">
                <div className="flex items-baseline gap-4 md:gap-12">
                  <span
                    className={`font-body text-sm font-medium tracking-wider transition-colors duration-500 ${
                      hovered === i ? 'text-flame' : 'text-bone-muted'
                    }`}
                  >
                    {resource.num}
                  </span>
                  <h3
                    className={`font-display text-2xl font-bold tracking-tight transition-all duration-500 sm:text-3xl md:text-4xl lg:text-5xl ${
                      hovered === i ? 'text-flame' : 'text-bone'
                    }`}
                  >
                    {resource.title}
                  </h3>
                </div>
                <ArrowRight
                  size={24}
                  className={`transition-all duration-500 ${
                    hovered === i
                      ? 'translate-x-2 text-flame'
                      : 'text-bone-muted'
                  }`}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
