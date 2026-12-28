"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Search, ChevronDown, X } from "lucide-react";
import { EventCard } from "@/components/events/EventCard";
import { CulturalShowcaseGallery } from "@/components/events/CulturalShowcaseGallery";
import type { CategoryRecord, DepartmentRecord, FestivalEvent } from "@/types/festival";
import { cn } from "@/lib/utils/cn";

const fallbackImages: Record<string, string> = {
  CIVIL: "/images/cat-technical.jpg", EEE: "/images/cat-technical.jpg", MECH: "/images/cat-technical.jpg", ECE: "/images/cat-technical.jpg", CSE_IT_MCA: "/images/cat-technical.jpg",
  MBA: "/images/cat-management.jpg", NIPS: "/images/cat-pharmacy.jpg", SPORTS: "/images/cat-sports.jpg", CULTURAL: "/images/cat-cultural.jpg",
};
const accents: Record<string, string> = {
  CIVIL: "#FDBA74", EEE: "#FDE047", MECH: "#FB923C", ECE: "#67E8F9", CSE_IT_MCA: "#C4B5FD", MBA: "#F9A8D4", NIPS: "#86EFAC", SPORTS: "#FACC15", CULTURAL: "#FDA4AF",
};

export function EventsDirectoryClient({events, categories, departments}: {events: FestivalEvent[]; categories: CategoryRecord[]; departments: DepartmentRecord[]}) {
  const params = useSearchParams();
  const code = (params.get("department") ?? "").toUpperCase();
  const requestedCategory = params.get("category") ?? "all";
  const category = categories.some(c => c.slug === requestedCategory) ? requestedCategory : "all";
  const selected = departments.find(d => d.code === code) ?? (category === "cultural" ? departments.find(d => d.code === "CULTURAL") : undefined);
  const [query, setQuery] = React.useState("");
  const [division, setDivision] = React.useState(params.get("division") ?? "all");
  const [sort, setSort] = React.useState(false);
  React.useEffect(() => { setDivision(params.get("division") ?? "all"); }, [params]);
  const search = query.trim().toLowerCase();
  const ordered = [...departments].sort((a,b) => a.sortOrder-b.sortOrder);
  const matching = events.filter(e => (category === "all" || e.categorySlug === category) && (division === "all" || e.division === division) && (!search || [e.title,e.subtitle,e.departmentName,e.departmentCode,e.categoryName,e.shortDescription,e.deptFestName].filter(Boolean).join(" ").toLowerCase().includes(search)));
  const selectedEvents = selected ? matching.filter(e => e.departmentCode === selected.code) : [];
  const visibleEvents = sort ? [...selectedEvents].sort((a,b) => a.title.localeCompare(b.title)) : selectedEvents;
  const groups = ordered.map(department => ({department, all: events.filter(e=>e.departmentCode===department.code), matches: matching.filter(e=>e.departmentCode===department.code)})).filter(({department,matches}) => matches.length > 0 || (department.code === "CULTURAL" && (category === "all" || category === "cultural") && division === "all" && (!search || (department.name+" singing dancing culture showcase music").toLowerCase().includes(search))));
  const href = (department?: string, cat = category) => {
    const next = new URLSearchParams();
    if (department) next.set("department",department);
    if (cat !== "all") next.set("category",cat);
    if (division !== "all") next.set("division",division);
    return "/events" + (next.size ? "?"+next.toString() : "");
  };
  const reset = () => {setQuery(""); setDivision("all"); setSort(false);};

  return <div className="space-y-8">
    <div className="rounded-[22px] border border-white/10 bg-[#1e0b2a]/85 p-5 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-gold" />
          <input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={selected ? "Search within this department..." : "Search events or departments..."} aria-label="Search events" className="h-12 w-full rounded-xl border border-white/15 bg-[#120619] pl-11 pr-4 text-sm text-white placeholder:text-ink-muted focus:border-brand-gold focus:outline-none" />
        </div>
        <div className="relative sm:w-44"><select aria-label="Filter by division" value={division} onChange={e=>setDivision(e.target.value)} className="h-12 w-full appearance-none rounded-xl border border-white/15 bg-[#120619] pl-4 pr-10 text-sm text-white focus:border-brand-gold"><option value="all">All divisions</option><option value="open">Open</option><option value="boys">Boys</option><option value="girls">Girls</option></select><ChevronDown className="pointer-events-none absolute right-4 top-4 h-4 w-4 text-ink-secondary"/></div>
        {(query || division !== "all" || category !== "all") && <Link href="/events" onClick={reset} className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 px-4 py-3 text-sm font-semibold text-brand-gold"><X className="h-4 w-4"/>Reset</Link>}
      </div>
      <nav aria-label="Event categories" className="mt-4 flex flex-wrap gap-2">
        {[{slug:"all",name:"All"},...categories].map(c=><Link key={c.slug} href={href(undefined,c.slug)} onClick={()=>setQuery("")} className={cn("rounded-full border px-4 py-2 text-xs font-semibold transition-colors",category===c.slug?"border-brand-gold bg-brand-gold text-[#17091f]":"border-white/15 text-ink-secondary hover:border-brand-gold hover:text-white")}>{c.name}</Link>)}
      </nav>
    </div>
    {selected ? <section aria-label={selected.name+" events"} className="space-y-6">
      <Link href="/events" onClick={reset} className="inline-flex items-center gap-2 text-sm font-semibold text-brand-gold hover:underline"><ArrowLeft className="h-4 w-4"/>All departments</Link>
      <div className="flex flex-wrap items-end justify-between gap-4 rounded-[24px] border border-white/10 bg-gradient-to-br from-[#2d1040] to-[#17091f] p-6 sm:p-8">
        <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-gold">{selected.shortName}</p><h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">{selected.name}</h2>{selected.subLabel && <p className="mt-2 text-sm text-ink-secondary">{selected.subLabel}</p>}<p className="mt-3 text-sm font-semibold text-brand-gold">{selected.code === "CULTURAL" ? "College cultural showcase" : visibleEvents.length+" competitions"}</p></div>
        {selected.code !== "CULTURAL" && <button type="button" onClick={()=>setSort(v=>!v)} className="rounded-full border border-white/15 px-4 py-2 text-xs text-white" aria-pressed={sort}>Sort: {sort?"A–Z":"Default"}</button>}
      </div>
      {selected.code === "CULTURAL" ? <CulturalShowcaseGallery/> : visibleEvents.length ? <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{visibleEvents.map(event=><EventCard key={event.id} event={event}/>)}</div> : <div className="rounded-2xl border border-white/10 p-10 text-center text-ink-secondary">No matching events in this department. <button type="button" onClick={()=>{setQuery("");setDivision("all");}} className="mt-3 block w-full text-brand-gold underline">Clear search and division</button></div>}
    </section> : <section aria-label="Department directory" className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3"><div><h2 className="font-display text-3xl font-bold text-white sm:text-4xl">{category === "all" ? "Choose your department" : "Explore "+(categories.find(c=>c.slug===category)?.name??"events")}</h2><p className="mt-2 text-sm text-ink-secondary">Select a department to view its competitions.</p></div><p className="text-sm font-medium text-ink-secondary">{groups.length} groups · {matching.length} competitions</p></div>
      {groups.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{groups.map(({department:d,all,matches})=>{
        const image = all.find(e=>e.image)?.image || fallbackImages[d.code] || "/images/cat-technical.jpg";
        const accent = accents[d.code] || "#FFC928";
        return <Link key={d.code} href={href(d.code,d.code === "CULTURAL" ? "cultural" : category)} className="group relative isolate flex min-h-[240px] flex-col justify-between overflow-hidden rounded-[24px] border border-white/15 bg-[#1e0b2a] p-5 shadow-xl transition duration-300 hover:-translate-y-1 hover:border-brand-gold focus-visible:outline-brand-gold sm:min-h-[275px] sm:p-6">
          <Image src={image} alt="" fill sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw" className="-z-20 object-cover opacity-60 transition-transform duration-500 group-hover:scale-105"/>
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#120619] via-[#17091f]/85 to-[#17091f]/25" aria-hidden="true"/>
          <div className="flex items-center justify-between gap-2"><span className="rounded-full border border-white/25 bg-black/35 px-3 py-1.5 text-xs font-bold uppercase tracking-widest" style={{color:accent}}>{d.shortName}</span><span className="rounded-full bg-black/55 px-3 py-1.5 text-xs font-semibold text-white">{d.code === "CULTURAL" ? "Showcase" : matches.length+" events"}</span></div>
          <div className="mt-10"><h3 className="font-heading text-xl font-bold leading-tight text-white sm:text-2xl">{d.name}</h3>{d.subLabel && <p className="mt-2 line-clamp-2 text-xs font-medium text-white/75">{d.subLabel}</p>}<span className="mt-5 flex items-center justify-between border-t border-white/20 pt-3 text-sm font-bold" style={{color:accent}}> {d.code === "CULTURAL" ? "View showcase" : "View department events"}<ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1"/></span></div>
        </Link>;
      })}</div> : <div className="rounded-2xl border border-white/10 p-10 text-center text-ink-secondary">No departments match this search. <Link href="/events" onClick={reset} className="mt-3 block text-brand-gold underline">View all departments</Link></div>}
    </section>}
  </div>;
}
