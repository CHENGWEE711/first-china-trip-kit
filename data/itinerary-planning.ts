export type Interest = "any" | "history" | "food" | "modern" | "nature" | "rail" | "relaxed";
export type Transfer = { day: string; leg: string; stations: string; ride: string; tip: string };
export type RouteProfile = {
  slug: string; title: string; days: number; stops: string[]; range: [number, number];
  interests: Interest[]; pace: string; bestFor: string; tradeoff: string; nights: string;
  transfers: Transfer[]; booking: string[]; activities: Record<string, string>;
  costs: [number, number, number, number, number]; transitOnly?: boolean;
};
export const cityNames: Record<string, string> = {
  shanghai: "Shanghai", beijing: "Beijing", xian: "Xi'an", hangzhou: "Hangzhou",
  suzhou: "Suzhou", chengdu: "Chengdu", guangzhou: "Guangzhou", shenzhen: "Shenzhen",
};
export const railTimetable = "https://www.12306.cn/en/left-ticket.html";
export const railGuide = "https://www.12306.cn/en/faq.html?item=1";
export const palaceTickets = "https://bookingticket.dpm.org.cn/";
const bjXa = (day: string): Transfer => ({ day, leg: "Beijing → Xi'an", stations: "Beijing West 北京西站 → Xi'an North 西安北站", ride: "About 4–6 hours", tip: "Reserve at least half a day including hotel checkout, security and onward travel. Keep the evening flexible." });
const xaSh = (day: string): Transfer => ({ day, leg: "Xi'an → Shanghai", stations: "Xi'an North 西安北站 → Shanghai Hongqiao 上海虹桥站", ride: "About 6–8.5 hours", tip: "Keep this as a transfer day; avoid timed major attractions." });
const shHz = (day: string, back = false): Transfer => ({ day, leg: back ? "Hangzhou → Shanghai" : "Shanghai → Hangzhou", stations: back ? "Hangzhou East 杭州东站 → Shanghai Hongqiao 上海虹桥站" : "Shanghai Hongqiao 上海虹桥站 → Hangzhou East 杭州东站", ride: "About 30–90 minutes", tip: "Allow additional time for hotel-to-station travel and security; do not confuse the city's different stations." });
const hzSz = (day: string): Transfer => ({ day, leg: "Hangzhou → Suzhou (Jiangsu)", stations: "Hangzhou East 杭州东站 → Suzhou Railway Station 苏州站 or Suzhou North 苏州北站", ride: "About 1.5–2.5 hours", tip: "Choose your arrival station based on the hotel or garden district; check direct trains." });
const shSz = (day: string, back = false): Transfer => ({ day, leg: back ? "Suzhou → Shanghai" : "Shanghai → Suzhou (Jiangsu)", stations: back ? "Suzhou Railway Station 苏州站 → Shanghai Hongqiao 上海虹桥站" : "Shanghai Hongqiao 上海虹桥站 → Suzhou Railway Station 苏州站", ride: "About 20–65 minutes", tip: "Check exact stations and allow a generous separate airport-transfer buffer, especially for Pudong." });
export const routeProfiles: RouteProfile[] = [
  { slug: "3-days-in-shanghai", title: "3 Days in Shanghai", days: 3, stops: ["shanghai"], range: [380,780], interests: ["modern","food","relaxed"], pace: "Easy, one base", bestFor: "Skyline, local food and an easy first encounter with China.", tradeoff: "A water-town side trip can crowd departure day.", nights: "Shanghai for 2 nights; add a night if arriving late or departing early.", transfers: [], booking: ["Confirm the airport and hotel access first.", "Check museum opening days and reserve any timed viewpoint or exhibition.", "Only add a water town if flight or train times leave room."], activities: {shanghai:"Skyline viewpoints, museum tickets or a water-town trip"}, costs: [120,45,18,80,0] },
  { slug: "3-days-in-beijing", title: "3 Days in Beijing", days: 3, stops: ["beijing"], range: [420,880], interests: ["history"], pace: "Full days, one base", bestFor: "Imperial history and a Great Wall visit on a short trip.", tradeoff: "The Wall takes a large part of a day; avoid a tight same-day departure.", nights: "Beijing for 2 nights; a fourth day or extra night makes departures easier.", transfers: [], booking: ["Check official Forbidden City reservation availability for Day 2.", "Arrange the Great Wall transport for Day 3 and confirm return time.", "Leave the arrival day and final evening flexible."], activities: {beijing:"Great Wall transport or guided experience; compare official palace ticket options first"}, costs: [130,40,22,150,0] },
  { slug: "4-days-in-beijing", title: "4 Days in Beijing", days: 4, stops: ["beijing"], range: [560,1100], interests: ["history","relaxed"], pace: "Balanced, one base", bestFor: "History with a spare day for the Summer Palace or weather changes.", tradeoff: "No second city; the extra day is deliberately flexible.", nights: "Beijing for 3 nights; stay near a metro line.", transfers: [], booking: ["Check official Forbidden City reservations for Day 2.", "Choose the Great Wall excursion for Day 3.", "Keep Day 4 flexible for Summer Palace, hutongs or departure."], activities: {beijing:"Great Wall transfer, guided routes or Summer Palace options"}, costs: [125,40,20,150,0] },
  { slug: "5-days-beijing-and-xian", title: "5 Days Beijing and Xi'an", days: 5, stops: ["beijing","xian"], range: [650,1250], interests: ["history","rail"], pace: "Active, one hotel change", bestFor: "The Forbidden City, Great Wall and Terracotta Warriors in one trip.", tradeoff: "Day 4 is a rail transfer; Day 5 requires a flexible departure.", nights: "3 nights Beijing, 1 night Xi'an; add a Xi'an night if flying out early.", transfers: [bjXa("Day 4")], booking: ["Check Beijing palace and Great Wall days first.", "Book the Beijing–Xi'an train and align both hotel dates.", "Reserve the Terracotta Warriors visit; the site is outside central Xi'an."], activities: {beijing:"Great Wall transport and guided history experiences",xian:"Terracotta Warriors tickets or transfers"}, costs: [100,38,15,160,90] },
  { slug: "7-days-shanghai-hangzhou-suzhou", title: "7 Days Shanghai Hangzhou Suzhou", days: 7, stops: ["shanghai","hangzhou","suzhou","shanghai"], range: [850,1650], interests: ["nature","food","modern","rail","relaxed"], pace: "Balanced, three bases", bestFor: "Modern Shanghai, West Lake, tea fields and classical gardens.", tradeoff: "Several hotel changes; keep the final airport connection unhurried.", nights: "3 nights Shanghai, 2 Hangzhou, 1 Suzhou; return to Shanghai on Day 7.", transfers: [shHz("Day 4"),hzSz("Day 6"),shSz("Day 7",true)], booking: ["Set the Shanghai arrival and departure windows; consider an extra Shanghai night before an early flight.", "Reserve cross-city trains and align hotel dates.", "Check timed museum and Suzhou garden reservations."], activities: {shanghai:"Skyline viewpoints and city experiences",hangzhou:"West Lake, tea village or guided outings",suzhou:"Classical gardens and canal experiences"}, costs: [100,38,16,145,95] },
  { slug: "10-days-classic-china-itinerary", title: "10 Days Classic China Itinerary", days: 10, stops: ["beijing","xian","shanghai","hangzhou","shanghai"], range: [1350,2650], interests: ["history","modern","rail","nature"], pace: "Active, long-distance rail", bestFor: "Classic sights across northern and eastern China with a Hangzhou add-on.", tradeoff: "Two major long rail days; avoid adding another city.", nights: "3 nights Beijing, 2 Xi'an, 4 Shanghai; Hangzhou as a day trip or swap one Shanghai night.", transfers: [bjXa("Day 4"),xaSh("Day 6"),shHz("Day 8"),shHz("Day 8 or 9",true)], booking: ["Confirm international arrival in Beijing and departure from Shanghai.", "Check Forbidden City, Great Wall and Terracotta Warriors dates.", "Secure both long-distance trains and hotel bases before optional Hangzhou plans."], activities: {beijing:"Great Wall excursions",xian:"Terracotta Warriors transfers",shanghai:"Skyline viewpoints and city experiences",hangzhou:"West Lake or tea village experiences"}, costs: [105,45,20,280,230] },
  { slug: "240-hour-visa-free-china-itinerary", title: "240-Hour Visa-Free China Itinerary", days: 10, stops: ["shanghai","hangzhou","shanghai","suzhou","shanghai"], range: [900,2000], interests: ["modern","food","nature","rail"], pace: "Flexible, entry-dependent", bestFor: "An eastern-China route to consider only after independent entry checks.", tradeoff: "Ten calendar days does not establish an allowable stay. Verify nationality, permitted area, port and onward route.", nights: "Illustrative: Shanghai base, Hangzhou on Days 4–5, back in Shanghai from Day 6. Suzhou is a day trip.", transfers: [shHz("Day 4"),shHz("Day 6",true),shSz("Day 7"),shSz("Day 7",true)], booking: ["Verify entry eligibility and exact permitted departure before making nonrefundable bookings.", "Confirm travel remains within the permitted region for your specific entry.", "Plan the return to Shanghai and leave departure buffer."], activities: {shanghai:"City viewpoints and local experiences",hangzhou:"West Lake outings",suzhou:"Garden and canal experiences"}, costs: [85,35,15,180,100], transitOnly: true },
];
export function getRouteProfile(slug: string) { return routeProfiles.find(p => p.slug === slug); }
export function matchRoutes({days, interest, budget, includeTransit}: {days: number; interest: Interest; budget: number | null; includeTransit: boolean}) {
  return routeProfiles.filter(p => p.days <= days && (includeTransit || !p.transitOnly) &&
    (interest === "any" || p.interests.includes(interest)) && (budget === null || p.range[0] <= budget))
    .sort((a,b) => Number(!!a.transitOnly) - Number(!!b.transitOnly) || b.days - a.days ||
      (budget === null ? a.range[0] - b.range[0] : Number(budget >= b.range[1]) - Number(budget >= a.range[1]) || a.range[0] - b.range[0]));
}
export type BudgetInput = { travelers: number; rooms: number; nights: number; roomRate: number; food: number; local: number; rail: number; activities: number; reserve: number };
export function defaultBudget(p: RouteProfile): BudgetInput {
  return { travelers: 1, rooms: 1, nights: p.days - 1, roomRate: p.costs[0], food: p.costs[1], local: p.costs[2], activities: p.costs[3], rail: p.costs[4], reserve: 10 };
}
function bounded(v: number, min: number, max: number, whole = false) {
  const n = Number.isFinite(v) ? Math.min(max, Math.max(min,v)) : min;
  return whole ? Math.round(n) : n;
}
const money = (n: number) => Math.round(n * 100) / 100;
export function calculateBudget(days: number, input: BudgetInput) {
  const travelers = bounded(input.travelers,1,20,true), rooms = bounded(input.rooms,1,20,true);
  const nights = bounded(input.nights,0,30,true), tripDays = bounded(days,1,30,true);
  const roomRate = bounded(input.roomRate,0,10000), foodRate = bounded(input.food,0,10000);
  const localRate = bounded(input.local,0,10000), railRate = bounded(input.rail,0,10000);
  const activityRate = bounded(input.activities,0,10000), reserveRate = bounded(input.reserve,0,100);
  const lodging = money(rooms * nights * roomRate), food = money(travelers * tripDays * foodRate);
  const local = money(travelers * tripDays * localRate), rail = money(travelers * railRate), activities = money(travelers * activityRate);
  const subtotal = money(lodging + food + local + rail + activities), reserve = money(subtotal * reserveRate / 100), total = money(subtotal + reserve);
  return { lodging, food, local, rail, activities, subtotal, reserve, total, perPerson: money(total / travelers) };
}
