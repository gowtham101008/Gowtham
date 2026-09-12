import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { IMAGES } from '@/lib/images';
import { setCursorVariant } from '@/lib/cursorStore';
import { EASE, clipReveal, innerImageScale } from '@/lib/anim';

const GALLERY = [
  {
    src: IMAGES.galleryLarge,
    alt: 'Programming code and design software on dual screens',
    className: 'col-span-12 md:col-span-8 aspect-[16/10]',
    clipDir: 'right' as const,
  },
  {
    src: IMAGES.galleryCircuit,
    alt: 'Black and white close-up of a circuit board',
    className: 'col-span-6 md:col-span-4 aspect-[4/5] md:mt-24',
    clipDir: 'up' as const,
  },
  {
    src: IMAGES.gallerySilhouette,
    alt: 'Silhouette of person working at computers',
    className: 'col-span-6 md:col-span-4 aspect-[4/5]',
    clipDir: 'left' as const,
  },
  {
    src: IMAGES.galleryTeam,
    alt: 'Team of developers working together',
    className: 'col-span-12 md:col-span-5 aspect-[16/10] md:-mt-16',
    clipDir: 'down' as const,
  },
  {
    src: IMAGES.galleryCode,
    alt: 'Close-up of CSS and HTML code on a dark screen',
    className: 'col-span-12 md:col-span-3 aspect-[4/5] md:mt-12',
    clipDir: 'right' as const,
  },
];

export default function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-ink-soft py-24 md:py-40"
    >
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="grid grid-cols-12 gap-4 md:gap-6">
          {GALLERY.map((item, i) => (
            <motion.div
              key={i}
              variants={clipReveal(item.clipDir)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.1, delay: (i % 3) * 0.12, ease: EASE }}
              className={`group relative overflow-hidden rounded-2xl border border-white/8 ${item.className}`}
              onMouseEnter={() => setCursorVariant('image', 'VIEW')}
              onMouseLeave={() => setCursorVariant('default')}
            >
              <motion.img
                variants={innerImageScale}
                src={item.src}
                alt={item.alt}
                style={i % 2 === 0 ? { y: parallaxY } : undefined}
                className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-[1.04] group-hover:grayscale-[0.5]"
                loading="lazy"
              />
              {/* Orange overlay on hover */}
              <div className="pointer-events-none absolute inset-0 bg-flame/[0.12] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              {/* Bottom gradient for depth */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
              {/* Top sheen — sweeps across on reveal */}
              <motion.div
                initial={{ x: '-100%' }}
                whileInView={{ x: '100%' }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.3 + i * 0.1, ease: EASE }}
                className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/[0.04] to-transparent"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
