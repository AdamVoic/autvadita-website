import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function FadeReveal({ children, className = '', delay = 0, y = 18 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HairlineDivider({
  tone = 'dark',
  className = '',
}: {
  tone?: 'dark' | 'light';
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`h-px w-full ${
        tone === 'dark' ? 'bg-white/10' : 'bg-[#090A0C]/10'
      } ${className}`}
    />
  );
}
