import { motion } from 'framer-motion';
import { type ReactNode } from 'react';
import { EASE } from '@/lib/anim';

interface SectionLabelProps {
  number: string;
  label: string;
  className?: string;
}

export default function SectionLabel({ number, label, className = '' }: SectionLabelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: EASE }}
      className={`flex items-center gap-3 text-xs font-body font-medium uppercase tracking-ultra text-flame ${className}`}
    >
      <span className="text-flame">{number}</span>
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
        className="h-px w-8 origin-left bg-flame/40"
      />
      <span className="text-bone-soft/70">{label}</span>
    </motion.div>
  );
}

interface RevealLineProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
}

export function RevealLine({ children, delay = 0, className = '', as = 'div' }: RevealLineProps) {
  const Tag = as;
  return (
    <Tag className={`overflow-hidden ${className}`}>
      <span className="block will-change-transform">
        {children}
      </span>
    </Tag>
  );
}
