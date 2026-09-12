import { useState, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, Plus, Minus } from 'lucide-react';
import SectionLabel from '@/components/ui/SectionLabel';
import { IMAGES } from '@/lib/images';
import { setCursorVariant } from '@/lib/cursorStore';

const EVENTS = [
  {
    num: 'EVENT 01',
    label: '01',
    name: 'ZENITH',
    category: 'Flagship Hackathon',
    desc: 'Our flagship event where ideas become reality. Build, collaborate and push boundaries in a high-energy environment.',
    image: IMAGES.eventZenith,
  },
  {
    num: 'EVENT 02',
    label: '02',
    name: 'AWS CLOUD TREK',
    category: 'Cloud Workshop Series',
    desc: 'A journey through cloud computing. Learn, experiment and build with modern cloud technologies and tools.',
    image: IMAGES.eventCloudTrek,
  },
  {
    num: 'EVENT 03',
    label: '03',
    name: "TODAY'S WORKSHOP",
    category: 'Hands-on Session',
    desc: 'Practical, project-driven workshops covering the latest in development, tools and technologies.',
    image: IMAGES.eventWorkshop,
  },
];

const ease = [0.16, 1, 0.3, 1] as const;

export default function Events() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [expanded, setExpanded] = useState<number | null>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // --- Cursor tracking (pixels relative to container) ---
  const mouseX = useMotionValue(400);
  const mouseY = useMotionValue(250);

  // Spring for the floating image — moderate lag
  const imgSpring = { damping: 28, stiffness: 220, mass: 0.5 };
  const smoothX = useSpring(mouseX, imgSpring);
  const smoothY = useSpring(mouseY, imgSpring);

  // Spring for the trailing glow — more lag for a comet-tail effect
  const glowSpring = { damping: 45, stiffness: 90, mass: 1.5 };
  const glowX = useSpring(mouseX, glowSpring);
  const glowY = useSpring(mouseY, glowSpring);

  // Subtle rotation from cursor movement direction (delta between raw & spring)
  const rotate = useTransform([mouseX, smoothX], ([raw, smooth]: number[]) => {
    const delta = raw - smooth;
    return Math.max(-3.5, Math.min(3.5, delta * 0.022));
  });

  // Inner-image parallax — the photo shifts slightly more than the frame
  const innerX = useTransform([mouseX, smoothX], ([raw, smooth]: number[]) => {
    const delta = raw - smooth;
    return Math.max(-22, Math.min(22, delta * 0.14));
  });
  const innerY = useTransform([mouseY, smoothY], ([raw, smooth]: number[]) => {
    const delta = raw - smooth;
    return Math.max(-18, Math.min(18, delta * 0.11));
  });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <section
      id="events"
      className="relative w-full overflow-hidden bg-ink py-32 md:py-48"
    >
      {/* Section ambient glow */}
      <div className="pointer-events-none absolute top-1/3 right-0 h-[450px] w-[450px] rounded-full bg-flame/[0.05] blur-[140px]" />

      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <SectionLabel number="03" label="EVENTS" />

        {/* Headline */}
        <div className="mt-10 max-w-5xl">
          {['MOMENTS THAT', 'MOVE US', 'FORWARD.'].map((line, i) => (
            <div key={i} className="overflow-hidden">
              <motion.h2
                initial={{ opacity: 0, y: 60, filter: 'blur(8px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8, delay: i * 0.12, ease }}
                className={`font-display text-5xl font-bold leading-[1] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl ${
                  i === 1 ? 'flame-gradient' : 'text-bone'
                }`}
              >
                {line}
              </motion.h2>
            </div>
          ))}
        </div>

        {/* === Event rows + floating image === */}
        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          className="relative mt-20 flex flex-col"
        >
          {/* --- Trailing glow (desktop, independent spring) --- */}
          <motion.div
            style={{ x: glowX, y: glowY }}
            className="pointer-events-none absolute left-0 top-0 z-10 hidden lg:block"
          >
            <div className="-translate-x-1/2 -translate-y-1/2">
              <motion.div
                animate={{
                  opacity: hovered !== null ? 1 : 0,
                  scale: hovered !== null ? 1 : 0.8,
                }}
                transition={{ duration: 0.6, ease }}
                className="h-[360px] w-[300px] rounded-full bg-flame/25 blur-[80px]"
              />
            </div>
          </motion.div>

          {/* --- Floating image (desktop, follows cursor) --- */}
          <motion.div
            style={{ x: smoothX, y: smoothY }}
            className="pointer-events-none absolute left-0 top-0 z-20 hidden lg:block"
          >
            <div className="-translate-x-1/2 -translate-y-1/2">
              <motion.div
                animate={{
                  opacity: hovered !== null ? 1 : 0,
                  scale: hovered !== null ? 1 : 0.88,
                }}
                transition={{ duration: 0.45, ease }}
                style={{ rotate }}
                className="relative aspect-[3/4] w-72 overflow-hidden rounded-2xl border border-white/10 will-change-transform"
              >
                {/* Crossfading images — all mounted, opacity-toggled */}
                {EVENTS.map((event, i) => (
                  <motion.img
                    key={i}
                    src={event.image}
                    alt={event.name}
                    animate={{ opacity: hovered === i ? 1 : 0 }}
                    transition={{ duration: 0.5, ease }}
                    style={{
                      x: innerX,
                      y: innerY,
                      scale: 1.15,
                      filter: 'grayscale(0.65) contrast(1.15) brightness(0.85)',
                    }}
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                  />
                ))}

                {/* Gradients for depth + orange lighting */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-flame/[0.14] via-transparent to-transparent" />

                {/* Inner border highlight */}
                <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/[0.06]" />

                {/* Event name overlay — crossfades */}
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <AnimatePresence mode="wait">
                    {hovered !== null && (
                      <motion.div
                        key={hovered}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.3, ease }}
                      >
                        <span className="font-body text-[10px] uppercase tracking-wider text-flame">
                          {EVENTS[hovered].category}
                        </span>
                        <p className="mt-1 font-display text-lg font-bold tracking-tight text-bone">
                          {EVENTS[hovered].name}
                        </p>
                        <div className="mt-2 h-px w-8 bg-flame/50" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* === Event rows === */}
          {EVENTS.map((event, i) => (
            <div key={i}>
              {/* ── Desktop row ── */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: i * 0.1, ease }}
                onMouseEnter={() => {
                  setHovered(i);
                  setCursorVariant('image', 'EXPLORE');
                }}
                onMouseLeave={() => {
                  setHovered(null);
                  setCursorVariant('default');
                }}
                className="group relative hidden cursor-pointer items-center justify-between border-t border-white/10 py-10 transition-colors duration-500 last:border-b md:flex"
              >
                {/* Hover background gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-flame/[0.04] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Orange line — grows from top */}
                <div className="absolute left-0 top-0 h-full w-1 origin-top scale-y-0 bg-flame transition-transform duration-500 group-hover:scale-y-100" />

                {/* Ghost number watermark */}
                <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 select-none font-display text-[130px] font-bold leading-none text-white/[0.015] transition-colors duration-700 group-hover:text-flame/[0.06]">
                  {event.label}
                </span>

                {/* Left: number + title + description */}
                <div className="relative flex items-baseline gap-6 md:gap-12">
                  <span
                    className={`font-body text-sm font-medium tracking-wider transition-colors duration-500 ${
                      hovered === i ? 'text-flame' : 'text-bone-muted'
                    }`}
                  >
                    {event.num}
                  </span>
                  <div className="flex flex-col">
                    <h3
                      className={`font-display text-4xl font-bold tracking-tight transition-all duration-500 lg:text-6xl ${
                        hovered === i ? 'text-flame' : 'text-bone'
                      }`}
                    >
                      {event.name}
                    </h3>
                    {/* Description — fades in on hover */}
                    <p
                      className={`mt-2 max-w-sm font-body text-sm leading-relaxed text-bone-soft/50 transition-all duration-500 ${
                        hovered === i
                          ? 'translate-y-0 opacity-100'
                          : '-translate-y-1 opacity-0'
                      }`}
                    >
                      {event.desc}
                    </p>
                  </div>
                </div>

                {/* Right: category + arrow */}
                <div className="relative z-10 flex items-center gap-8 md:gap-12">
                  <span
                    className={`font-body text-sm transition-colors duration-500 ${
                      hovered === i ? 'text-flame/70' : 'text-bone-soft/40'
                    }`}
                  >
                    {event.category}
                  </span>
                  <ArrowUpRight
                    size={28}
                    className={`transition-all duration-500 ${
                      hovered === i
                        ? '-translate-x-0.5 -translate-y-0.5 text-flame'
                        : 'text-bone-muted'
                    }`}
                  />
                </div>
              </motion.div>

              {/* ── Mobile expandable row ── */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="border-t border-white/10 py-6 last:border-b md:hidden"
              >
                <button
                  onClick={() => setExpanded(expanded === i ? null : i)}
                  className="flex w-full items-center justify-between"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-body text-[10px] font-medium uppercase tracking-wider text-bone-muted">
                      {event.num}
                    </span>
                    <h3
                      className={`font-display text-2xl font-bold tracking-tight transition-colors ${
                        expanded === i ? 'text-flame' : 'text-bone'
                      }`}
                    >
                      {event.name}
                    </h3>
                  </div>
                  {expanded === i ? (
                    <Minus size={20} className="text-flame" />
                  ) : (
                    <Plus size={20} className="text-bone-muted" />
                  )}
                </button>

                <AnimatePresence>
                  {expanded === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease }}
                      className="overflow-hidden"
                    >
                      <p className="mt-4 font-body text-sm leading-relaxed text-bone-soft/60">
                        {event.desc}
                      </p>
                      <span className="mt-3 block font-body text-xs uppercase tracking-wider text-flame">
                        {event.category}
                      </span>
                      <motion.div
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.1, ease }}
                        className="relative mt-4 aspect-[16/10] overflow-hidden rounded-xl"
                      >
                        <img
                          src={event.image}
                          alt={event.name}
                          className="h-full w-full object-cover"
                          style={{
                            filter:
                              'grayscale(0.65) contrast(1.15) brightness(0.85)',
                          }}
                          loading="lazy"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-flame/[0.15] via-transparent to-transparent" />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
