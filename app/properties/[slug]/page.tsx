'use client';

import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import {
  getPropertyBySlug,
  getSimilarProperties,
  type PropertyDetail,
  type PropertyUnit,
} from '@/lib/propertiesData';

const BEDROOM_TABS = [
  { label: 'All', value: 'all' },
  { label: 'Studio', value: '0' },
  { label: '1 bed', value: '1' },
  { label: '2 beds', value: '2' },
  { label: '3 beds', value: '3' },
] as const;

function PropertyDetailContent() {
  const params = useParams<{ slug: string }>();
  const searchParams = useSearchParams();
  const router = useRouter();

  const slug = typeof params?.slug === 'string' ? params.slug : 'windermere-west-end';
  const [property, setProperty] = useState<PropertyDetail>(() =>
    getPropertyBySlug(slug),
  );
  const similarProperties = useMemo(() => getSimilarProperties(property), [property]);

  useEffect(() => {
    const fallback = getPropertyBySlug(slug);
    const controller = new AbortController();
    const apiBase =
      process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

    fetch(`${apiBase}/properties/${encodeURIComponent(slug)}`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          live: {
            slug: string;
            title: string;
            neighborhood: string;
            address: string;
            specialOffer?: string | null;
            heroImage: string;
            galleryImages?: string[];
            about: string;
            amenities?: string[];
            features?: string[];
            agentName: string;
            agentPhone: string;
            units?: Array<{
              unitNumber: string;
              beds: number;
              baths: number;
              price: number;
              sqft: number | null;
              leaseTerm: string | null;
              available: boolean;
              images: string[];
              floorPlanImage: string | null;
            }>;
          } | null,
        ) => {
          if (!live) return;
          setProperty({
            ...fallback,
            slug: live.slug || fallback.slug,
            title: live.title || fallback.title,
            neighborhood: live.neighborhood || fallback.neighborhood,
            address: live.address || fallback.address,
            specialOffer: live.specialOffer ?? fallback.specialOffer,
            about: live.about || fallback.about,
            amenities:
              live.amenities && live.amenities.length > 0
                ? live.amenities
                : fallback.amenities,
            apartmentFeatures:
              live.features && live.features.length > 0
                ? live.features
                : fallback.apartmentFeatures,
            photos:
              live.heroImage || (live.galleryImages && live.galleryImages.length > 0)
                ? [live.heroImage, ...(live.galleryImages ?? [])].filter(Boolean)
                : fallback.photos,
            leasingAgent: {
              ...fallback.leasingAgent,
              name: live.agentName || fallback.leasingAgent.name,
              phone: live.agentPhone || fallback.leasingAgent.phone,
            },
            availableUnits:
              live.units && live.units.length > 0
                ? live.units.map((u, idx) => {
                    const fallbackUnit =
                      fallback.availableUnits.find(
                        (fu) => fu.unitNumber === u.unitNumber,
                      ) ?? fallback.availableUnits[idx];
                    return {
                      id: u.unitNumber,
                      unitNumber: u.unitNumber,
                      beds: u.beds,
                      bedsLabel:
                        u.beds === 0
                          ? 'Studio'
                          : `${u.beds} bed${u.beds > 1 ? 's' : ''}`,
                      baths: u.baths,
                      price: u.price,
                      priceLabel: `$${u.price.toLocaleString()}`,
                      sqft: u.sqft ?? fallbackUnit?.sqft ?? 900,
                      availableDate: u.available ? 'Available now' : 'Upcoming',
                      leaseTerm:
                        u.leaseTerm ?? fallbackUnit?.leaseTerm ?? '12 months',
                      gallery:
                        u.images && u.images.length > 0
                          ? u.images
                          : (fallbackUnit?.gallery ?? fallback.photos),
                      floorPlanImage:
                        u.floorPlanImage ??
                        fallbackUnit?.floorPlanImage ??
                        fallback.photos[0],
                      description:
                        fallbackUnit?.description ?? fallback.about,
                      has3DTour: fallbackUnit?.has3DTour,
                    };
                  })
                : fallback.availableUnits,
          });
        },
      )
      .catch(() => {
        // Keep static fallback when backend is offline
      });

    return () => controller.abort();
  }, [slug]);

  const officeHoursRef = useRef<HTMLDivElement>(null);

  const [shareToast, setShareToast] = useState(false);
  const [bedFilter, setBedFilter] = useState<string>('all');
  const [priceAsc, setPriceAsc] = useState(true);
  const [aboutExpanded, setAboutExpanded] = useState(false);
  const [showAllAmenities, setShowAllAmenities] = useState(false);
  const [showAllFeatures, setShowAllFeatures] = useState(false);
  const [mapExpanded, setMapExpanded] = useState(false);
  const [mapZoom, setMapZoom] = useState(1);
  const [map3D, setMap3D] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Contact agent inline inquiry modal state
  const [contactOpen, setContactOpen] = useState(false);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');

  // Unit detail overlay modal state
  const [activeUnit, setActiveUnit] = useState<PropertyUnit | null>(null);
  const [unitMediaTab, setUnitMediaTab] = useState<'photos' | 'floorplan' | 'tour'>('photos');
  const [unitPhotoIdx, setUnitPhotoIdx] = useState(0);

  // Open unit modal automatically if ?unit=<unitId> is present in URL
  const unitQuery = searchParams.get('unit');
  useEffect(() => {
    const timer = setTimeout(() => {
      if (unitQuery) {
        const matched =
          property.availableUnits.find(
            (u) => u.id.toLowerCase() === unitQuery.toLowerCase(),
          ) ?? property.availableUnits[0];
        if (matched) {
          setActiveUnit(matched);
          setUnitMediaTab('photos');
          setUnitPhotoIdx(0);
        }
      }
    }, 0);
    return () => clearTimeout(timer);
  }, [unitQuery, property.availableUnits]);

  const openUnitModal = (unit: PropertyUnit) => {
    setActiveUnit(unit);
    setUnitMediaTab('photos');
    setUnitPhotoIdx(0);
    router.replace(`/properties/${property.slug}?unit=${unit.id}`, { scroll: false });
  };

  const closeUnitModal = () => {
    setActiveUnit(null);
    router.replace(`/properties/${property.slug}`, { scroll: false });
  };

  // Escape key closes modals
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (contactOpen) setContactOpen(false);
        else if (lightboxOpen) setLightboxOpen(false);
        else if (activeUnit) closeUnitModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      // Ignore clipboard permission errors
    }
    setShareToast(true);
    setTimeout(() => setShareToast(false), 2400);
  };

  const filteredUnits = useMemo(() => {
    const list = property.availableUnits.filter((unit) => {
      if (bedFilter === 'all') return true;
      return unit.beds === Number(bedFilter);
    });
    return [...list].sort((a, b) => (priceAsc ? a.price - b.price : b.price - a.price));
  }, [property.availableUnits, bedFilter, priceAsc]);

  const visibleAmenities = showAllAmenities
    ? property.amenities
    : property.amenities.slice(0, 6);
  const visibleFeatures = showAllFeatures
    ? property.apartmentFeatures
    : property.apartmentFeatures.slice(0, 6);

  const mosaicPhotos = [
    property.photos[0],
    property.photos[1] ?? property.photos[0],
    property.photos[2] ?? property.photos[0],
    property.photos[3] ?? property.photos[0],
    property.photos[4] ?? property.photos[0],
  ];

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const apiBase =
      process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';
    try {
      await fetch(`${apiBase}/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'agent',
          name: inquiryName.trim(),
          email: inquiryEmail.trim(),
          message: inquiryMessage.trim(),
          propertySlug: property.slug,
          unitNumber: activeUnit?.unitNumber,
        }),
      });
    } catch {
      // Handle network errors gracefully without breaking UI
    } finally {
      setInquirySubmitted(true);
    }
  };

  return (
    <main className="bg-white pt-20 text-[#0B1B4D]">
      {/* Share Toast */}
      <AnimatePresence>
        {shareToast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-6 right-6 z-50 rounded-full bg-[#0B1B4D] px-5 py-3 text-xs font-medium tracking-wide text-white shadow-xl"
          >
            Link copied to clipboard
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. 5-Photo Mosaic Header */}
      <section className="mx-auto max-w-[1440px] px-6 pt-4 md:px-14">
        <div className="mb-4 flex items-center gap-2 text-xs font-medium text-[#0B1B4D]/65">
          <Link href="/properties" className="hover:text-[#0B1B4D]">
            Properties
          </Link>
          <span>/</span>
          <span className="text-[#0B1B4D]">{property.title}</span>
        </div>

        <div className="relative grid grid-cols-1 gap-2 overflow-hidden rounded-sm md:h-[520px] md:grid-cols-4 md:grid-rows-2">
          {/* Large Left Hero Photo */}
          <button
            type="button"
            onClick={() => {
              setLightboxIndex(0);
              setLightboxOpen(true);
            }}
            className="group relative aspect-[16/10] w-full overflow-hidden bg-[#E8ECF4] md:col-span-2 md:row-span-2 md:aspect-auto md:h-full"
          >
            <Image
              src={mosaicPhotos[0]}
              alt={property.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </button>

          {/* Right 2x2 Grid */}
          {mosaicPhotos.slice(1, 5).map((src, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setLightboxIndex(idx + 1);
                setLightboxOpen(true);
              }}
              className="group relative hidden overflow-hidden bg-[#E8ECF4] md:block"
            >
              <Image
                src={src}
                alt={`${property.title} photo ${idx + 2}`}
                fill
                sizes="25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </button>
          ))}

          {/* Bottom-Right "18 photos" button */}
          <button
            type="button"
            onClick={() => {
              setLightboxIndex(0);
              setLightboxOpen(true);
            }}
            className="absolute bottom-4 right-4 z-10 flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-[#0B1B4D] shadow-lg backdrop-blur-sm transition-colors hover:bg-[#0B1B4D] hover:text-white"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              className="h-3.5 w-3.5"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="M21 15l-5-5L5 21" />
            </svg>
            <span>18 photos</span>
          </button>
        </div>
      </section>

      {/* 2. 2-Column Body Layout (Left Content + Right Sticky Leasing Agent Sidebar) */}
      <section className="mx-auto max-w-[1440px] px-6 py-12 md:px-14 md:py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <div className="space-y-14 lg:col-span-8">
            {/* Property Header */}
            <div className="border-b border-[#0B1B4D]/15 pb-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#0B1B4D]/60">
                    {property.neighborhood}
                  </p>
                  <h1 className="text-4xl font-medium tracking-tight text-[#0B1B4D] sm:text-5xl">
                    {property.title}
                  </h1>
                  <p className="mt-2 text-base text-[#0B1B4D]/75">{property.address}</p>
                </div>

                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-2 rounded-full border border-[#0B1B4D]/25 px-4 py-2 text-xs font-semibold text-[#0B1B4D] transition-colors hover:border-[#0B1B4D] hover:bg-[#0B1B4D] hover:text-white"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    className="h-3.5 w-3.5"
                  >
                    <circle cx="18" cy="5" r="3" />
                    <circle cx="6" cy="12" r="3" />
                    <circle cx="18" cy="19" r="3" />
                    <path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98" />
                  </svg>
                  <span>Share</span>
                </button>
              </div>

              {property.specialOffer && (
                <div className="mt-6 rounded-sm border border-[#B8D4FF] bg-[#EBF3FF] px-5 py-3.5 text-sm font-medium text-[#0B1B4D]">
                  {property.specialOffer}
                </div>
              )}
            </div>

            {/* Available Apartments Section */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.55 }}
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <h2 className="text-2xl font-medium tracking-tight text-[#0B1B4D] sm:text-3xl">
                  Available apartments
                </h2>

                <div className="flex flex-wrap gap-2">
                  {BEDROOM_TABS.map((tab) => {
                    const active = bedFilter === tab.value;
                    return (
                      <button
                        key={tab.value}
                        type="button"
                        onClick={() => setBedFilter(tab.value)}
                        className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
                          active
                            ? 'border-[#0B1B4D] bg-[#0B1B4D] text-white'
                            : 'border-[#0B1B4D]/20 text-[#0B1B4D] hover:border-[#0B1B4D]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="overflow-x-auto rounded-sm border border-[#0B1B4D]/15">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <thead className="border-b border-[#0B1B4D]/15 bg-[#F7F9FC] text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1B4D]/65">
                    <tr>
                      <th className="px-5 py-3.5">Apartment</th>
                      <th className="px-5 py-3.5">Floor plan</th>
                      <th className="px-5 py-3.5">Available</th>
                      <th className="px-5 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => setPriceAsc((prev) => !prev)}
                          className="inline-flex items-center gap-1 font-semibold uppercase tracking-[0.14em] text-[#0B1B4D]"
                        >
                          <span>Price</span>
                          <span>{priceAsc ? '↑' : '↓'}</span>
                        </button>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#0B1B4D]/10">
                    {filteredUnits.length === 0 ? (
                      <tr>
                        <td
                          colSpan={4}
                          className="px-5 py-8 text-center text-sm text-[#0B1B4D]/65"
                        >
                          No units match this bedroom filter.
                        </td>
                      </tr>
                    ) : (
                      filteredUnits.map((unit) => (
                        <tr
                          key={unit.id}
                          onClick={() => openUnitModal(unit)}
                          className="cursor-pointer transition-colors hover:bg-[#F7F9FC]"
                        >
                          <td className="px-5 py-4 font-medium text-[#0B1B4D]">
                            Unit {unit.unitNumber}
                          </td>
                          <td className="px-5 py-4 text-[#0B1B4D]/75">
                            {unit.bedsLabel} • {unit.baths} bath{unit.baths > 1 ? 's' : ''} •{' '}
                            {unit.sqft.toLocaleString()} sq ft
                          </td>
                          <td className="px-5 py-4">
                            <span className="inline-flex items-center rounded-full bg-[#E6F7ED] px-2.5 py-0.5 text-xs font-medium text-[#0D6832]">
                              {unit.availableDate}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-right font-semibold text-[#0B1B4D]">
                            {unit.priceLabel}/mo
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </motion.div>

            {/* About [Property] */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.55 }}
              className="border-t border-[#0B1B4D]/15 pt-10"
            >
              <h2 className="mb-4 text-2xl font-medium tracking-tight text-[#0B1B4D]">
                About {property.title}
              </h2>
              <p className="text-base leading-relaxed text-[#0B1B4D]/80">{property.about}</p>
              {aboutExpanded && (
                <p className="mt-4 text-base leading-relaxed text-[#0B1B4D]/80">
                  {property.aboutExtended}
                </p>
              )}
              <button
                type="button"
                onClick={() => setAboutExpanded((prev) => !prev)}
                className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1B4D] underline underline-offset-4"
              >
                {aboutExpanded ? 'Read less' : 'Read more'}
              </button>
            </motion.div>

            {/* Property Amenities */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.55 }}
              className="border-t border-[#0B1B4D]/15 pt-10"
            >
              <h2 className="mb-6 text-2xl font-medium tracking-tight text-[#0B1B4D]">
                Property amenities
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {visibleAmenities.map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm text-[#0B1B4D]/85">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F2F5FA] text-xs font-semibold text-[#0B1B4D]">
                      ✓
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              {property.amenities.length > 6 && (
                <button
                  type="button"
                  onClick={() => setShowAllAmenities((prev) => !prev)}
                  className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1B4D] underline underline-offset-4"
                >
                  {showAllAmenities ? 'Show less' : `Show all (${property.amenities.length})`}
                </button>
              )}
            </motion.div>

            {/* Apartments Features */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.55 }}
              className="border-t border-[#0B1B4D]/15 pt-10"
            >
              <h2 className="mb-6 text-2xl font-medium tracking-tight text-[#0B1B4D]">
                Apartments features
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {visibleFeatures.map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm text-[#0B1B4D]/85">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F2F5FA] text-xs font-semibold text-[#0B1B4D]">
                      •
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              {property.apartmentFeatures.length > 6 && (
                <button
                  type="button"
                  onClick={() => setShowAllFeatures((prev) => !prev)}
                  className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1B4D] underline underline-offset-4"
                >
                  {showAllFeatures
                    ? 'Show less'
                    : `Show all (${property.apartmentFeatures.length})`}
                </button>
              )}
            </motion.div>

            {/* Location Map */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.55 }}
              className="border-t border-[#0B1B4D]/15 pt-10"
            >
              <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-medium tracking-tight text-[#0B1B4D]">
                    Location Map
                  </h2>
                  <p className="mt-1 text-sm text-[#0B1B4D]/70">{property.address}</p>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(property.address)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-[#0B1B4D]/25 px-4 py-2 text-xs font-semibold text-[#0B1B4D] transition-colors hover:border-[#0B1B4D]"
                  >
                    Get directions
                  </a>
                  <button
                    type="button"
                    onClick={() => setMapExpanded((prev) => !prev)}
                    className="rounded-full bg-[#0B1B4D] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#142D7A]"
                  >
                    {mapExpanded ? 'Collapse map' : 'Expand map'}
                  </button>
                </div>
              </div>

              <div
                className={`relative overflow-hidden rounded-sm border border-[#0B1B4D]/15 bg-[#EAF0F9] transition-all duration-300 ${
                  mapExpanded ? 'h-[440px]' : 'h-[300px]'
                }`}
              >
                {/* Stylized NYC Street Grid */}
                <div
                  style={{
                    transform: `scale(${mapZoom}) ${map3D ? 'perspective(700px) rotateX(22deg)' : ''}`,
                  }}
                  className="absolute inset-0 transition-transform duration-300"
                >
                  <div className="h-full w-full bg-[linear-gradient(to_right,rgba(11,27,77,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(11,27,77,0.08)_1px,transparent_1px)] bg-[size:48px_48px]" />
                  <div className="absolute inset-y-0 left-[22%] w-10 bg-[#D7E4F8]/70" />
                  <div className="absolute inset-x-0 top-[42%] h-6 bg-white/80" />
                  <div className="absolute inset-y-0 left-[58%] w-5 bg-white/80" />

                  {/* Deep Navy Pin */}
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                    <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border-4 border-white bg-[#0B1B4D] text-xs font-bold text-white shadow-xl">
                      S
                    </div>
                    <span className="mt-2 inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#0B1B4D] shadow-md">
                      {property.title}
                    </span>
                  </div>
                </div>

                {/* 3D / + / - Controls */}
                <div className="absolute bottom-4 right-4 z-10 flex flex-col gap-1.5">
                  <button
                    type="button"
                    onClick={() => setMap3D((prev) => !prev)}
                    className={`flex h-9 w-9 items-center justify-center rounded-sm border text-xs font-bold shadow-sm transition-colors ${
                      map3D
                        ? 'border-[#0B1B4D] bg-[#0B1B4D] text-white'
                        : 'border-[#0B1B4D]/20 bg-white text-[#0B1B4D]'
                    }`}
                  >
                    3D
                  </button>
                  <button
                    type="button"
                    onClick={() => setMapZoom((z) => Math.min(1.4, Number((z + 0.15).toFixed(2))))}
                    aria-label="Zoom in"
                    className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#0B1B4D]/20 bg-white text-base font-semibold text-[#0B1B4D] shadow-sm hover:bg-[#F7F9FC]"
                  >
                    +
                  </button>
                  <button
                    type="button"
                    onClick={() => setMapZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))))}
                    aria-label="Zoom out"
                    className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#0B1B4D]/20 bg-white text-base font-semibold text-[#0B1B4D] shadow-sm hover:bg-[#F7F9FC]"
                  >
                    −
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Subways */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.55 }}
              className="border-t border-[#0B1B4D]/15 pt-10"
            >
              <h2 className="mb-5 text-2xl font-medium tracking-tight text-[#0B1B4D]">
                Subways
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {property.subways.map((sub, idx) => (
                  <div
                    key={`${sub.line}-${idx}`}
                    className="flex items-center gap-3.5 rounded-sm border border-[#0B1B4D]/10 bg-[#F7F9FC] px-4 py-3"
                  >
                    <span
                      style={{ backgroundColor: sub.color }}
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                    >
                      {sub.line}
                    </span>
                    <span className="text-sm font-medium text-[#0B1B4D]">{sub.station}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Leasing Office Hours */}
            <motion.div
              ref={officeHoursRef}
              id="office-hours"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.55 }}
              className="scroll-mt-24 border-t border-[#0B1B4D]/15 pt-10"
            >
              <h2 className="mb-5 text-2xl font-medium tracking-tight text-[#0B1B4D]">
                Leasing office hours
              </h2>
              <div className="divide-y divide-[#0B1B4D]/10 rounded-sm border border-[#0B1B4D]/15">
                {property.officeHours.map((row) => (
                  <div
                    key={row.day}
                    className="flex items-center justify-between px-5 py-3 text-sm"
                  >
                    <span className="font-medium text-[#0B1B4D]">{row.day}</span>
                    <span className="text-[#0B1B4D]/75">{row.hours}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* About the Neighborhood */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.55 }}
              className="border-t border-[#0B1B4D]/15 pt-10"
            >
              <h2 className="mb-4 text-2xl font-medium tracking-tight text-[#0B1B4D]">
                About the neighborhood
              </h2>
              <p className="text-base leading-relaxed text-[#0B1B4D]/80">
                {property.neighborhoodAbout}
              </p>
            </motion.div>

            {/* Interactive FAQs Accordion */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.55 }}
              className="border-t border-[#0B1B4D]/15 pt-10"
            >
              <h2 className="mb-6 text-2xl font-medium tracking-tight text-[#0B1B4D]">FAQs</h2>
              <div className="divide-y divide-[#0B1B4D]/15 border-y border-[#0B1B4D]/15">
                {property.faqs.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div key={faq.question}>
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between py-5 text-left text-base font-medium text-[#0B1B4D]"
                      >
                        <span>{faq.question}</span>
                        <span className="ml-4 text-lg text-[#0B1B4D]/60">
                          {isOpen ? '−' : '+'}
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <p className="pb-5 text-sm leading-relaxed text-[#0B1B4D]/75">
                              {faq.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Right Sticky Leasing Agent Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-sm border border-[#0B1B4D]/15 bg-white p-7 shadow-lg">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0B1B4D]/60">
                  Contact info
                </span>
                <button
                  type="button"
                  onClick={() =>
                    officeHoursRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }
                  className="text-xs font-semibold text-[#0B1B4D] underline underline-offset-4"
                >
                  View office hours
                </button>
              </div>

              <div className="mb-6 flex items-center gap-4 border-b border-[#0B1B4D]/10 pb-6">
                <div className="relative h-14 w-14 overflow-hidden rounded-full bg-[#E8ECF4]">
                  <Image
                    src={property.leasingAgent.avatar}
                    alt={property.leasingAgent.name}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-base font-semibold text-[#0B1B4D]">
                    {property.leasingAgent.name}
                  </p>
                  <p className="text-xs text-[#0B1B4D]/65">{property.leasingAgent.title}</p>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setInquirySubmitted(false);
                    setContactOpen(true);
                  }}
                  className="w-full rounded-full bg-[#0B1B4D] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#142D7A]"
                >
                  Contact agent
                </button>

                <Link
                  href="/contact"
                  className="block w-full rounded-full border border-[#0B1B4D] px-6 py-3.5 text-center text-sm font-medium text-[#0B1B4D] transition-colors hover:bg-[#0B1B4D] hover:text-white"
                >
                  Apply now
                </Link>
              </div>

              <div className="mt-6 border-t border-[#0B1B4D]/10 pt-5 text-center">
                <a
                  href={`tel:${property.leasingAgent.phone.replace(/[^\d+]/g, '')}`}
                  className="text-sm font-semibold text-[#0B1B4D] hover:underline"
                >
                  {property.leasingAgent.phone}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* 3. Bottom Similar Properties Section */}
      <section className="border-t border-[#0B1B4D]/15 bg-[#F7F9FC] px-6 py-20 md:px-14 md:py-24">
        <div className="mx-auto max-w-[1440px]">
          <h2 className="mb-10 text-3xl font-medium tracking-tight text-[#0B1B4D] sm:text-4xl">
            Similar properties
          </h2>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {similarProperties.map((item) => {
              const lowestPrice = Math.min(...item.availableUnits.map((u) => u.price));
              return (
                <Link
                  key={item.slug}
                  href={`/properties/${item.slug}`}
                  className="group block"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#E8ECF4]">
                    <Image
                      src={item.photos[0]}
                      alt={item.title}
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-4 text-lg font-medium text-[#0B1B4D]">{item.title}</h3>
                  <p className="mt-1 text-xs text-[#0B1B4D]/70">
                    {item.neighborhood} • From ${lowestPrice.toLocaleString()}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Photo Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-6 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="absolute right-6 top-6 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white hover:bg-white/25"
            >
              Close ✕
            </button>
            <div className="relative h-[70vh] w-full max-w-5xl overflow-hidden rounded-sm">
              <Image
                src={property.photos[lightboxIndex] ?? property.photos[0]}
                alt={`${property.title} gallery`}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <div className="absolute bottom-8 flex items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((i) => (i - 1 + property.photos.length) % property.photos.length)
                }
                className="rounded-full bg-white/15 px-5 py-2 text-sm text-white hover:bg-white/25"
              >
                ← Prev
              </button>
              <span className="text-xs text-white/80">
                {lightboxIndex + 1} / {property.photos.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex((i) => (i + 1) % property.photos.length)}
                className="rounded-full bg-white/15 px-5 py-2 text-sm text-white hover:bg-white/25"
              >
                Next →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Contact Agent Inline Inquiry Modal */}
      <AnimatePresence>
        {contactOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#061133]/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="w-full max-w-md rounded-sm bg-white p-7 shadow-2xl"
            >
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-xl font-medium text-[#0B1B4D]">
                  Contact {property.leasingAgent.name}
                </h3>
                <button
                  type="button"
                  onClick={() => setContactOpen(false)}
                  className="text-sm font-semibold text-[#0B1B4D]/60 hover:text-[#0B1B4D]"
                >
                  ✕
                </button>
              </div>

              {inquirySubmitted ? (
                <div className="py-6 text-center">
                  <p className="text-base font-medium text-[#0B1B4D]">
                    Thank you! Your inquiry for {property.title} has been sent.
                  </p>
                  <button
                    type="button"
                    onClick={() => setContactOpen(false)}
                    className="mt-6 rounded-full bg-[#0B1B4D] px-6 py-2.5 text-xs font-semibold text-white"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-4">
                  <input
                    type="text"
                    required
                    placeholder="Full name"
                    value={inquiryName}
                    onChange={(e) => setInquiryName(e.target.value)}
                    className="w-full rounded-sm border border-[#0B1B4D]/20 px-4 py-2.5 text-sm text-[#0B1B4D] focus:border-[#0B1B4D] focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email address"
                    value={inquiryEmail}
                    onChange={(e) => setInquiryEmail(e.target.value)}
                    className="w-full rounded-sm border border-[#0B1B4D]/20 px-4 py-2.5 text-sm text-[#0B1B4D] focus:border-[#0B1B4D] focus:outline-none"
                  />
                  <textarea
                    rows={3}
                    required
                    placeholder={`I'd like to schedule a tour at ${property.title}...`}
                    value={inquiryMessage}
                    onChange={(e) => setInquiryMessage(e.target.value)}
                    className="w-full rounded-sm border border-[#0B1B4D]/20 px-4 py-2.5 text-sm text-[#0B1B4D] focus:border-[#0B1B4D] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#0B1B4D] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#142D7A]"
                  >
                    Send message
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Unit Detail Overlay Modal */}
      <AnimatePresence>
        {activeUnit && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#061133]/75 p-4 backdrop-blur-md md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="relative flex max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-sm bg-white shadow-2xl"
            >
              {/* Sticky Modal Top Bar */}
              <div className="flex items-center justify-between border-b border-[#0B1B4D]/15 bg-white px-6 py-4">
                <button
                  type="button"
                  onClick={closeUnitModal}
                  className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1B4D] hover:opacity-75"
                >
                  &lt; Back
                </button>
                <span className="text-sm font-semibold text-[#0B1B4D]">
                  Unit {activeUnit.unitNumber}
                </span>
                <button
                  type="button"
                  onClick={handleShare}
                  className="rounded-full border border-[#0B1B4D]/20 px-4 py-1.5 text-xs font-semibold text-[#0B1B4D] hover:border-[#0B1B4D]"
                >
                  Share
                </button>
              </div>

              {/* Modal Body */}
              <div className="grid flex-1 grid-cols-1 gap-10 overflow-y-auto p-6 md:p-8 lg:grid-cols-12">
                {/* Left Scrollable Column */}
                <div className="space-y-8 lg:col-span-8">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#E8ECF4]">
                    {unitMediaTab === 'floorplan' ? (
                      <Image
                        src={activeUnit.floorPlanImage}
                        alt={`Unit ${activeUnit.unitNumber} floor plan`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 720px"
                        className="object-cover"
                      />
                    ) : (
                      <Image
                        src={activeUnit.gallery[unitPhotoIdx] ?? activeUnit.gallery[0]}
                        alt={`Unit ${activeUnit.unitNumber}`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 720px"
                        className="object-cover"
                      />
                    )}

                    {/* View-Switcher Pills */}
                    <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setUnitMediaTab('photos');
                          setUnitPhotoIdx((i) => (i + 1) % activeUnit.gallery.length);
                        }}
                        className={`rounded-full px-4 py-1.5 text-xs font-semibold shadow-md transition-colors ${
                          unitMediaTab === 'photos'
                            ? 'bg-[#0B1B4D] text-white'
                            : 'bg-white/95 text-[#0B1B4D]'
                        }`}
                      >
                        17 photos
                      </button>
                      <button
                        type="button"
                        onClick={() => setUnitMediaTab('floorplan')}
                        className={`rounded-full px-4 py-1.5 text-xs font-semibold shadow-md transition-colors ${
                          unitMediaTab === 'floorplan'
                            ? 'bg-[#0B1B4D] text-white'
                            : 'bg-white/95 text-[#0B1B4D]'
                        }`}
                      >
                        Floor plan
                      </button>
                      <button
                        type="button"
                        onClick={() => setUnitMediaTab('tour')}
                        className={`rounded-full px-4 py-1.5 text-xs font-semibold shadow-md transition-colors ${
                          unitMediaTab === 'tour'
                            ? 'bg-[#0B1B4D] text-white'
                            : 'bg-white/95 text-[#0B1B4D]'
                        }`}
                      >
                        3D tour
                      </button>
                    </div>
                  </div>

                  <div>
                    <span className="inline-flex items-center rounded-full bg-[#E6F7ED] px-3 py-1 text-xs font-semibold text-[#0D6832]">
                      {activeUnit.availableDate}
                    </span>
                    <div className="mt-3 flex flex-wrap items-baseline justify-between gap-4">
                      <h3 className="text-3xl font-medium tracking-tight text-[#0B1B4D]">
                        {property.title} — Unit {activeUnit.unitNumber}
                      </h3>
                      <span className="text-2xl font-semibold text-[#0B1B4D]">
                        {activeUnit.priceLabel}/mo
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-[#0B1B4D]/70">
                      {activeUnit.bedsLabel} • {activeUnit.baths} bath
                      {activeUnit.baths > 1 ? 's' : ''} • {activeUnit.sqft.toLocaleString()} sq ft
                    </p>

                    <div className="mt-5 rounded-sm border border-[#B8D4FF] bg-[#EBF3FF] px-4 py-3 text-sm font-medium text-[#0B1B4D]">
                      {activeUnit.leaseTerm}
                    </div>
                  </div>

                  <div>
                    <h4 className="mb-2 text-lg font-medium text-[#0B1B4D]">
                      About the apartment
                    </h4>
                    <p className="text-sm leading-relaxed text-[#0B1B4D]/80">
                      {activeUnit.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="mb-3 text-lg font-medium text-[#0B1B4D]">
                      Apartments features
                    </h4>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {property.apartmentFeatures.map((feat) => (
                        <div key={feat} className="text-sm text-[#0B1B4D]/80">
                          • {feat}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="mb-3 text-lg font-medium text-[#0B1B4D]">
                      Property amenities
                    </h4>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {property.amenities.map((amenity) => (
                        <div key={amenity} className="text-sm text-[#0B1B4D]/80">
                          ✓ {amenity}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="mb-3 text-lg font-medium text-[#0B1B4D]">
                      Leasing office hours
                    </h4>
                    <div className="divide-y divide-[#0B1B4D]/10 rounded-sm border border-[#0B1B4D]/15">
                      {property.officeHours.map((row) => (
                        <div
                          key={row.day}
                          className="flex items-center justify-between px-4 py-2 text-xs"
                        >
                          <span className="font-medium text-[#0B1B4D]">{row.day}</span>
                          <span className="text-[#0B1B4D]/75">{row.hours}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="mb-3 text-lg font-medium text-[#0B1B4D]">FAQs</h4>
                    <div className="space-y-3">
                      {property.faqs.map((faq) => (
                        <div
                          key={faq.question}
                          className="rounded-sm border border-[#0B1B4D]/10 bg-[#F7F9FC] p-4"
                        >
                          <p className="text-sm font-medium text-[#0B1B4D]">{faq.question}</p>
                          <p className="mt-1 text-xs leading-relaxed text-[#0B1B4D]/75">
                            {faq.answer}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Sticky Agent Card inside Modal */}
                <div className="lg:col-span-4">
                  <div className="sticky top-0 rounded-sm border border-[#0B1B4D]/15 bg-[#F7F9FC] p-6">
                    <div className="mb-5 flex items-center gap-3.5">
                      <div className="relative h-12 w-12 overflow-hidden rounded-full bg-[#E8ECF4]">
                        <Image
                          src={property.leasingAgent.avatar}
                          alt={property.leasingAgent.name}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#0B1B4D]">
                          {property.leasingAgent.name}
                        </p>
                        <p className="text-xs text-[#0B1B4D]/65">
                          {property.leasingAgent.title}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <button
                        type="button"
                        onClick={() => {
                          setInquirySubmitted(false);
                          setContactOpen(true);
                        }}
                        className="w-full rounded-full bg-[#0B1B4D] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#142D7A]"
                      >
                        Contact agent
                      </button>
                      <Link
                        href="/contact"
                        className="block w-full rounded-full border border-[#0B1B4D] px-5 py-3 text-center text-sm font-medium text-[#0B1B4D] transition-colors hover:bg-[#0B1B4D] hover:text-white"
                      >
                        Apply now
                      </Link>
                    </div>

                    <div className="mt-5 border-t border-[#0B1B4D]/10 pt-4 text-center">
                      <a
                        href={`tel:${property.leasingAgent.phone.replace(/[^\d+]/g, '')}`}
                        className="text-sm font-semibold text-[#0B1B4D] hover:underline"
                      >
                        {property.leasingAgent.phone}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default function PropertyDetailPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <PropertyDetailContent />
    </Suspense>
  );
}
