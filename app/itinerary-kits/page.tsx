import type { Metadata } from "next";
import { RouteMatcher } from "@/components/RouteMatcher";
import { ItineraryCard } from "@/components/ItineraryCard";
import { SEOJsonLd } from "@/components/SEOJsonLd";
import { PageIntro } from "@/components/PageIntro";
import { getItineraryBySlug } from "@/data/itineraries";
import { itineraryKitSlugs } from "@/data/kits";
import { buildMetadata, itineraryCollectionJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "China Itinerary Planner: 3–10 Day Routes & Budgets",
  description:
    "Find a first China itinerary by days, interests and estimated budget. Compare seven routes, high-speed rail transfers, city plans and travel cost calculators.",
  path: "/itinerary-kits",
});

const kitItineraries = itineraryKitSlugs.flatMap((slug) => {
  const itinerary = getItineraryBySlug(slug);
  return itinerary ? [itinerary] : [];
});

const itemListSchema = itineraryCollectionJsonLd(kitItineraries);

export default function ItineraryKitsPage() {
  return (
    <>
      <SEOJsonLd data={itemListSchema} />
      <PageIntro
        eyebrow="Itinerary Kits"
        title="Ready-to-use China routes with practical pacing"
        description="Choose a route by trip length, city mix, transport difficulty, budget level, and the amount of buffer you want for a first China trip."
      />
      <RouteMatcher />
      <section className="px-4 py-10">
        <h2 className="mx-auto mb-5 max-w-7xl text-2xl font-bold text-ink">All seven itineraries</h2>
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-3">
          {kitItineraries.map((itinerary, index) => (
            <ItineraryCard key={itinerary.id} itinerary={itinerary} priority={index < 3} />
          ))}
        </div>
      </section>
    </>
  );
}

