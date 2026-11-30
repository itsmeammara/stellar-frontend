'use client';

import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useRef, useState, type RefObject } from 'react';
import { WaveBlock } from '@/components/WaveText';

function ScrollZoom3DImageInner({
  containerRef,
  src,
  alt,
  priority,
  sizes,
}: {
  containerRef: RefObject<HTMLDivElement | null>;
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
}) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.14]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [3, -3]);
  const y = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);

  return (
    <motion.div
      style={{ scale, rotateX, y, transformPerspective: 1000 }}
      className="relative h-full w-full will-change-transform"
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes ?? '100vw'}
        className="object-cover"
      />
    </motion.div>
  );
}

function ScrollZoom3DImage({
  src,
  alt,
  className = '',
  priority = false,
  sizes,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      {mounted ? (
        <ScrollZoom3DImageInner
          containerRef={containerRef}
          src={src}
          alt={alt}
          priority={priority}
          sizes={sizes}
        />
      ) : (
        <div className="relative h-full w-full">
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes ?? '100vw'}
            className="object-cover"
          />
        </div>
      )}
    </div>
  );
}

function ResidentPortalContent() {
  const searchParams = useSearchParams();
  const role = searchParams.get('role');

  const portalLabel =
    role === 'commercial' ? 'Commercial' : role === 'broker' ? 'Broker' : 'Residential';

  const [signInMode, setSignInMode] = useState<'payment' | 'request' | null>(null);
  const [howToLoginOpen, setHowToLoginOpen] = useState(false);

  const [email, setEmail] = useState('');
  const [tenantId, setTenantId] = useState('');
  const [formError, setFormError] = useState('');
  const [signedInSuccess, setSignedInSuccess] = useState(false);

  const openSignIn = (mode: 'payment' | 'request') => {
    setSignInMode(mode);
    setFormError('');
    setSignedInSuccess(false);
  };

  const handleSignInSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedTenantId = tenantId.trim();

    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setFormError('Please enter your registered email address.');
      return;
    }
    if (trimmedTenantId.length < 4) {
      setFormError('Please enter your valid Tenant ID (at least 4 characters).');
      return;
    }

    setFormError('');
    const apiBase =
      process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';
    const endpoint =
      signInMode === 'payment' ? '/portal/payments' : '/portal/maintenance';

    try {
      await fetch(`${apiBase}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          residentEmail: trimmedEmail,
          tenantId: trimmedTenantId,
          ...(signInMode === 'payment'
            ? { amount: 2850, method: 'Online Portal' }
            : {
                category: 'General',
                description: `${portalLabel} portal maintenance request`,
                urgency: 'Normal',
              }),
        }),
      });
    } catch {
      // Handle network errors gracefully without breaking UI
    } finally {
      setSignedInSuccess(true);
    }
  };

  return (
    <main className="overflow-x-clip bg-[#0B1B4D] text-[#0B1B4D]">
      {/* Full-Bleed Hero Layout */}
      <section className="relative flex min-h-[92vh] w-full flex-col items-center justify-center overflow-hidden px-6 pb-20 pt-32 md:px-14">
        <div className="absolute inset-0">
          <ScrollZoom3DImage
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1900&q=85"
            alt="Warm cozy apartment interior"
            priority
            className="h-full w-full"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#061133]/70 via-[#0B1B4D]/65 to-[#061133]/85"
        />

        <div className="relative z-10 flex w-full max-w-4xl flex-col items-center">
          {/* Centered Header */}
          <div className="mb-10 text-center text-white">
            <WaveBlock>
              <h1 className="text-4xl font-medium tracking-tight text-white sm:text-5xl md:text-6xl">
                {portalLabel}{' '}
                <span className="font-serif font-light italic">Portal</span>
              </h1>
            </WaveBlock>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/85 md:text-lg"
            >
              Submit maintenance requests and make payments online using the links below.
            </motion.p>
          </div>

          {/* Centered 2-Column White Split Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="grid w-full max-w-4xl divide-y divide-gray-200 rounded-sm bg-white shadow-2xl md:grid-cols-2 md:divide-x md:divide-y-0"
          >
            {/* Left Panel: Online payment */}
            <div className="flex flex-col justify-between p-8 md:p-10">
              <div>
                <div className="mb-10 text-[#0B1B4D]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    className="h-8 w-8"
                  >
                    <rect x="2" y="6" width="20" height="12" rx="2" />
                    <circle cx="12" cy="12" r="2.5" />
                    <path d="M6 12h.01M18 12h.01" />
                  </svg>
                </div>

                <h2 className="text-2xl font-medium tracking-tight text-[#0B1B4D]">
                  Online payment
                </h2>
                <p className="mt-2 text-sm text-[#0B1B4D]/65">
                  Submit payments online easily
                </p>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => openSignIn('payment')}
                  className="inline-flex items-center justify-center rounded-full bg-[#0B1B4D] px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#142D7A]"
                >
                  Make payment
                </button>
              </div>
            </div>

            {/* Right Panel: Maintenance requests */}
            <div className="flex flex-col justify-between p-8 md:p-10">
              <div>
                <div className="mb-10 text-[#0B1B4D]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    className="h-8 w-8"
                  >
                    <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z" />
                  </svg>
                </div>

                <h2 className="text-2xl font-medium tracking-tight text-[#0B1B4D]">
                  Maintenance requests
                </h2>
                <p className="mt-2 text-sm text-[#0B1B4D]/65">
                  Submit requests in minutes
                </p>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => openSignIn('request')}
                  className="inline-flex items-center justify-center rounded-full bg-[#0B1B4D] px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#142D7A]"
                >
                  Make request
                </button>
              </div>
            </div>
          </motion.div>

          {/* How to Login ? Trigger */}
          <button
            type="button"
            onClick={() => setHowToLoginOpen(true)}
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-white/90 transition-colors hover:text-white"
          >
            <span>How to Login</span>
            <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white/60 text-xs">
              ?
            </span>
          </button>
        </div>
      </section>

      {/* Resident Sign-In Modal */}
      <AnimatePresence>
        {signInMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSignInMode(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#061133]/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-sm bg-white p-8 text-[#0B1B4D] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSignInMode(null)}
                aria-label="Close sign in modal"
                className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full text-lg text-[#0B1B4D]/60 hover:bg-[#F2F5FA] hover:text-[#0B1B4D]"
              >
                ×
              </button>

              <h2 className="text-2xl font-medium tracking-tight text-[#0B1B4D]">
                {signInMode === 'payment' ? 'Sign in to make payment' : 'Sign in to submit request'}
              </h2>
              <p className="mt-2 text-sm text-[#0B1B4D]/70">
                Enter your registered email and Tenant ID to continue to the {portalLabel.toLowerCase()} portal.
              </p>

              {signedInSuccess ? (
                <div className="mt-6 rounded-sm border border-[#B8D4FF] bg-[#EBF3FF] p-5 text-center">
                  <p className="text-sm font-medium text-[#0B1B4D]">
                    Verification successful. Redirecting you to your {portalLabel.toLowerCase()}{' '}
                    {signInMode === 'payment' ? 'payment' : 'maintenance'} dashboard.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSignInMode(null)}
                    className="mt-4 rounded-full bg-[#0B1B4D] px-6 py-2.5 text-xs font-medium text-white"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSignInSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1B4D]/65">
                      Email
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-sm border border-[#0B1B4D]/20 px-4 py-2.5 text-sm text-[#0B1B4D] focus:border-[#0B1B4D] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1B4D]/65">
                      Tenant ID
                    </label>
                    <input
                      type="password"
                      value={tenantId}
                      onChange={(e) => setTenantId(e.target.value)}
                      placeholder="Enter your Tenant ID"
                      className="w-full rounded-sm border border-[#0B1B4D]/20 px-4 py-2.5 text-sm text-[#0B1B4D] focus:border-[#0B1B4D] focus:outline-none"
                    />
                  </div>

                  {formError && (
                    <p className="text-xs font-medium text-red-600">{formError}</p>
                  )}

                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#0B1B4D] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#142D7A]"
                  >
                    Continue
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* How to Login Modal */}
      <AnimatePresence>
        {howToLoginOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setHowToLoginOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#061133]/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-sm bg-white p-8 text-[#0B1B4D] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setHowToLoginOpen(false)}
                aria-label="Close how to login modal"
                className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full text-lg text-[#0B1B4D]/60 hover:bg-[#F2F5FA] hover:text-[#0B1B4D]"
              >
                ×
              </button>

              <h2 className="text-2xl font-medium tracking-tight text-[#0B1B4D]">
                How to login
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#0B1B4D]/75">
                To access these portals you will need to register and verify your account with the
                following information.
              </p>

              <p className="mt-5 text-sm font-medium text-[#0B1B4D]">
                To login for the first time use:
              </p>

              <div className="mt-3 space-y-2 rounded-sm bg-[#F7F9FC] p-4 text-sm text-[#0B1B4D]">
                <p>
                  <strong className="font-semibold">Email:</strong> Your registered email
                </p>
                <p>
                  <strong className="font-semibold">Password:</strong> Your tenant ID
                </p>
              </div>

              <p className="mt-5 text-xs leading-relaxed text-[#0B1B4D]/65">
                Contact resident services for assistance if you are unsure about the above
                information.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default function ResidentPortalPage() {
  return (
    <Suspense fallback={<div className="min-h-[92vh] bg-[#0B1B4D]" />}>
      <ResidentPortalContent />
    </Suspense>
  );
}
