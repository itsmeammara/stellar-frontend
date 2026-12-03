'use client';

import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

type DropdownKey = 'company' | 'capabilities' | 'rentals' | null;

const COMPANY_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Purpose', href: '/purpose' },
  { label: 'Approach', href: '/approach' },
  { label: 'Team', href: '/team' },
  { label: 'Careers', href: '/careers' },
  { label: 'News', href: '/news' },
];

const RENTALS_LINKS = [
  { label: 'Availabilities', href: '/properties' },
  { label: 'Neighborhoods', href: '/neighborhoods' },
  { label: 'Rental Guide', href: '/rental-guide' },
];

const CAPABILITY_CARDS = [
  {
    label: 'Acquisitions & Investments',
    href: '/capabilities/acquisitions-and-investments',
    imageUrl:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85',
  },
  {
    label: 'Asset Management',
    href: '/capabilities/asset-management',
    imageUrl:
      'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=900&q=85',
  },
  {
    label: 'Leasing & Operations',
    href: '/capabilities/leasing-and-operations',
    imageUrl:
      'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=85',
  },
  {
    label: 'Development & Construction',
    href: '/capabilities/development-and-construction',
    imageUrl:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=85',
  },
  {
    label: 'Affordable Housing',
    href: '/capabilities/affordable-housing',
    imageUrl:
      'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=900&q=85',
  },
];

