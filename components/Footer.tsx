'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const wordmarkVariants = {
  hidden: { y: '35%', opacity: 0.35 },
  visible: { y: '0%', opacity: 1 },
};

export function Footer() {
  return (
    <footer className="overflow-hidden bg-[#0022FF] text-white">
      <div className="mx-auto max-w-7xl px-6 pb-12 pt-20 md:px-12">
        <div className="grid gap-12 border-b border-white/20 pb-16 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/70">
              New York Office
            </p>
            <address className="mt-4 font-serif text-2xl font-light not-italic leading-relaxed text-white">
              156 William Street
              <br />
              New York, NY 10038
            </address>
            <p className="mt-4 text-sm text-white/75">
              info@stellarmanagement.com
            </p>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/70">
              Company
            </p>
            <ul className="mt-4 space-y-3 text-sm text-white/90">
              <li>
                <Link href="/" className="transition-opacity hover:opacity-70">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/purpose"
                  className="transition-opacity hover:opacity-70"
                >
                  Purpose
                </Link>
              </li>
              <li>
                <Link
                  href="/team"
                  className="transition-opacity hover:opacity-70"
                >
                  Team
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/70">
              Capabilities
            </p>
            <ul className="mt-4 space-y-3 text-sm text-white/90">
              <li>
                <Link
                  href="/properties"
                  className="transition-opacity hover:opacity-70"
                >
                  Properties
                </Link>
              </li>
              <li>
                <Link
                  href="/properties"
                  className="transition-opacity hover:opacity-70"
                >
                  Rentals
                </Link>
              </li>
              <li>
                <Link
                  href="/portal"
                  className="transition-opacity hover:opacity-70"
                >
                  Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-white/65 sm:flex-row">
          <span>© 2026 Stellar Management</span>
          <span>New York — All Rights Reserved</span>
        </div>
      </div>

      {/* Oversized full-width wordmark driven by outer non-transformed container */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 'some' }}
        className="w-full select-none overflow-hidden px-4 pb-4 md:px-8"
      >
        <motion.p
          variants={wordmarkVariants}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="w-full text-center font-serif text-[20vw] font-light leading-[0.82] tracking-tight text-white"
        >
          Stellar
        </motion.p>
      </motion.div>
    </footer>
  );
}
