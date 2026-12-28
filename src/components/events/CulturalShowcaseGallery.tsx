"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Mic2,
  Sparkles,
  Star,
  X,
} from "lucide-react";

interface GalleryItem {
  src: string;
  label: string;
  caption: string;
  group: "Singing" | "Dance" | "Celebrity Spotlight";
  position?: string;
}

const SINGING_PHOTOS: GalleryItem[] = [
  {
    src: "/images/culturals/singing-1.webp",
    label: "Live Vocal Performance",
    caption: "Soulful melodies filling the NEC main stage",
    group: "Singing",
    position: "object-[50%_18%]",
  },
  {
    src: "/images/culturals/singing-2.webp",
    label: "Main Stage Concert",
    caption: "Full-house singing showcase under the festival lights",
    group: "Singing",
    position: "object-center",
  },
  {
    src: "/images/culturals/singing-3.webp",
    label: "Stage Vocalist",
    caption: "Electrifying crowd engagement & live vocals",
    group: "Singing",
    position: "object-[50%_16%]",
  },
];

const DANCE_PHOTOS: GalleryItem[] = [
  {
    src: "/images/culturals/dance-1.webp",
    label: "Synchronized Dance Crew",
    caption: "High-energy student troupe commanding the stage",
    group: "Dance",
    position: "object-[50%_22%]",
  },
  {
    src: "/images/culturals/dance-2.webp",
    label: "Group Stage Act",
    caption: "Vibrant beats & unforgettable cultural moments",
    group: "Dance",
    position: "object-[50%_20%]",
  },
  {
    src: "/images/culturals/dance-3.webp",
    label: "Lead & Troupe Choreography",
    caption: "Precision choreography framed by glowing stage visuals",
    group: "Dance",
    position: "object-[50%_16%]",
  },
];

const CELEBRITY_PHOTOS: GalleryItem[] = [
  {
    src: "/images/culturals/celebrity-1.webp",
    label: "Special Celebrity Guest",
    caption: "Heartfelt daytime stage interaction during our past festival",
    group: "Celebrity Spotlight",
    position: "object-[50%_16%]",
  },
  {
    src: "/images/culturals/celebrity-2.webp",
    label: "Star Appearance on Stage",
    caption: "Unforgettable waves & applause from the NEC crowd",
    group: "Celebrity Spotlight",
    position: "object-[50%_15%]",
  },
  {
    src: "/images/culturals/celebrity-3.webp",
    label: "Media & Press Interaction",
    caption: "Speaking with press & media teams during the campus visit",
    group: "Celebrity Spotlight",
    position: "object-[50%_22%]",
  },
  {
    src: "/images/culturals/celebrity-4.webp",
    label: "Dignitaries & Special Guest",
    caption: "Seated on stage alongside NEC leadership & festival guests",
    group: "Celebrity Spotlight",
    position: "object-[50%_20%]",
  },
];

const ALL_PHOTOS: GalleryItem[] = [
  ...SINGING_PHOTOS,
  ...DANCE_PHOTOS,
  ...CELEBRITY_PHOTOS,
];

