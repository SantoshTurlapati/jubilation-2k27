"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EventCard } from "@/components/events/EventCard";
import { Button } from "@/components/ui/button";
import type { FestivalEvent } from "@/types/festival";

export function FeaturedEventsSection({ events }: { events: FestivalEvent[] }) {
  const visibleEvents = events.filter((e) => e.isFeatured).slice(0, 6);

  return (
    <section className="relative border-t border-white/10 bg-bg-primary py-24 lg:py-32">
      <div className="container-festival">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="eyebrow">
              <span className="h-px w-8 bg-brand-gold" />
              Featured Competitions
            </span>
            <h2 className="mt-4 font-heading text-4xl font-bold tracking-[-0.025em] text-white sm:text-5xl">
              Step into the arena.
            </h2>
          </div>

        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button asChild variant="secondary" size="lg">
            <Link href="/events">
              Explore Complete Event Directory
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