const MOBILE_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Purpose', href: '/purpose' },
  { label: 'Approach', href: '/approach' },
  { label: 'Properties', href: '/properties' },
  { label: 'Neighborhoods', href: '/neighborhoods' },
  { label: 'Rental Guide', href: '/rental-guide' },
  { label: 'Team', href: '/team' },
  { label: 'Careers', href: '/careers' },
  { label: 'News', href: '/news' },
  { label: 'Contact', href: '/contact' },
  { label: 'Portal', href: '/portal' },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [activeDropdown, setActiveDropdown] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [portalModalOpen, setPortalModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);
  const [capProgress, setCapProgress] = useState(0.35);
  const capSliderRef = useRef<HTMLDivElement | null>(null);

  const scrollCapabilities = (direction: -1 | 1) => {
    const el = capSliderRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 300, behavior: 'smooth' });
  };

  const handleCapabilitiesScroll = () => {
    const el = capSliderRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setCapProgress(1);
      return;
    }
    setCapProgress(Math.max(0.2, Math.min(1, 0.2 + (el.scrollLeft / maxScroll) * 0.8)));
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveDropdown(null);
      setMobileOpen(false);
    }, 0);
    return () => clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 40);

      if (currentY <= 100) {
        setIsHidden(false);
      } else if (currentY > lastScrollY.current + 4) {
        setIsHidden(true);
      } else if (currentY < lastScrollY.current - 4) {
        setIsHidden(false);
      }

      lastScrollY.current = currentY;
    };

    lastScrollY.current = window.scrollY;
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveDropdown(null);
        setMobileOpen(false);
        setPortalModalOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleDropdown = (key: Exclude<DropdownKey, null>) => {
    setActiveDropdown((prev) => (prev === key ? null : key));
  };

  const isHome = pathname === '/';
  const isTransparent = isHome && !scrolled && !activeDropdown && !mobileOpen;
  const shouldHide = isHidden && !activeDropdown && !mobileOpen;

  return (
    <motion.header
      initial={false}
      animate={{ y: shouldHide ? '-100%' : '0%' }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      onMouseLeave={() => setActiveDropdown(null)}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${mobileOpen
        ? 'border-b border-white/15 bg-[#0B1B4D] text-white'
        : isTransparent
          ? 'border-b border-transparent bg-transparent text-white'
          : 'border-b border-black/10 bg-white/95 text-[#0B1B4D] shadow-sm backdrop-blur-md'
        }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-12">
        <Link
          href="/"
          onClick={() => {
            setActiveDropdown(null);
            setMobileOpen(false);
          }}
          className={`font-sans text-sm font-semibold uppercase tracking-[0.28em] transition-colors ${mobileOpen || isTransparent
            ? 'text-white hover:text-white/80'
            : 'text-[#0B1B4D] hover:text-[#0B1B4D]/75'
            }`}
        >
          STELLAR
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 text-sm font-medium tracking-wide md:flex"
        >
          <button
            type="button"
            onMouseEnter={() => setActiveDropdown('company')}
            onClick={() => toggleDropdown('company')}
            aria-expanded={activeDropdown === 'company'}
            className={`transition-colors ${activeDropdown === 'company'
              ? 'text-[#0B1B4D]'
              : isTransparent
                ? 'text-white hover:text-white/75'
                : 'text-[#0B1B4D] hover:text-[#0B1B4D]/70'
              }`}
          >
            Company
          </button>

          <button
            type="button"
            onMouseEnter={() => setActiveDropdown('capabilities')}
            onClick={() => toggleDropdown('capabilities')}
            aria-expanded={activeDropdown === 'capabilities'}
            className={`transition-colors ${activeDropdown === 'capabilities'
              ? 'text-[#0B1B4D]'
              : isTransparent
                ? 'text-white hover:text-white/75'
                : 'text-[#0B1B4D] hover:text-[#0B1B4D]/70'
              }`}
          >
            Capabilities
          </button>

          <button
            type="button"
            onMouseEnter={() => setActiveDropdown('rentals')}
            onClick={() => toggleDropdown('rentals')}
            aria-expanded={activeDropdown === 'rentals'}
            className={`transition-colors ${activeDropdown === 'rentals'
              ? 'text-[#0B1B4D]'
              : isTransparent
                ? 'text-white hover:text-white/75'
                : 'text-[#0B1B4D] hover:text-[#0B1B4D]/70'
              }`}
          >
            Rentals
          </button>

          <button
            type="button"
            onMouseEnter={() => setActiveDropdown(null)}
            onClick={() => {
              setActiveDropdown(null);
              setPortalModalOpen(true);
            }}
            className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${isTransparent
              ? 'border-white/50 text-white hover:border-white hover:bg-white hover:text-[#0B1B4D]'
              : 'border-[#0B1B4D]/25 text-[#0B1B4D] hover:border-[#0B1B4D] hover:bg-[#0B1B4D] hover:text-white'
              }`}
          >
            Portal
          </button>
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle mobile menu"
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span
            className={`h-0.5 w-6 transition-transform duration-300 ${mobileOpen
              ? 'translate-y-2 rotate-45 bg-white'
              : isTransparent
                ? 'bg-white'
                : 'bg-[#0B1B4D]'
              }`}
          />
          <span
            className={`h-0.5 w-6 transition-opacity duration-300 ${mobileOpen
              ? 'opacity-0'
              : isTransparent
                ? 'bg-white'
                : 'bg-[#0B1B4D]'
              }`}
          />
          <span
            className={`h-0.5 w-6 transition-transform duration-300 ${mobileOpen
              ? '-translate-y-2 -rotate-45 bg-white'
              : isTransparent
                ? 'bg-white'
                : 'bg-[#0B1B4D]'
              }`}
          />
        </button>
      </div>

      {/* Desktop Full-Width Deep Navy Dropdown */}
      <AnimatePresence>
        {activeDropdown === 'company' && !mobileOpen && (
          <motion.div
            key="company-dropdown"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full hidden border-b border-white/15 bg-[#0B1B4D] text-white shadow-2xl md:block"
          >
            <div className="mx-auto max-w-7xl px-6 pb-8 pt-10 md:px-12">
              <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.25em] text-white/60">
                Company
              </p>

              <div className="flex flex-col border-t border-white/15">
                {COMPANY_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setActiveDropdown(null)}
                    className="group flex items-center justify-between border-b border-white/15 py-3.5 font-serif text-3xl font-light text-white transition-colors hover:text-white/80"
                  >
                    <span className="transition-transform duration-300 group-hover:translate-x-2">
                      {item.label}
                    </span>
                    <span className="font-mono text-xs text-white/50 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white">
                      →
                    </span>
                  </Link>
                ))}
              </div>

              <div className="mt-8 flex items-center justify-between pt-2">
                <div className="flex items-center gap-5 text-white/70">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="transition-colors hover:text-white"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="h-4 w-4"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                    </svg>
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="transition-colors hover:text-white"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="h-4 w-4"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                    className="transition-colors hover:text-white"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="h-4 w-4"
                    >
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                  </a>
                  <a
                    href="https://x.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="X"
                    className="transition-colors hover:text-white"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="h-4 w-4"
                    >
                      <path d="M4 4l16 16M20 4L4 20" />
                    </svg>
                  </a>
                </div>

                <Link
                  href="/contact"
                  onClick={() => setActiveDropdown(null)}
                  className="font-mono text-xs uppercase tracking-[0.2em] text-white/85 transition-colors hover:text-white"
                >
                  Contact Us →
                </Link>
              </div>
            </div>
          </motion.div>
        )}

        {activeDropdown === 'capabilities' && !mobileOpen && (
          <motion.div
            key="capabilities-dropdown"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full hidden border-b border-white/15 bg-[#0B1B4D] text-white shadow-2xl md:block"
          >
            <div className="mx-auto max-w-7xl px-6 pb-8 pt-10 md:px-12">
              <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.25em] text-white/60">
                Capabilities
              </p>

              <div
                ref={capSliderRef}
                onScroll={handleCapabilitiesScroll}
                className="flex gap-5 overflow-x-auto pb-4 [scrollbar-width:none]"
              >
                {CAPABILITY_CARDS.map((card) => (
                  <Link
                    key={card.label}
                    href={card.href}
                    onClick={() => setActiveDropdown(null)}
                    className="group relative aspect-[3/4] w-[220px] shrink-0 overflow-hidden rounded-sm bg-[#13296b] lg:w-[235px]"
                  >
                    <Image
                      src={card.imageUrl}
                      alt={card.label}
                      fill
                      sizes="235px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0B1B4D]/90 via-[#0B1B4D]/20 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4">
                      <span className="font-serif text-lg font-light leading-snug text-white">
                        {card.label}
                      </span>
                      <span className="font-mono text-xs text-white/80 transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Progress Bar + Interactive Scroll Buttons */}
              <div className="mt-4 flex items-center justify-between gap-6">
                <div className="h-px flex-1 bg-white/20">
                  <div
                    style={{ width: `${capProgress * 100}%` }}
                    className="h-full bg-white transition-all duration-300"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => scrollCapabilities(-1)}
                    aria-label="Scroll capabilities left"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-xs text-white transition-colors hover:bg-white hover:text-[#0B1B4D]"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollCapabilities(1)}
                    aria-label="Scroll capabilities right"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-xs text-white transition-colors hover:bg-white hover:text-[#0B1B4D]"
                  >
                    →
                  </button>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-5">
                <div className="flex items-center gap-5 text-white/70">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="transition-colors hover:text-white"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="h-4 w-4"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                    </svg>
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="transition-colors hover:text-white"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="h-4 w-4"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                    className="transition-colors hover:text-white"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="h-4 w-4"
                    >
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                  </a>
                  <a
                    href="https://x.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="X"
                    className="transition-colors hover:text-white"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="h-4 w-4"
                    >
                      <path d="M4 4l16 16M20 4L4 20" />
                    </svg>
                  </a>
                </div>

                <Link
                  href="/contact"
                  onClick={() => setActiveDropdown(null)}
                  className="font-mono text-xs uppercase tracking-[0.2em] text-white/85 transition-colors hover:text-white"
                >
                  Contact Us →
                </Link>
              </div>
            </div>
          </motion.div>
        )}

        {activeDropdown === 'rentals' && !mobileOpen && (
          <motion.div
            key="rentals-dropdown"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full hidden border-b border-white/15 bg-[#0B1B4D] text-white shadow-2xl md:block"
          >
            <div className="mx-auto max-w-7xl px-6 pb-8 pt-10 md:px-12">
              <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.25em] text-white/60">
                Rentals
              </p>

              <div className="flex flex-col border-t border-white/15">
                {RENTALS_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setActiveDropdown(null)}
                    className="group flex items-center justify-between border-b border-white/15 py-3.5 font-serif text-3xl font-light text-white transition-colors hover:text-white/80"
                  >
                    <span className="transition-transform duration-300 group-hover:translate-x-2">
                      {item.label}
                    </span>
                    <span className="font-mono text-xs text-white/50 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white">
                      →
                    </span>
                  </Link>
                ))}
              </div>

              <div className="mt-8 flex items-center justify-between pt-2">
                <div className="flex items-center gap-5 text-white/70">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="transition-colors hover:text-white"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="h-4 w-4"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                    </svg>
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="transition-colors hover:text-white"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="h-4 w-4"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                    className="transition-colors hover:text-white"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="h-4 w-4"
                    >
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                  </a>
                  <a
                    href="https://x.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="X"
                    className="transition-colors hover:text-white"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="h-4 w-4"
                    >
                      <path d="M4 4l16 16M20 4L4 20" />
                    </svg>
                  </a>
                </div>

                <Link
                  href="/contact"
                  onClick={() => setActiveDropdown(null)}
                  className="font-mono text-xs uppercase tracking-[0.2em] text-white/85 transition-colors hover:text-white"
                >
                  Contact Us →
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Full-Screen Deep Navy Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer"
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col justify-between overflow-y-auto bg-[#0B1B4D] px-6 py-8 text-white md:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col gap-3"
            >
              {MOBILE_LINKS.map((item, index) =>
                item.href === '/portal' ? (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      setPortalModalOpen(true);
                    }}
                    className="flex w-full items-baseline gap-4 border-b border-white/15 pb-3 text-left font-serif text-3xl font-light text-white transition-opacity hover:opacity-80"
                  >
                    <span className="font-mono text-xs text-white/55">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span>{item.label}</span>
                  </button>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-baseline gap-4 border-b border-white/15 pb-3 font-serif text-3xl font-light text-white transition-opacity hover:opacity-80"
                  >
                    <span className="font-mono text-xs text-white/55">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span>{item.label}</span>
                  </Link>
                ),
              )}
            </nav>

            <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.22em] text-white/65">
              44 W 28th St, 6th Floor — New York, NY 10001
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Access Our Portal Modal */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {portalModalOpen && (
              <motion.div
                key="portal-modal-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setPortalModalOpen(false)}
                className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
              >
                <motion.div
                  key="portal-modal-card"
                  initial={{ opacity: 0, scale: 0.95, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 12 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="portal-modal-title"
                  className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-sm bg-white p-8 text-[#0B1B4D] shadow-2xl md:p-10"
                >
                  <button
                    type="button"
                    onClick={() => setPortalModalOpen(false)}
                    aria-label="Close portal modal"
                    className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full text-lg text-[#0B1B4D]/60 transition-colors hover:bg-[#F2F5FA] hover:text-[#0B1B4D]"
                  >
                    ×
                  </button>

                  <div className="text-center">
                    <h2
                      id="portal-modal-title"
                      className="text-3xl font-medium tracking-tight text-[#0B1B4D]"
                    >
                      Access our{' '}
                      <span className="font-serif font-light italic">portal</span>
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#0B1B4D]/70">
                      Portal for members-only content, tailored services, and seamless access to
                      your account.
                    </p>
                  </div>

                  <div className="mt-8 space-y-3">
                    <button
                      type="button"
                      onClick={() => {
                        setPortalModalOpen(false);
                        router.push('/resident-portal');
                      }}
                      className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[#0B1B4D] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#142D7A]"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        className="h-4 w-4"
                      >
                        <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z" />
                      </svg>
                      <span>I&apos;m a resident</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setPortalModalOpen(false);
                        router.push('/resident-portal?role=commercial');
                      }}
                      className="flex w-full items-center justify-center gap-2.5 rounded-full border border-[#0B1B4D]/25 bg-white px-6 py-3.5 text-sm font-medium text-[#0B1B4D] transition-colors hover:border-[#0B1B4D] hover:bg-[#F7F9FC]"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        className="h-4 w-4"
                      >
                        <path d="M3 21h18M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16M9 7h2M9 11h2M13 7h2M13 11h2" />
                      </svg>
                      <span>I&apos;m a commercial tenant</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setPortalModalOpen(false);
                        router.push('/resident-portal?role=broker');
                      }}
                      className="flex w-full items-center justify-center gap-2.5 rounded-full border border-[#0B1B4D]/25 bg-white px-6 py-3.5 text-sm font-medium text-[#0B1B4D] transition-colors hover:border-[#0B1B4D] hover:bg-[#F7F9FC]"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        className="h-4 w-4"
                      >
                        <rect x="2" y="7" width="20" height="14" rx="2" />
                        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                      </svg>
                      <span>I&apos;m a broker</span>
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </motion.header>
  );
}
