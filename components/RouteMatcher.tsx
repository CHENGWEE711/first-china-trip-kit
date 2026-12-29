"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cityNames, matchRoutes, type Interest } from "@/data/itinerary-planning";
import { TrackedLink } from "@/components/TrackedLink";
import { trackEvent } from "@/lib/analytics";

const selectClass = "mt-2 min-h-12 w-full rounded-md border border-ink/20 bg-white px-3 text-base text-ink focus:border-jade focus:outline-jade";
const buttonClass = "inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-jade px-5 py-3 font-bold text-white hover:bg-ink";
const usd = (n: number) => "$" + n.toLocaleString("en-US");
export function RouteMatcher() {
  const [days,setDays] = useState(7);
  const [interest,setInterest] = useState<Interest>("any");
  const [budget,setBudget] = useState("any");
  const [includeTransit,setIncludeTransit] = useState(false);
  const [selection,setSelection] = useState<{days:number;interest:Interest;budget:number|null;includeTransit:boolean}|null>(null);
  const matches = selection ? matchRoutes(selection) : [];
  return (
    <section id="route-finder" data-testid="route-matcher" className="scroll-mt-24 px-4 pb-5 pt-8">
      <div className="mx-auto max-w-7xl rounded-xl border border-ink/10 bg-mist p-5 sm:p-8">
        <h2 className="text-2xl font-bold text-ink sm:text-3xl">Find the right China route</h2>
        <p className="mt-2 max-w-3xl text-ink/75">Match your available days, interests and estimated budget to our seven ready-to-use itineraries.</p>
        <form className="mt-6" onSubmit={e => {
          e.preventDefault();
          const next = {days, interest, budget: budget === "any" ? null : Number(budget), includeTransit};
          setSelection(next);
          trackEvent("itinerary_match_submitted", {days,interest,budget_band:budget,include_transit:includeTransit,route_count:matchRoutes(next).length});
        }}>
          <div className="grid gap-4 md:grid-cols-3">
            <label className="text-sm font-bold text-ink">Days in China<select className={selectClass} value={days} onChange={e=>setDays(Number(e.target.value))}>{[1,2,3,4,5,7,10,14,21].map(d=><option key={d} value={d}>{d} {d === 1 ? "day" : "days"}</option>)}</select></label>
            <label className="text-sm font-bold text-ink">Main interest<select className={selectClass} value={interest} onChange={e=>setInterest(e.target.value as Interest)}>
              <option value="any">Open to anything</option><option value="history">History & landmarks</option><option value="food">Food & local life</option><option value="modern">Modern cities</option><option value="nature">Gardens & nature</option><option value="rail">High-speed rail</option><option value="relaxed">A more relaxed pace</option>
            </select></label>
            <label className="text-sm font-bold text-ink">Budget per person (USD)<select className={selectClass} value={budget} onChange={e=>setBudget(e.target.value)}><option value="any">No budget filter</option>{[400,600,900,1300,2000,3000].map(n=><option key={n} value={n}>Up to {usd(n)}</option>)}</select></label>
          </div>
          <p className="mt-2 text-sm text-ink/65">Indicative land costs, excluding international flights. A route may exceed your selected cap.</p>
          <label className="mt-4 flex items-start gap-3 text-sm text-ink"><input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-jade" checked={includeTransit} onChange={e=>setIncludeTransit(e.target.checked)} />Include the 240-hour transit itinerary for inspiration only.</label>
          {includeTransit && <p className="mt-2 border-l-2 border-ember pl-3 text-sm text-ink">This does not check entry or transit eligibility. <Link href="/visa-free-transit#route-check" className="font-bold text-jade underline">Check your exact route and documents</Link> before booking.</p>}
          <button type="submit" className={buttonClass+" mt-5"}>Find my route <ArrowRight size={18} aria-hidden="true" /></button>
        </form>
        {selection && <div className="mt-6 border-t border-ink/10 pt-5" aria-live="polite">
          <h3 className="font-bold text-ink">{matches.length ? matches.length+" matching "+(matches.length===1?"route":"routes")+" · showing up to 3" : "No matching route yet"}</h3>
          {matches.length===0 ? <p className="mt-2 text-sm text-ink/75">Try more days, another interest or a higher budget. You can still compare all seven routes below.</p> : <div className="mt-3 grid gap-3">
            {matches.slice(0,3).map(p=><div key={p.slug} className="rounded-lg bg-paper p-4 sm:flex sm:items-center sm:gap-5">
              <div className="min-w-0 flex-1"><p className="text-sm font-semibold text-jade">{p.days} days · {p.pace}</p><h4 className="mt-1 text-lg font-bold text-ink">{p.title}</h4><p className="mt-1 text-sm text-ink/70">{p.stops.map(s=>cityNames[s]).join(" → ")}</p><p className="mt-2 text-sm text-ink">{p.bestFor}</p><p className="mt-1 text-sm text-ink/70">{p.tradeoff}</p><p className="mt-2 font-semibold text-ink">{usd(p.range[0])}–{usd(p.range[1])} / person{selection.budget!==null && selection.budget<p.range[1] && <span className="mt-1 block text-sm font-normal text-ember">May exceed your budget</span>}</p></div>
              <TrackedLink href={"/itinerary-kits/"+p.slug} eventName="itinerary_match_route_clicked" eventParams={{itinerary_slug:p.slug}} className="mt-4 inline-flex min-h-11 items-center gap-2 font-bold text-jade hover:underline sm:mt-0">View itinerary <ArrowRight size={16} aria-hidden="true"/></TrackedLink>
            </div>)}
          </div>}
        </div>}
      </div>
    </section>
  );
}
