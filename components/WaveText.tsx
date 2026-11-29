'use client';

import { motion, type Variants } from 'framer-motion';
import type { ReactNode } from 'react';

const wordVariants: Variants = {
  hidden: { opacity: 0, y: 36, rotate: 1.5 },
  visible: {
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: {
      type: 'spring',
      stiffness: 260,
      damping: 18,
      mass: 0.8,
    },
  },
};

interface WaveTextProps {
  text: string;
  className?: string;
  delay?: number;
}

export function WaveText({
  text,
  className = '',
  delay = 0,
}: WaveTextProps) {
  const words = text.split(' ');

  return (
    <motion.span
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.045,
            delayChildren: delay,
          },
        },
      }}
      className={`inline-block ${className}`}
    >
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          variants={wordVariants}
          className="mr-[0.26em] inline-block last:mr-0"
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
}

interface WaveBlockProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function WaveBlock({
  children,
  className = '',
  delay = 0,
}: WaveBlockProps) {
  return (
    <motion.span
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.05,
            delayChildren: delay,
          },
        },
      }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.span>
  );
}

interface WaveItemProps {
  children: ReactNode;
  className?: string;
}

export function WaveItem({ children, className = '' }: WaveItemProps) {
  return (
    <motion.span
      variants={wordVariants}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.span>
  );
}

interface WaveWordsProps {
  text: string;
  className?: string;
}

export function WaveWords({ text, className = '' }: WaveWordsProps) {
  const words = text.split(' ');

  return (
    <>
      {words.map((word, index) => (
        <WaveItem
          key={`${word}-${index}`}
          className={`mr-[0.26em] ${className}`}
        >
          {word}
        </WaveItem>
      ))}
    </>
  );
}
