import { AffiliateCard } from "@/components/AffiliateCard";
import { AffiliateDisclosureNote } from "@/components/AffiliateDisclosureNote";
import { getKlookCityAffiliateUrl, resolveAffiliateUrl } from "@/config/affiliate";
import { cityNames, getRouteProfile } from "@/data/itinerary-planning";

export function ItineraryAffiliateRecommendation({ itinerarySlug, itineraryTitle }: { itinerarySlug: string; itineraryTitle: string }) {
  const profile = getRouteProfile(itinerarySlug);
  if (!profile) return null;
  const cities = Object.entries(profile.activities);
  const offers = cities.map(([slug,description]) => ({slug,description,override:getKlookCityAffiliateUrl(slug)}));
  const generic = resolveAffiliateUrl("klook");
  const specific = offers.filter(o => o.override && resolveAffiliateUrl("klook",o.override) && o.override !== generic);
  const fallback = offers.filter(o => !specific.includes(o));
  if (!specific.length && (!generic || !fallback.length)) return null;

  return (
    <section className="bg-mist px-4 py-12">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-3xl font-bold leading-tight text-ink">Compare tickets and transfers for this itinerary</h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink/68">Check the official attraction ticket channel first. Compare dates, meeting points, passport requirements, cancellation terms and transfer time before paying. Activity availability is not confirmed here.</p>
        <AffiliateDisclosureNote className="mt-4 max-w-3xl" />
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {specific.map(o => <AffiliateCard key={o.slug} partner="klook" affiliateUrl={o.override} title={cityNames[o.slug]+" activities"} label={"Browse "+cityNames[o.slug]+" options"} description={o.description+". Review the actual listing before adding it to your itinerary."} campaign={itinerarySlug+"_itinerary_planning"} placement="itinerary_booking_recommendation" sourcePage={"/itinerary-kits/"+itinerarySlug} offerType="itinerary_tours_tickets" offerName={cityNames[o.slug]+" activities"}/>)}
          {generic && fallback.length>0 && <AffiliateCard partner="klook" title="Find route activities on Klook" label="Browse Klook activities" description={"Search Klook by city: "+fallback.map(o=>cityNames[o.slug]+" — "+o.description).join("; ")+". This opens the general booking platform, not a specific ticket."} campaign={itinerarySlug+"_itinerary_planning"} placement="itinerary_booking_recommendation" sourcePage={"/itinerary-kits/"+itinerarySlug} offerType="itinerary_tours_tickets" offerName={itineraryTitle+" activities and transfers"}/>}
        </div>
      </div>
    </section>
  );
}
