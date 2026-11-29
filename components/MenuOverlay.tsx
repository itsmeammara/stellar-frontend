'use client';

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState, type MouseEvent } from 'react';
import { useApp } from '@/context/AppContext';

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

interface MagneticMenuItemProps {
  href: string;
  label: string;
  index: number;
  isActive: boolean;
  isDimmed: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onNavigate: () => void;
}

function MagneticMenuItem({
  href,
  label,
  index,
  isActive,
  isDimmed,
  onHoverStart,
  onHoverEnd,
  onNavigate,
}: MagneticMenuItemProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20 });
  const springY = useSpring(y, { stiffness: 260, damping: 20 });

  const handleMouseMove = (event: MouseEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const offsetX = (event.clientX - rect.left - rect.width / 2) * 0.06;
    const offsetY = (event.clientY - rect.top - rect.height / 2) * 0.12;
    x.set(Math.max(-14, Math.min(14, offsetX)));
    y.set(Math.max(-8, Math.min(8, offsetY)));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    onHoverEnd();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{
        duration: 0.55,
        delay: 0.14 + 0.07 * index,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`border-b border-white/10 transition-opacity duration-300 ${
        isDimmed ? 'opacity-25' : 'opacity-100'
      }`}
    >
      <motion.div style={{ x: springX, y: springY }}>
        <Link
          href={href}
          data-cursor="OPEN"
          onMouseEnter={onHoverStart}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={onNavigate}
          className={`flex items-baseline gap-6 pb-5 font-serif text-5xl font-light tracking-tight transition-colors md:text-7xl ${
            isActive
              ? 'italic text-[#f2f0eb]'
              : 'text-zinc-300 hover:italic hover:text-[#f2f0eb]'
          }`}
        >
          <span className="font-mono text-xs not-italic text-zinc-600">
            0{index + 1}
          </span>
          <span>{label}</span>
        </Link>
      </motion.div>
    </motion.div>
  );
}

export function MenuOverlay({ isOpen, onClose }: MenuOverlayProps) {
  const { playTone, t } = useApp();
  const pathname = usePathname();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        playTone('menu');
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, playTone]);

  const links = [
    { href: '/', label: t.menu.home },
    { href: '/work', label: t.menu.work },
    { href: '/about', label: t.menu.about },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          initial={{ y: '-100%' }}
          animate={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-40 flex flex-col justify-between bg-[#080808] px-6 pb-12 pt-28 md:px-12"
        >
          <nav className="mx-auto flex w-full max-w-5xl flex-col gap-6">
            {links.map((link, index) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(link.href);

              return (
                <MagneticMenuItem
                  key={link.href}
                  href={link.href}
                  label={link.label}
                  index={index}
                  isActive={isActive}
                  isDimmed={hoveredIndex !== null && hoveredIndex !== index}
                  onHoverStart={() => {
                    playTone('hover');
                    setHoveredIndex(index);
                  }}
                  onHoverEnd={() => setHoveredIndex(null)}
                  onNavigate={() => {
                    playTone('nav');
                    setHoveredIndex(null);
                    onClose();
                  }}
                />
              );
            })}
          </nav>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="mx-auto w-full max-w-5xl font-mono text-xs uppercase tracking-[0.22em] text-zinc-500"
          >
            {t.menu.tagline}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
