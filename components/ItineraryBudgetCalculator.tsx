"use client";
import { useState } from "react";
import { calculateBudget, defaultBudget, type BudgetInput, type RouteProfile } from "@/data/itinerary-planning";
import { trackEvent } from "@/lib/analytics";
const format = (n:number) => new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:2,minimumFractionDigits:2}).format(n);
const fields: {key:keyof BudgetInput; label:string; min:number; max:number; step:number}[] = [
  {key:"travelers",label:"Travelers",min:1,max:20,step:1},{key:"rooms",label:"Rooms",min:1,max:20,step:1},{key:"nights",label:"Hotel nights",min:0,max:30,step:1},
  {key:"roomRate",label:"Hotel / room / night ($)",min:0,max:10000,step:0.01},{key:"food",label:"Food / person / day ($)",min:0,max:10000,step:0.01},{key:"local",label:"Local transport / person / day ($)",min:0,max:10000,step:0.01},
  {key:"rail",label:"Intercity trains / person / trip ($)",min:0,max:10000,step:0.01},{key:"activities",label:"Tickets & activities / person / trip ($)",min:0,max:10000,step:0.01},{key:"reserve",label:"Extra buffer (%)",min:0,max:100,step:1},
];
export function ItineraryBudgetCalculator({profile}:{profile:RouteProfile}) {
  const [input,setInput]=useState<BudgetInput>(()=>defaultBudget(profile));
  const [applied,setApplied]=useState<BudgetInput>(()=>defaultBudget(profile));
  const result=calculateBudget(profile.days,applied);
  return <div data-testid="budget-calculator">
    <p className="text-ink">Editorial estimate: <strong>{format(profile.range[0])}–{format(profile.range[1])} per person</strong> for {profile.days} days.</p>
    <p className="mt-2 text-sm text-ink/70">Change the illustrative amounts below to match actual quotes. Defaults are not live hotel, train or attraction rates. Excludes international flights, visas, insurance and shopping.</p>
    <form className="mt-5" onSubmit={e=>{e.preventDefault();setApplied({...input});trackEvent("itinerary_budget_estimated",{itinerary_slug:profile.slug});}}>
      <div className="grid gap-4 sm:grid-cols-3">{fields.map(f=><label key={f.key} className="text-sm font-bold text-ink">{f.label}<input type="number" required min={f.min} max={f.max} step={f.step} value={input[f.key]} onChange={e=>setInput(old=>({...old,[f.key]:e.target.value===""?0:Number(e.target.value)}))} className="mt-2 min-h-11 w-full rounded-md border border-ink/20 bg-white px-3 text-base font-normal text-ink focus:border-jade focus:outline-jade"/></label>)}</div>
      <div className="mt-4 flex flex-wrap items-center gap-3"><button type="submit" className="min-h-11 rounded-md bg-jade px-5 py-2 font-bold text-white hover:bg-ink">Calculate budget</button><button type="button" onClick={()=>{const defaults=defaultBudget(profile);setInput(defaults);setApplied(defaults);}} className="min-h-11 px-3 font-bold text-jade hover:underline">Reset</button></div>
    </form>
    <div className="mt-5 rounded-lg bg-mist p-4 sm:p-5" aria-live="polite">
      <div className="grid gap-4 sm:grid-cols-2"><div><p className="text-sm font-semibold text-ink/70">Estimated group total</p><p className="break-words text-3xl font-bold tabular-nums text-ink" data-testid="budget-total">{format(result.total)}</p></div><div><p className="text-sm font-semibold text-ink/70">Per traveler</p><p className="break-words text-3xl font-bold tabular-nums text-jade" data-testid="budget-per-person">{format(result.perPerson)}</p></div></div>
      <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2 border-t border-ink/10 pt-4 text-sm">{([["Accommodation",result.lodging],["Food",result.food],["Local transport",result.local],["Intercity rail",result.rail],["Activities",result.activities],["Buffer",result.reserve]] as [string,number][]).map(([label,value])=><div key={label} className="flex flex-wrap justify-between gap-x-2"><dt>{label}</dt><dd className="font-semibold tabular-nums">{format(value)}</dd></div>)}</dl>
      <p className="mt-4 text-xs text-ink/65">Based on {applied.travelers} traveler(s), {applied.rooms} room(s), {applied.nights} night(s), {profile.days} days and a {applied.reserve}% buffer. Not a booking quote.</p>
    </div>
  </div>;
}
