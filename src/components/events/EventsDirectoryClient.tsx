"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { EventCard } from "@/components/events/EventCard";
import { CulturalShowcaseGallery } from "@/components/events/CulturalShowcaseGallery";
import type { CategoryRecord, DepartmentRecord, FestivalEvent } from "@/types/festival";

const fallbackImages: Record<string, string> = {
  CIVIL: "/images/cat-technical.jpg", EEE: "/images/cat-technical.jpg", MECH: "/images/cat-technical.jpg", ECE: "/images/cat-technical.jpg", CSE_IT_MCA: "/images/cat-technical.jpg",
  MBA: "/images/cat-management.jpg", NIPS: "/images/cat-pharmacy.jpg", SPORTS: "/images/cat-sports.jpg", CULTURAL: "/images/cat-cultural.jpg",
};
const accents: Record<string, string> = {
  CIVIL: "#FDBA74", EEE: "#FDE047", MECH: "#FB923C", ECE: "#67E8F9", CSE_IT_MCA: "#C4B5FD", MBA: "#F9A8D4", NIPS: "#86EFAC", SPORTS: "#FACC15", CULTURAL: "#FDA4AF",
};

export function EventsDirectoryClient({events, departments}: {events: FestivalEvent[]; categories: CategoryRecord[]; departments: DepartmentRecord[]}) {
  const params = useSearchParams();
  const code = (params.get("department") ?? "").toUpperCase();
  const categoryDepartments: Record<string, string> = { cultural: "CULTURAL", sports: "SPORTS", management: "MBA", pharmacy: "NIPS" };
  const selected = departments.find(d => d.code === (code || categoryDepartments[params.get("category") ?? ""]));
  const ordered = [...departments].sort((a,b) => a.sortOrder-b.sortOrder);
  const visibleEvents = selected ? events.filter(e=>e.departmentCode===selected.code) : [];
  const groups = ordered.map(department => ({department, all: events.filter(e=>e.departmentCode===department.code)}));
  const href = (department: string) => "/events?department="+encodeURIComponent(department);

  return <div className="space-y-8">
    {selected ? <section aria-label={selected.name+" events"} className="space-y-6">
      <Link href="/events" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-gold hover:underline"><ArrowLeft className="h-4 w-4"/>All departments</Link>
      <div className="flex flex-wrap items-end justify-between gap-4 rounded-[24px] border border-white/10 bg-gradient-to-br from-[#2d1040] to-[#17091f] p-6 sm:p-8">
        <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-gold">{selected.shortName}</p><h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">{selected.name}</h2>{selected.subLabel && <p className="mt-2 text-sm text-ink-secondary">{selected.subLabel}</p>}<p className="mt-3 text-sm font-semibold text-brand-gold">{selected.code === "CULTURAL" ? "College cultural showcase" : visibleEvents.length+" competitions"}</p></div>
      </div>
      {selected.code === "CULTURAL" ? <CulturalShowcaseGallery/> : visibleEvents.length ? <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{visibleEvents.map(event=><EventCard key={event.id} event={event}/>)}</div> : <div className="rounded-2xl border border-white/10 p-10 text-center text-ink-secondary">No events currently listed for this department.</div>}
    </section> : <section aria-label="Department directory" className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3"><div><h2 className="font-display text-3xl font-bold text-white sm:text-4xl">Choose your department</h2><p className="mt-2 text-sm text-ink-secondary">Select a department to view its competitions.</p></div><p className="text-sm font-medium text-ink-secondary">{groups.length} groups · {events.length} competitions</p></div>
      {groups.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{groups.map(({department:d,all})=>{
        const image = all.find(e=>e.image)?.image || fallbackImages[d.code] || "/images/cat-technical.jpg";
        const accent = accents[d.code] || "#FFC928";
        return <Link key={d.code} href={href(d.code)} className="group relative isolate flex min-h-[240px] flex-col justify-between overflow-hidden rounded-[24px] border border-white/15 bg-[#1e0b2a] p-5 shadow-xl transition duration-300 hover:-translate-y-1 hover:border-brand-gold focus-visible:outline-brand-gold sm:min-h-[275px] sm:p-6">
          <Image src={image} alt="" fill sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw" className="-z-20 object-cover opacity-60 transition-transform duration-500 group-hover:scale-105"/>
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#120619] via-[#17091f]/85 to-[#17091f]/25" aria-hidden="true"/>
          <div className="flex items-center justify-between gap-2"><span className="rounded-full border border-white/25 bg-black/35 px-3 py-1.5 text-xs font-bold uppercase tracking-widest" style={{color:accent}}>{d.shortName}</span><span className="rounded-full bg-black/55 px-3 py-1.5 text-xs font-semibold text-white">{d.code === "CULTURAL" ? "Showcase" : all.length+" events"}</span></div>
          <div className="mt-10"><h3 className="font-heading text-xl font-bold leading-tight text-white sm:text-2xl">{d.name}</h3>{d.subLabel && <p className="mt-2 line-clamp-2 text-xs font-medium text-white/75">{d.subLabel}</p>}<span className="mt-5 flex items-center justify-between border-t border-white/20 pt-3 text-sm font-bold" style={{color:accent}}> {d.code === "CULTURAL" ? "View showcase" : "View department events"}<ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1"/></span></div>
        </Link>;
      })}</div> : <div className="rounded-2xl border border-white/10 p-10 text-center text-ink-secondary">No departments currently listed. <Link href="/events" className="mt-3 block text-brand-gold underline">View all departments</Link></div>}
    </section>}
  </div>;
}
