'use client';

import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type RefObject } from 'react';
import { Reveal } from '@/components/Reveal';
import { WaveBlock, WaveWords } from '@/components/WaveText';

interface ScrollZoom3DImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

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
}: ScrollZoom3DImageProps) {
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

const APPLICATION_CHECKLIST = [
  'Completed application form',
  'Government-issued photo ID',
  'Employment verification letter',
  'Three consecutive pay stubs',
  "Last 2 months' bank statements (holder name, number & sufficient financial reserves)",
  '2 years of full income tax returns',
  'Reference from previous landlord',
  "Proof of renter's insurance (required prior to move-in)",
];

const LEASING_DETAILS = [
  {
    number: '01',
    title: 'Application Fee',
    detail: '$20 per applicant (non-refundable credit & background screening fee).',
  },
  {
    number: '02',
    title: 'Income Requirements',
    detail: 'Combined annual household income of 40× the monthly rent.',
  },
  {
    number: '03',
    title: 'Guarantors',
    detail:
      'Personal guarantors must demonstrate 80× monthly rent, or qualify through Insurent & The Guarantors.',
  },
  {
    number: '04',
    title: 'Application Timeline',
    detail: 'Most complete applications are reviewed and approved within 24 hours.',
  },
  {
    number: '05',
    title: 'Credit Guidelines',
    detail: 'Recommended credit score of 650+ with clean rental and payment history.',
  },
  {
    number: '06',
    title: 'Lease Signing',
    detail: '100% digital via DocuSign within 72 hours of application approval.',
  },
  {
    number: '07',
    title: 'Security Deposit',
    detail: "1 month's rent, securely held and returned within 14 days after move-out.",
  },
  {
    number: '08',
    title: 'Direct Leasing',
    detail: "Work directly with Stellar's in-house leasing team with zero broker fees.",
  },
  {
    number: '09',
    title: 'Payment Requirements',
    detail: "First month's rent & security deposit due at lease execution via certified funds or ACH.",
  },
  {
    number: '10',
    title: 'Resident Referral Program',
    detail: 'Receive a $1,000 rent credit when you refer a friend who signs a new lease.',
  },
];

const FAQS = [
  {
    question: 'Who manages the building?',
    answer:
      'Every residence in our portfolio is owned and directly managed by Stellar Management’s dedicated in-house property operations, maintenance, and resident services teams.',
  },
  {
    question: 'Are pets allowed in the building?',
    answer:
      'Yes, our buildings are pet-friendly. Certain breed and weight guidelines may apply depending on the property—our leasing team will gladly confirm details for your residence.',
  },
  {
    question: 'What is the application process for renting an apartment?',
    answer:
      'Submit your online application along with your photo ID, employment verification, pay stubs, bank statements, and tax returns. Our leasing team reviews complete packages within 24 hours.',
  },
  {
    question: 'What form of payments do you accept?',
    answer:
      'Move-in funds may be paid via certified bank check or secure electronic transfer. Ongoing monthly rent is conveniently paid online through the Stellar Resident Portal via ACH or card.',
  },
  {
    question: 'How do residents submit maintenance requests?',
    answer:
      'Residents can submit and track maintenance requests 24/7 through the online Resident Portal or by contacting their building’s live-in superintendent and management office.',
  },
  {
    question: 'How are apartments cleaned and inspected between residents?',
    answer:
      'Before every move-in, each apartment undergoes a comprehensive multi-point inspection, fresh painting as needed, appliance servicing, and professional deep cleaning.',
  },
  {
    question: 'What is the lease signing process for renting an apartment?',
    answer:
      'Once approved, your lease agreement is sent digitally via DocuSign for convenient review and execution within 72 hours, alongside your move-in payment instructions.',
  },
  {
    question: 'How do I schedule a move-in?',
    answer:
      'After your lease is countersigned and renter’s insurance is verified, contact your building’s resident manager or leasing specialist to reserve elevator times and coordinate key pickup.',
  },
];

function ChecklistIcon({ index }: { index: number }) {
  switch (index % 4) {
    case 0:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6M9 15l2 2 4-4" />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4">
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <circle cx="9" cy="10" r="2" />
          <path d="M14 10h4M14 14h4M7 16c.6-1.5 2-2 3.5-2" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4">
          <path d="M3 21h18M5 21V7l7-4 7 4v14M9 10h6M9 14h6" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
  }
}

export default function RentalGuidePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main className="overflow-x-clip bg-white text-[#0B1B4D]">
      {/* 1. Full-Bleed Warm Lifestyle Hero */}
      <section className="relative min-h-[85vh] w-full overflow-hidden bg-[#0B1B4D]">
        <div className="absolute inset-0">
          <ScrollZoom3DImage
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1900&q=85"
            alt="Resident relaxing in a cozy apartment interior with a tablet"
            priority
            className="h-full w-full"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061133]/88 via-[#0B1B4D]/45 to-[#0B1B4D]/25"
        />

        <div className="relative z-10 mx-auto flex min-h-[85vh] max-w-[1440px] flex-col justify-end px-6 pb-16 pt-32 md:px-14 md:pb-24">
          <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <h1 className="text-5xl font-medium leading-[0.98] tracking-tight text-white sm:text-6xl md:text-8xl">
                <WaveWords text="Rental" className="inline-block" />{' '}
                <span className="font-serif font-light italic">guide</span>
              </h1>
            </div>
            <div className="md:col-span-5 md:pb-2">
              <Reveal delay={0.18}>
                <p className="max-w-md text-base leading-relaxed text-white/90 md:text-lg">
                  From application to move-in our leasing process is designed to be clear and
                  straightforward and feel transparent, organized, and easy to navigate.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Application Requirements (50/50 Split) */}
      <section className="bg-white px-6 py-24 md:px-14 md:py-32">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-16 lg:grid-cols-12">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <WaveBlock>
              <h2 className="text-4xl font-medium leading-[1.08] tracking-tight text-[#0B1B4D] sm:text-5xl">
                Application
                <span className="block font-serif font-light italic">requirements</span>
              </h2>
            </WaveBlock>

            <div className="mt-10 divide-y divide-[#0B1B4D]/12 border-y border-[#0B1B4D]/12">
              {APPLICATION_CHECKLIST.map((item, idx) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.04 }}
                  className="flex items-start gap-4 py-4"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F2F5FA] text-[#0B1B4D]">
                    <ChecklistIcon index={idx} />
                  </span>
                  <span className="text-sm font-medium leading-relaxed text-[#0B1B4D]/90 md:text-base">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Tall Editorial Portrait */}
          <div className="lg:col-span-6">
            <ScrollZoom3DImage
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=85"
              alt="Smiling resident reviewing application details on her phone"
              className="aspect-[4/5] w-full rounded-sm"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* 3. Leasing Details (01-10 Sticky-Left Layout) */}
      <section className="overflow-x-clip border-t border-[#0B1B4D]/12 bg-white px-6 py-24 md:px-14 md:py-32">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:sticky lg:top-32 lg:col-span-4 lg:self-start">
            <WaveBlock>
              <h2 className="text-4xl font-medium leading-[1.1] tracking-tight text-[#0B1B4D] sm:text-5xl">
                Leasing <span className="font-serif font-light italic">details</span>
              </h2>
            </WaveBlock>
            <Reveal delay={0.1}>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#0B1B4D]/70">
                Everything you need to know about fees, qualifications, and timelines before you
                apply.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[#0B1B4D]/15 border-t border-[#0B1B4D]/15">
              {LEASING_DETAILS.map((row, idx) => (
                <motion.div
                  key={row.number}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: Math.min(idx * 0.03, 0.2) }}
                  className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-baseline"
                >
                  <div className="flex items-baseline gap-4 sm:col-span-5">
                    <span className="font-mono text-xs font-medium tracking-[0.18em] text-[#0B1B4D]/50">
                      {row.number}
                    </span>
                    <h3 className="text-lg font-medium text-[#0B1B4D]">{row.title}</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[#0B1B4D]/75 sm:col-span-7 md:text-base">
                    {row.detail}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Disclaimer Row */}
            <div className="border-t border-[#0B1B4D]/15 pt-6">
              <p className="text-xs leading-relaxed text-[#0B1B4D]/55">
                Disclaimer: All terms, availability, pricing, and promotional offers are subject to
                change without notice. Specific income, credit, and guarantor guidelines may vary by
                property or regulatory program.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FAQs (Sticky-Left Accordion) */}
      <section className="overflow-x-clip border-t border-[#0B1B4D]/12 bg-white px-6 py-24 md:px-14 md:py-32">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:sticky lg:top-32 lg:col-span-4 lg:self-start">
            <WaveBlock>
              <h2 className="text-4xl font-medium leading-[1.1] tracking-tight text-[#0B1B4D] sm:text-5xl">
                FAQs
              </h2>
            </WaveBlock>
            <Reveal delay={0.1}>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#0B1B4D]/70">
                Answers to common questions about leasing, payments, and life in a Stellar building.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[#0B1B4D]/15 border-y border-[#0B1B4D]/15">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between py-6 text-left text-base font-medium text-[#0B1B4D] md:text-lg"
                    >
                      <span>{faq.question}</span>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.25 }}
                        className="ml-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#0B1B4D]/20 text-xs text-[#0B1B4D]"
                      >
                        ▾
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pr-8 text-sm leading-relaxed text-[#0B1B4D]/75 md:text-base">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Ready to Find Home? (Framed Sky CTA) */}
      <section className="relative overflow-hidden bg-[#EBF4FF] px-6 py-28 md:px-14 md:py-36">
        {/* Far Left Framed NYC Apartment Building Facade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-44 overflow-hidden opacity-90 lg:block xl:w-64"
        >
          <Image
            src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=85"
            alt=""
            fill
            sizes="256px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#EBF4FF]" />
        </div>

        {/* Far Right Framed NYC Apartment Building Facade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-44 overflow-hidden opacity-90 lg:block xl:w-64"
        >
          <Image
            src="https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=800&q=85"
            alt=""
            fill
            sizes="256px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#EBF4FF]" />
        </div>

        <div className="relative z-10 mx-auto max-w-2xl text-center">
          <WaveBlock>
            <h2 className="text-4xl font-medium leading-[1.1] tracking-tight text-[#0B1B4D] sm:text-5xl md:text-6xl">
              Ready to
              <span className="block">
                <span className="font-serif font-light italic">find</span> home?
              </span>
            </h2>
          </WaveBlock>
          <Reveal delay={0.12}>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#0B1B4D]/75 md:text-lg">
              Your next home is waiting. Explore available apartments across the city and beyond.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10">
              <Link
                href="/properties"
                className="inline-flex items-center gap-3 rounded-full bg-[#0B1B4D] px-8 py-4 text-sm font-medium tracking-wide text-white transition-colors hover:bg-[#142D7A]"
              >
                <span>Start searching</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