export function CulturalShowcaseGallery() {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

  React.useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % ALL_PHOTOS.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + ALL_PHOTOS.length) % ALL_PHOTOS.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex]);

  const offsetDance = SINGING_PHOTOS.length;
  const offsetCelebrity = SINGING_PHOTOS.length + DANCE_PHOTOS.length;

  return (
    <div className="space-y-12">
      {/* Intro Notice */}
      <div className="rounded-[24px] border border-brand-orange/30 bg-gradient-to-br from-[#260B38] via-[#1e0b2a] to-[#17091F] p-7 sm:p-9">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-full border border-brand-gold/40 bg-brand-gold/10 px-3 py-1 font-display text-[10px] font-bold uppercase tracking-[0.18em] text-brand-gold">
            Conducted by College
          </span>
          <span className="rounded-full border border-brand-orange/40 bg-brand-orange/15 px-3 py-1 font-display text-[10px] font-bold uppercase tracking-[0.18em] text-[#ff9370]">
            Daytime Showcase
          </span>
          <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-secondary">
            8–9 January 2027
          </span>
        </div>
        <h2 className="mt-4 font-heading text-3xl font-bold text-white sm:text-4xl">
          Cultural Celebrations &amp; Stage Highlights
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
          Conducted exclusively by our college during the daytime. Relive our past stage highlights across Singing, Dance, and Celebrity Appearances as we get ready for 8–9 January 2027.
        </p>
      </div>

      {/* 01 — SINGING */}
      <section aria-labelledby="cultural-singing-heading">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-gold/35 bg-brand-gold/10 text-brand-gold">
              <Mic2 className="h-5 w-5" />
            </span>
            <div>
              <span className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-gold">
                01 &middot; Vocal Stage
              </span>
              <h3
                id="cultural-singing-heading"
                className="font-heading text-2xl font-bold text-white"
              >
                Singing Highlights
              </h3>
            </div>
          </div>
          <span className="text-xs text-ink-muted">Click any photo to enlarge</span>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {SINGING_PHOTOS.map((photo, idx) => (
            <motion.button
              key={photo.src}
              type="button"
              onClick={() => setActiveIndex(idx)}
              initial={{ opacity: 0.92, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="group block w-full overflow-hidden rounded-[20px] border border-white/10 bg-[#1e0b2a] p-0 text-left transition-colors hover:border-brand-gold/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#14071c]">
                <Image
                  src={photo.src}
                  alt={photo.label}
                  fill
                  loading="eager"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className={`${photo.position ?? "object-top"} object-cover transition-transform duration-700 ease-out group-hover:scale-105`}
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17091F]/92 via-[#17091F]/20 to-transparent"
                  aria-hidden="true"
                />
                <span className="pointer-events-none absolute left-3.5 top-3.5 rounded-full border border-brand-gold/40 bg-[#17091F]/70 px-2.5 py-0.5 font-display text-[10px] font-bold uppercase tracking-[0.16em] text-brand-gold backdrop-blur-md">
                  Singing
                </span>
                <span className="pointer-events-none absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#17091F]/65 text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" />
                </span>
                <div className="pointer-events-none absolute inset-x-4 bottom-3.5">
                  <h4 className="font-heading text-base font-bold text-white">
                    {photo.label}
                  </h4>
                  <p className="mt-0.5 text-xs text-ink-secondary/95">
                    {photo.caption}
                  </p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* 02 — DANCE */}
      <section aria-labelledby="cultural-dance-heading">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-orange/35 bg-brand-orange/15 text-[#ff9370]">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <span className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ff9370]">
                02 &middot; Rhythm &amp; Energy
              </span>
              <h3
                id="cultural-dance-heading"
                className="font-heading text-2xl font-bold text-white"
              >
                Dance Performances
              </h3>
            </div>
          </div>
          <span className="text-xs text-ink-muted">Past fest stage moments</span>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {DANCE_PHOTOS.map((photo, idx) => (
            <motion.button
              key={photo.src}
              type="button"
              onClick={() => setActiveIndex(offsetDance + idx)}
              initial={{ opacity: 0.92, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="group block w-full overflow-hidden rounded-[20px] border border-white/10 bg-[#1e0b2a] p-0 text-left transition-colors hover:border-brand-orange/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#14071c]">
                <Image
                  src={photo.src}
                  alt={photo.label}
                  fill
                  loading="eager"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className={`${photo.position ?? "object-top"} object-cover transition-transform duration-700 ease-out group-hover:scale-105`}
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17091F]/92 via-[#17091F]/20 to-transparent"
                  aria-hidden="true"
                />
                <span className="pointer-events-none absolute left-3.5 top-3.5 rounded-full border border-brand-orange/45 bg-[#17091F]/70 px-2.5 py-0.5 font-display text-[10px] font-bold uppercase tracking-[0.16em] text-[#ff9370] backdrop-blur-md">
                  Dance
                </span>
                <span className="pointer-events-none absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#17091F]/65 text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" />
                </span>
                <div className="pointer-events-none absolute inset-x-4 bottom-3.5">
                  <h4 className="font-heading text-base font-bold text-white">
                    {photo.label}
                  </h4>
                  <p className="mt-0.5 text-xs text-ink-secondary/95">
                    {photo.caption}
                  </p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* 03 — CELEBRITY SPOTLIGHT (Highlighted) */}
      <section
        aria-labelledby="cultural-celebrity-heading"
        className="relative overflow-hidden rounded-[26px] border border-brand-gold/40 bg-gradient-to-br from-[#2a0c3d] via-[#1c0926] to-[#17091F] p-6 shadow-[0_28px_70px_-30px_rgba(255,201,40,0.3)] sm:p-8"
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] overflow-hidden bg-white/10"
          aria-hidden="true"
        >
          <div className="h-full w-1/3 animate-beam-travel rounded-full bg-gradient-to-r from-transparent via-brand-gold to-brand-orange" />
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-brand-gold/50 bg-brand-gold/15 text-brand-gold shadow-[0_0_24px_rgba(255,201,40,0.28)]">
              <Star className="h-5 w-5 fill-brand-gold/70" />
            </span>
            <div>
              <span className="font-display text-[10px] font-bold uppercase tracking-[0.22em] text-brand-gold">
                03 &middot; Grand Highlight
              </span>
              <h3
                id="cultural-celebrity-heading"
                className="font-heading text-2xl font-bold text-white sm:text-3xl"
              >
                Celebrity Spotlight
              </h3>
            </div>
          </div>
          <span className="rounded-full border border-brand-gold/45 bg-brand-gold/15 px-3.5 py-1 font-display text-[10px] font-bold uppercase tracking-[0.18em] text-brand-gold">
            Star Moments &middot; Past Edition
          </span>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {CELEBRITY_PHOTOS.map((photo, idx) => (
            <motion.button
              key={photo.src}
              type="button"
              onClick={() => setActiveIndex(offsetCelebrity + idx)}
              initial={{ opacity: 0.94, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -5 }}
              className="group block w-full overflow-hidden rounded-[22px] border border-brand-gold/35 bg-[#14071c] p-0 text-left shadow-[0_20px_50px_-22px_rgba(0,0,0,0.9)] transition-all hover:border-brand-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#14071c]">
                <Image
                  src={photo.src}
                  alt={photo.label}
                  fill
                  loading="eager"
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={`${photo.position ?? "object-top"} object-cover transition-transform duration-700 ease-out group-hover:scale-105`}
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(15, 5, 22, 0.86) 0%, rgba(15, 5, 22, 0.18) 30%, transparent 65%)" }}
                  aria-hidden="true"
                />
                <span className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-brand-gold/60 bg-[#17091F]/75 px-3 py-1 font-display text-[10px] font-bold uppercase tracking-[0.18em] text-brand-gold backdrop-blur-md">
                  <Star className="h-3 w-3 fill-brand-gold" />
                  Celebrity
                </span>
                <span className="pointer-events-none absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[#17091F]/65 text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" />
                </span>
                <div className="pointer-events-none absolute inset-x-5 bottom-4">
                  <h4 className="font-heading text-xl font-bold text-white">
                    {photo.label}
                  </h4>
                  <p className="mt-1 text-xs text-ink-secondary/95">
                    {photo.caption}
                  </p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Shared Lightbox Modal */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-[#0d0414]/92 p-4 backdrop-blur-md sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={ALL_PHOTOS[activeIndex].label}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close photo preview"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#1e0b2a]/90 text-white hover:border-brand-gold hover:text-brand-gold sm:right-6 sm:top-6"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex(
                  (activeIndex - 1 + ALL_PHOTOS.length) % ALL_PHOTOS.length
                );
              }}
              aria-label="Previous photo"
              className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#1e0b2a]/90 text-white hover:border-brand-gold hover:text-brand-gold sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl overflow-hidden rounded-[22px] border border-white/15 bg-[#17091F] shadow-2xl"
            >
              <div className="relative aspect-[16/10] w-full bg-black">
                <Image
                  src={ALL_PHOTOS[activeIndex].src}
                  alt={ALL_PHOTOS[activeIndex].label}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-6 py-4">
                <div>
                  <span className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-brand-gold">
                    {ALL_PHOTOS[activeIndex].group}
                  </span>
                  <h4 className="font-heading text-lg font-bold text-white">
                    {ALL_PHOTOS[activeIndex].label}
                  </h4>
                  <p className="text-xs text-ink-secondary">
                    {ALL_PHOTOS[activeIndex].caption}
                  </p>
                </div>
                <span className="font-display text-xs font-semibold tracking-[0.18em] text-brand-gold">
                  {activeIndex + 1} / {ALL_PHOTOS.length}
                </span>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((activeIndex + 1) % ALL_PHOTOS.length);
              }}
              aria-label="Next photo"
              className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#1e0b2a]/90 text-white hover:border-brand-gold hover:text-brand-gold sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
