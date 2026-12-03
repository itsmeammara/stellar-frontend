'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState('');

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { stiffness: 450, damping: 35 });
  const springY = useSpring(cursorY, { stiffness: 450, damping: 35 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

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
          setLabel('Explore');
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
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [cursorX, cursorY]);

  const hasLabel = hovering && label.length > 0;
  const isDrag = label.toLowerCase().includes('drag');

  return (
    <div className="pointer-events-none fixed inset-0 z-[110] hidden md:flex">
      <motion.div
        style={{ x: springX, y: springY }}
        initial={false}
        animate={{
          opacity: visible ? 1 : 0,
          scale: visible ? (hasLabel ? 1 : hovering ? 0.85 : 0.45) : 0,
        }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed left-0 top-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#0B1B4D]/90 text-white shadow-lg backdrop-blur-md transition-[padding,width,height] duration-200 ${
          hasLabel ? 'h-10 gap-1.5 px-4' : 'h-7 w-7'
        }`}
      >
        {hasLabel && (
          <>
            <span className="text-[11px] font-medium uppercase tracking-[0.14em]">
              {label}
            </span>
            <span aria-hidden="true" className="text-[11px] leading-none">
              {isDrag ? '↔' : '↗'}
            </span>
          </>
        )}
      </motion.div>
    </div>
  );
}
