'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState('');

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 280, damping: 28, mass: 0.4 });
  const ringY = useSpring(cursorY, { stiffness: 280, damping: 28, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    const enableTimer = setTimeout(() => setEnabled(true), 0);

    const handleMove = (event: MouseEvent) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
      setVisible(true);
    };

    const handleOver = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest(
        'a, button, [data-cursor]',
      );
      if (target) {
        setHovering(true);
        const customLabel = target.getAttribute('data-cursor');
        if (customLabel !== null) {
          setLabel(customLabel);
        } else if (target.tagName.toLowerCase() === 'a') {
          setLabel('EXPLORE');
        } else {
          setLabel('');
        }
      } else {
        setHovering(false);
        setLabel('');
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mouseover', handleOver, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      clearTimeout(enableTimer);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [cursorX, cursorY]);

  if (!enabled) return null;

  const hasLabel = hovering && label.length > 0;

  return (
    <div className="pointer-events-none fixed inset-0 z-[110] hidden md:block">
      {/* Inner dot */}
      <motion.div
        style={{ x: cursorX, y: cursorY }}
        animate={{
          opacity: visible && !hasLabel ? 1 : 0,
          scale: hovering ? 0.5 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="fixed left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f2f0eb]"
      />

      {/* Trailing magnetic ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? 1 : 0,
          width: hasLabel ? 76 : hovering ? 44 : 28,
          height: hasLabel ? 76 : hovering ? 44 : 28,
          backgroundColor: hasLabel
            ? 'rgba(242, 240, 235, 0.95)'
            : 'rgba(242, 240, 235, 0)',
          borderColor: hasLabel
            ? 'rgba(242, 240, 235, 0.95)'
            : hovering
              ? 'rgba(242, 240, 235, 0.7)'
              : 'rgba(242, 240, 235, 0.3)',
        }}
        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
        className="fixed left-0 top-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border"
      >
        {hasLabel && (
          <span className="font-mono text-[10px] font-medium tracking-[0.18em] text-[#080808]">
            {label}
          </span>
        )}
      </motion.div>
    </div>
  );
}
