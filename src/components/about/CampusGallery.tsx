"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, MapPin, X } from "lucide-react";

const CAMPUS_PHOTOS = [
  {
    src: "/images/campus/campus-gate.jpg",
    title: "Main Entrance Arch",
    subtitle: "Welcoming students & guests to Narasaraopeta Engineering College",
    position: "object-center",
  },
  {
    src: "/images/campus/campus-admin.jpg",
    title: "Administrative Block",
    subtitle: "The heart of academic leadership & campus hospitality",
    position: "object-center",
  },
  {
    src: "/images/campus/campus-aerial.jpg",
    title: "Aerial Campus View",
    subtitle: "Expansive green campus set in Palnadu District, Andhra Pradesh",
    position: "object-center",
  },
  {
    src: "/images/campus/campus-block3.jpg",
    title: "Block 3 — Academic Wing",
    subtitle: "Home to technical events, classrooms & student innovation spaces",
    position: "object-center",
  },
] as const;

export function CampusGallery() {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

  React.useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % CAMPUS_PHOTOS.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + CAMPUS_PHOTOS.length) % CAMPUS_PHOTOS.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex]);

  return (
    <section aria-label="NEC Campus Gallery" className="mt-12">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="eyebrow">
            <MapPin className="h-3.5 w-3.5" />
            Our Campus
          </span>
          <h2 className="mt-2 font-heading text-2xl font-bold text-white sm:text-3xl">
            Inside Narasaraopeta Engineering College
          </h2>
        </div>
        <p className="text-xs text-ink-muted">Click any photo to view full size</p>
      </div>

      {/* 4 Campus Photos with subtle staggered reveal & gentle living drift */}
      <div className="grid gap-5 sm:grid-cols-2">
        {CAMPUS_PHOTOS.map((photo, idx) => (
          <motion.button
            key={photo.src}
            type="button"
            onClick={() => setActiveIndex(idx)}
            initial={{ opacity: 0.92, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: idx * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -4 }}
            className="group block w-full overflow-hidden rounded-[22px] border border-white/10 bg-[#1e0b2a] p-0 text-left shadow-[0_20px_50px_-24px_rgba(0,0,0,0.85)] transition-colors duration-300 hover:border-brand-gold/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#14071c]">
              <motion.div
                animate={{
                  scale: [1.01, 1.045, 1.01],
                }}
                transition={{
                  duration: 12 + idx * 1.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative h-full w-full"
              >
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  priority={idx < 2}
                  loading="eager"
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className={`${photo.position} object-cover transition-transform duration-700 ease-out group-hover:scale-105`}
                />
              </motion.div>

              {/* Clean dark gradient vignette matching festival theme */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17091F]/90 via-[#17091F]/20 to-transparent transition-opacity duration-300 group-hover:from-[#17091F]/95"
                aria-hidden="true"
              />

              {/* Top index & expand hint */}
              <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between">
                <span className="rounded-full border border-white/20 bg-[#17091F]/65 px-2.5 py-1 font-display text-[10px] font-bold tracking-[0.18em] text-brand-gold backdrop-blur-md">
                  0{idx + 1}
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#17091F]/65 text-white/90 opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </div>

              {/* Bottom caption */}
              <div className="pointer-events-none absolute inset-x-5 bottom-4">
                <h3 className="font-heading text-lg font-bold text-white sm:text-xl">
                  {photo.title}
                </h3>
                <p className="mt-0.5 text-xs text-ink-secondary/95">
                  {photo.subtitle}
                </p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Lightbox Modal */}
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
            aria-label={CAMPUS_PHOTOS[activeIndex].title}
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
                  (activeIndex - 1 + CAMPUS_PHOTOS.length) % CAMPUS_PHOTOS.length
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
                  src={CAMPUS_PHOTOS[activeIndex].src}
                  alt={CAMPUS_PHOTOS[activeIndex].title}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-6 py-4">
                <div>
                  <h4 className="font-heading text-lg font-bold text-white">
                    {CAMPUS_PHOTOS[activeIndex].title}
                  </h4>
                  <p className="text-xs text-ink-secondary">
                    {CAMPUS_PHOTOS[activeIndex].subtitle}
                  </p>
                </div>
                <span className="font-display text-xs font-semibold tracking-[0.18em] text-brand-gold">
                  {activeIndex + 1} / {CAMPUS_PHOTOS.length}
                </span>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((activeIndex + 1) % CAMPUS_PHOTOS.length);
              }}
              aria-label="Next photo"
              className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#1e0b2a]/90 text-white hover:border-brand-gold hover:text-brand-gold sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
