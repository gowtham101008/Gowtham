import { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  MotionValue,
} from 'framer-motion';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { setCursorVariant } from '@/lib/cursorStore';
import { scrollToSection } from '@/lib/hooks';

const HERO_IMG =
  'https://images.pexels.com/photos/33349204/pexels-photo-33349204.jpeg?auto=compress&cs=tinysrgb&w=1600';

const HERO_IMG_SECONDARY =
  'https://images.pexels.com/photos/6424587/pexels-photo-6424587.jpeg?auto=compress&cs=tinysrgb&w=900';

const FLOATING_CARDS = [
  { num: '01', label: 'LEARN', pos: { top: '22%', left: '54%' } },
  { num: '02', label: 'BUILD', pos: { top: '16%', right: '6%' } },
  { num: '03', label: 'COMPETE', pos: { bottom: '30%', left: '57%' } },
  { num: '04', label: 'CREATE', pos: { bottom: '18%', right: '12%' } },
] as const;

const headlineLines = [
  { text: 'BUILD.', color: 'text-bone' },
  { text: 'CREATE.', color: 'flame-gradient' },
  { text: 'INNOVATE.', color: 'text-bone' },
];

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  // Scroll parallax
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const stripY = useTransform(scrollYProgress, [0, 0.3], [0, -30]);
  const stripOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);

  // Mouse parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { damping: 40, stiffness: 200, mass: 0.5 });
  const smoothY = useSpring(mouseY, { damping: 40, stiffness: 200, mass: 0.5 });

  const imgParX = useTransform(smoothX, [-0.5, 0.5], [-20, 20]);
  const imgParY = useTransform(smoothY, [-0.5, 0.5], [-15, 15]);
  const glowParX = useTransform(smoothX, [-0.5, 0.5], [-40, 40]);
  const glowParY = useTransform(smoothY, [-0.5, 0.5], [-30, 30]);
  const cardParX = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const cardParY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { innerWidth, innerHeight } = window;
    mouseX.set((e.clientX - innerWidth / 2) / innerWidth);
    mouseY.set((e.clientY - innerHeight / 2) / innerHeight);
  };

  return (
    <section
      ref={ref}
      id="home"
      onMouseMove={handleMouseMove}
      className="relative h-screen min-h-[700px] w-full overflow-hidden bg-ink"
    >
      {/* === LAYER 1: Full-bleed background image (right side, bleeds off) === */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0"
      >
        {/* Image positioned to cover right 60%, bleed off edge */}
        <motion.div
          style={{ x: imgParX, y: imgParY }}
          className="absolute right-0 top-0 h-full w-[65%] lg:w-[58%]"
        >
          <img
            src={HERO_IMG}
            alt="Programmer workspace with illuminated keyboards and code screens"
            className="h-full w-full object-cover"
            style={{ filter: 'grayscale(0.7) contrast(1.1) brightness(0.6)' }}
            loading="eager"
          />
        </motion.div>

        {/* Left-to-right gradient: solid black on left fading to transparent */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/20 md:via-ink/70 md:to-ink/10" />

        {/* Bottom-to-top gradient for depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/40" />

        {/* Orange lighting overlay on the image */}
        <div className="absolute right-0 top-0 h-full w-[60%] bg-gradient-to-bl from-flame/[0.12] via-flame/[0.04] to-transparent" />
      </motion.div>

      {/* === LAYER 2: Ambient orange glows === */}
      <motion.div
        style={{ y: glowY, x: glowParX, opacity: glowOpacity }}
        className="pointer-events-none absolute right-[5%] top-[15%] z-[1] h-[500px] w-[500px] rounded-full bg-flame/20 blur-[150px]"
      />
      <motion.div
        style={{ y: glowY, x: glowParY, opacity: glowOpacity }}
        className="pointer-events-none absolute bottom-[10%] left-[10%] z-[1] h-[350px] w-[350px] rounded-full bg-flame/10 blur-[130px]"
      />

      {/* === LAYER 3: Faint grid === */}
      <div
        className="pointer-events-none absolute inset-0 z-[2] opacity-[0.025]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
          backgroundSize: '100px 100px',
          maskImage: 'linear-gradient(to right, black 20%, transparent 70%)',
          WebkitMaskImage: 'linear-gradient(to right, black 20%, transparent 70%)',
        }}
      />

      {/* === LAYER 4: Vertical editorial sidebar (far left) === */}
      <div className="absolute left-0 top-1/2 z-20 hidden -translate-y-1/2 lg:block">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.4, ease }}
          className="flex flex-col items-center gap-6 pl-6"
        >
          <span className="font-body text-[10px] font-medium uppercase tracking-ultra text-bone-muted [writing-mode:vertical-rl] rotate-180">
            Est. Scope Club
          </span>
          <div className="h-24 w-px bg-gradient-to-b from-flame/40 to-transparent" />
          <span className="font-body text-[10px] font-medium uppercase tracking-ultra text-flame [writing-mode:vertical-rl] rotate-180">
            Technology
          </span>
        </motion.div>
      </div>

      {/* === LAYER 5: Main content === */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-center px-6 pt-24 pb-28 md:px-12 lg:pl-24"
      >
        {/* Top label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease }}
          className="mb-6 flex flex-wrap items-center gap-3"
        >
          <span className="font-body text-xs font-medium uppercase tracking-ultra text-flame">
            SCOPE CLUB
          </span>
          <span className="h-px w-8 bg-flame/40" />
          <span className="font-body text-xs font-medium uppercase tracking-ultra text-bone-dim">
            Technology • Community • Innovation
          </span>
        </motion.div>

        {/* Headline — massive, overlapping the image */}
        <motion.div style={{ y: textY }} className="relative z-20">
          {headlineLines.map((line, i) => (
            <div key={i} className="overflow-hidden">
              <motion.h1
                initial={{ opacity: 0, y: 100, filter: 'blur(12px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1.1, delay: 0.6 + i * 0.18, ease }}
                className={`font-display font-bold leading-[0.82] tracking-[-0.03em] ${line.color} text-[19vw] sm:text-[16vw] md:text-[14vw] lg:text-[11.5vw] xl:text-[10.5rem]`}
              >
                {line.text}
              </motion.h1>
            </div>
          ))}
        </motion.div>

        {/* Supporting text + buttons */}
        <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4, ease }}
            className="flex flex-col gap-6"
          >
            <p className="max-w-md font-body text-base leading-relaxed text-bone-soft/60 md:text-lg">
              SCOPE Club is a technology community where curious minds learn,
              build, compete and turn ideas into real projects.
            </p>

            {/* Inline secondary image — small editorial detail */}
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-24 overflow-hidden rounded-lg border border-white/10">
                <img
                  src={HERO_IMG_SECONDARY}
                  alt="Code on a dark screen"
                  className="h-full w-full object-cover"
                  style={{ filter: 'grayscale(0.8) contrast(1.1) brightness(0.7)' }}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-flame/15 to-transparent" />
              </div>
              <div className="flex flex-col">
                <span className="font-body text-[10px] uppercase tracking-wider text-bone-muted">
                  Currently building
                </span>
                <span className="font-display text-sm font-semibold text-bone">
                  AWS Cloud Trek
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.6, ease }}
            className="flex flex-col gap-4 sm:flex-row"
          >
            <button
              onClick={() => scrollToSection('about')}
              onMouseEnter={() => setCursorVariant('cta', 'GO')}
              onMouseLeave={() => setCursorVariant('default')}
              className="group flex items-center justify-center gap-2 rounded-full bg-flame px-7 py-3.5 font-body text-sm font-semibold text-ink transition-all duration-300 hover:bg-flame-bright hover:shadow-[0_0_35px_rgba(255,90,0,0.45)] active:scale-95"
            >
              EXPLORE SCOPE
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>
            <button
              onClick={() => scrollToSection('events')}
              onMouseEnter={() => setCursorVariant('cta', 'GO')}
              onMouseLeave={() => setCursorVariant('default')}
              className="group flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-7 py-3.5 font-body text-sm font-semibold text-bone backdrop-blur-sm transition-all duration-300 hover:border-flame hover:bg-flame/[0.05] hover:text-flame active:scale-95"
            >
              VIEW EVENTS
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* === LAYER 6: Floating glassmorphism cards === */}
      <div className="pointer-events-none absolute inset-0 z-30 hidden lg:block">
        {FLOATING_CARDS.map((card, i) => (
          <FloatingCard
            key={card.num}
            card={card}
            index={i}
            parX={cardParX}
            parY={cardParY}
          />
        ))}
      </div>

      {/* === LAYER 7: Bottom metadata strip === */}
      <motion.div
        style={{ y: stripY, opacity: stripOpacity }}
        className="absolute inset-x-0 bottom-0 z-20 border-t border-white/8 bg-ink/40 backdrop-blur-sm"
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-4 md:px-12 lg:pl-24">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.2, duration: 0.8 }}
            className="flex items-center gap-8"
          >
            <span className="font-body text-[10px] uppercase tracking-ultra text-bone-muted">
              01 / Home
            </span>
            <span className="hidden font-body text-[10px] uppercase tracking-ultra text-bone-muted sm:block">
              Build • Create • Innovate
            </span>
          </motion.div>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.4, duration: 0.8 }}
            onClick={() => scrollToSection('about')}
            onMouseEnter={() => setCursorVariant('hover', '')}
            onMouseLeave={() => setCursorVariant('default')}
            className="group flex items-center gap-2 font-body text-[10px] uppercase tracking-ultra text-bone-soft/50 transition-colors hover:text-flame"
          >
            Scroll to explore
            <ArrowDown
              size={12}
              className="animate-bounce transition-transform duration-300 group-hover:translate-y-0.5"
            />
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}

