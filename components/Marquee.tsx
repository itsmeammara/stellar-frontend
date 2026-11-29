'use client';

import { motion } from 'framer-motion';
import { useApp } from '@/context/AppContext';

export function Marquee() {
  const { t } = useApp();
  const items = t.home.marquee;

  const renderTrack = (prefix: string) => (
    <div className="flex shrink-0 items-center gap-10 pr-10">
      {items.map((item, index) => (
        <div key={`${prefix}-${item}`} className="flex items-center gap-10">
          <span
            className={
              index % 2 === 1
                ? 'font-serif text-2xl font-light italic tracking-wide text-[#f2f0eb] sm:text-3xl'
                : 'font-mono text-xs uppercase tracking-[0.28em] text-zinc-400'
            }
          >
            {item}
          </span>
          <span className="text-zinc-700">—</span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="w-full overflow-hidden border-y border-white/10 py-6">
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
        className="flex w-max"
      >
        {renderTrack('a')}
        {renderTrack('b')}
      </motion.div>
    </div>
  );
}
