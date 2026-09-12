import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import SectionLabel from '@/components/ui/SectionLabel';
import { setCursorVariant } from '@/lib/cursorStore';
import { scrollToSection } from '@/lib/hooks';
import { EASE, staggerParent, staggerChild } from '@/lib/anim';

const ROWS = [
  {
    num: '01',
    title: 'HACKATHONS',
    desc: 'Turn ambitious ideas into working solutions.',
  },
  {
    num: '02',
    title: 'CODING CONTESTS',
    desc: 'Challenge your problem-solving skills and compete with fellow developers.',
  },
  {
    num: '03',
    title: 'PROJECTS',
    desc: 'Build real-world projects and learn by doing.',
  },
];

export default function WhatWeDo() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section
      id="what-we-do"
      className="relative w-full overflow-hidden bg-ink py-32 md:py-48"
    >
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <SectionLabel number="02" label="WHAT WE DO" />

        <div className="mt-10 max-w-5xl">
          {['THINGS GET', 'INTERESTING', 'WHEN WE START', 'BUILDING.'].map(
            (line, i) => (
              <div key={i} className="overflow-hidden">
                <motion.h2
                  initial={{ opacity: 0, y: 60, filter: 'blur(8px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.8, delay: i * 0.1, ease: EASE }}
                  className="font-display text-4xl font-bold leading-[1] tracking-tight text-bone sm:text-5xl md:text-6xl lg:text-7xl"
                >
                  {line}
                </motion.h2>
              </div>
            )
          )}
        </div>

        {/* Editorial rows */}
        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-20 flex flex-col"
        >
          {ROWS.map((row, i) => (
            <motion.div
              key={row.num}
              variants={staggerChild}
              onMouseEnter={() => {
                setHovered(i);
                setCursorVariant('hover', '');
              }}
              onMouseLeave={() => {
                setHovered(null);
                setCursorVariant('default');
              }}
              onClick={() => scrollToSection('events')}
              className="group relative cursor-pointer overflow-hidden border-t border-white/10 py-10 transition-colors duration-500 last:border-b md:py-14"
            >
              {/* Background hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-flame/[0.04] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              {/* Orange line left */}
              <div className="absolute left-0 top-0 h-full w-1 origin-top scale-y-0 bg-flame transition-transform duration-500 group-hover:scale-y-100" />

              <div className="relative flex items-center justify-between gap-6">
                <div className="flex items-baseline gap-6 md:gap-16">
                  <span
                    className={`font-body text-sm font-medium tracking-wider transition-colors duration-500 ${
                      hovered === i ? 'text-flame' : 'text-bone-muted'
                    }`}
                  >
                    {row.num}
                  </span>
                  <div className="flex flex-col">
                    <h3
                      className={`font-display text-3xl font-bold tracking-tight transition-all duration-500 sm:text-4xl md:text-5xl lg:text-6xl ${
                        hovered === i ? 'text-flame' : 'text-bone'
                      }`}
                    >
                      {row.title}
                    </h3>
                    <p className="mt-3 max-w-md font-body text-sm text-bone-soft/50 md:text-base">
                      {row.desc}
                    </p>
                  </div>
                </div>

                <ArrowRight
                  size={28}
                  className={`shrink-0 transition-all duration-500 ${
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
