'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const PRELOADER_KEY = 'artisans_preloader_seen';

function resetDocumentOverflow() {
  document.body.style.overflow = '';
  document.documentElement.style.overflow = '';
}

export function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const alreadySeen = sessionStorage.getItem(PRELOADER_KEY) === '1';

    if (alreadySeen) {
      const immediate = setTimeout(() => {
        setVisible(false);
        resetDocumentOverflow();
      }, 0);
      return () => {
        clearTimeout(immediate);
        resetDocumentOverflow();
      };
    }

    const timer = setTimeout(() => {
      sessionStorage.setItem(PRELOADER_KEY, '1');
      setVisible(false);
      resetDocumentOverflow();
    }, 1100);

    return () => {
      clearTimeout(timer);
      resetDocumentOverflow();
    };
  }, []);

  useEffect(() => {
    if (!visible) {
      resetDocumentOverflow();
    }
    return () => {
      resetDocumentOverflow();
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="blue-curtain-preloader"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0022FF] text-white"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-7xl font-semibold tracking-tight text-white sm:text-8xl"
          >
            S.
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
