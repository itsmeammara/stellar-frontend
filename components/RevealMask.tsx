'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface RevealMaskProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

const maskVariants = {
  hidden: { y: '105%' },
  visible: { y: '0%' },
};

export function RevealMask({
  children,
  delay = 0,
  className = '',
}: RevealMaskProps) {
  return (
    <motion.span
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      className="block overflow-hidden pb-1"
    >
      <motion.span
        variants={maskVariants}
        transition={{
          duration: 0.85,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={`block ${className}`}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}
