import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useCursorState } from '@/lib/cursorStore';

export default function CustomCursor() {
  const { variant, text } = useCursorState();
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const dotRef = useRef<HTMLDivElement>(null);

  const springConfig = {
    damping: 28,
    stiffness: 350,
    mass: 0.4,
  };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Disable on touch / small screens
    if (typeof window === 'undefined') return;
    const isTouch = window.matchMedia('(hover: none)').matches;
    if (isTouch) return;

    document.body.classList.add('custom-cursor-active');

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMove);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.body.classList.remove('custom-cursor-active');
    };
  }, [mouseX, mouseY]);

  const isTouch =
    typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches;
  if (isTouch) return null;

  const size = variant === 'default' ? 8 : 64;

  return (
    <motion.div
      ref={dotRef}
      className="pointer-events-none fixed left-0 top-0 z-[9999] flex items-center justify-center"
      style={{
        x,
        y,
        translateX: '-50%',
        translateY: '-50%',
      }}
    >
      <motion.div
        className="flex items-center justify-center rounded-full"
        animate={{
          width: size,
          height: size,
          backgroundColor:
            variant === 'default' ? 'rgba(255,255,255,0.8)' : 'rgba(255,90,0,0.15)',
          borderColor:
            variant === 'default' ? 'rgba(255,255,255,0)' : 'rgba(255,90,0,0.8)',
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        style={{
          border: '1px solid rgba(255,255,255,0)',
        }}
      >
        {variant !== 'default' && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="text-[10px] font-body font-semibold uppercase tracking-wider text-flame"
          >
            {text}
          </motion.span>
        )}
      </motion.div>
    </motion.div>
  );
}
