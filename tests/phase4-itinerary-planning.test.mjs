import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { routeProfiles, matchRoutes, calculateBudget, defaultBudget, cityNames } from "../data/itinerary-planning.ts";
test("seven unique real routes with valid stops and matching editorial cost and duration",()=>{
  assert.equal(routeProfiles.length,7);
  assert.equal(new Set(routeProfiles.map(p=>p.slug)).size,7);
  const source=readFileSync(new URL("../data/itineraries.ts",import.meta.url),"utf8");
  for(const p of routeProfiles){
    const start=source.indexOf('slug: "'+p.slug+'"');
    assert.ok(start>=0);
    const segment=source.slice(start,source.indexOf("dayByDayPlan:",start));
    assert.match(segment,new RegExp("durationDays: "+p.days));
    const cost=p.range.map(n=>n.toLocaleString("en-US")).join("-");
    assert.ok(segment.replaceAll(",","").includes(cost.replaceAll(",","")));
    assert.ok(p.stops.every(s=>cityNames[s]));
    assert.ok(p.transfers.every(t=>t.stations && t.ride && t.tip));
  }
});
test("matching honors days, budget, preference and excludes transit until opt-in",()=>{
  const q={days:7,interest:"history",budget:900,includeTransit:false};
  const r=matchRoutes(q);
  assert.equal(r[0].slug,"5-days-beijing-and-xian");
  assert.ok(r.every(p=>p.days<=7&&p.range[0]<=900&&p.interests.includes("history")&&!p.transitOnly));
  assert.equal(matchRoutes({...q,days:2}).length,0);
  assert.equal(matchRoutes({...q,budget:200}).length,0);
  assert.equal(matchRoutes({...q,days:10,interest:"any",budget:null}).some(p=>p.transitOnly),false);
  assert.equal(matchRoutes({...q,days:10,interest:"any",budget:null,includeTransit:true}).some(p=>p.transitOnly),true);
});
test("budget correctly separates shared room and per-person costs",()=>{
  const r=calculateBudget(5,{travelers:2,rooms:1,nights:4,roomRate:100,food:30,local:10,rail:60,activities:100,reserve:10});
  assert.deepEqual(r,{lodging:400,food:300,local:100,rail:120,activities:200,subtotal:1120,reserve:112,total:1232,perPerson:616});
  for(const p of routeProfiles) assert.ok(Number.isFinite(calculateBudget(p.days,defaultBudget(p)).total));
});
test("budget rejects invalid values safely",()=>{
  const r=calculateBudget(0,{travelers:0,rooms:-1,nights:-5,roomRate:NaN,food:-10,local:Infinity,rail:0,activities:0,reserve:-2});
  assert.equal(r.total,0);assert.equal(r.perPerson,0);
});
test("route details connect calculator, booking, transit and direct checklist",()=>{
  const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
  const detail=read("app/itinerary-kits/[slug]/page.tsx");
  for(const item of ["id=\"estimated-budget\"","id=\"day-plan\"","id=\"transport\"","id=\"booking\"","ItineraryBudgetCalculator","day.notes","TripPreparationCTA","railTimetable"]) assert.ok(detail.includes(item),item);
  assert.match(read("components/TripPreparationCTA.tsx"),/\/china-first-time-visitor-checklist\.pdf/);
  assert.match(read("components/RouteMatcher.tsx"),/visa-free-transit#route-check/);
});