// --- Floating card with ambient hover + parallax ---
interface FloatingCardProps {
  card: { num: string; label: string; pos: Record<string, string> };
  index: number;
  parX: MotionValue<number>;
  parY: MotionValue<number>;
}

function FloatingCard({ card, index, parX, parY }: FloatingCardProps) {
  const floatDelays = [0, 1.5, 0.8, 2.2];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.85 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.9,
        delay: 1.8 + index * 0.18,
        ease,
      }}
      style={{ x: parX, y: parY, ...card.pos } as React.CSSProperties}
      className="pointer-events-auto absolute"
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{
          duration: 4 + floatDelays[index],
          repeat: Infinity,
          ease: 'easeInOut',
          delay: floatDelays[index],
        }}
        whileHover={{
          borderColor: 'rgba(255,90,0,0.5)',
          boxShadow: '0 8px 40px rgba(255,90,0,0.12)',
        }}
        className="flex flex-col gap-1 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 backdrop-blur-xl transition-colors duration-500"
      >
        <span className="font-body text-[10px] font-medium uppercase tracking-wider text-flame">
          {card.num}
        </span>
        <span className="font-display text-lg font-semibold text-bone">
          {card.label}
        </span>
        <div className="mt-1 h-px w-6 bg-flame/30" />
      </motion.div>
    </motion.div>
  );
}
