import { CopyChineseAddress } from "@/components/CopyChineseAddress";
import { getFirstVisitDays } from "@/data/city-first-visit";
import imageCredits from "@/data/image-credits.json";
import { CityVideoLinks } from "@/components/CityVideoLinks";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ExternalLink } from "lucide-react";
import { ChecklistCTA } from "@/components/ChecklistCTA";
import { TrackedLink } from "@/components/TrackedLink";
import { CityPlanYourStay } from "@/components/CityPlanYourStay";
import { FAQSection } from "@/components/FAQSection";
import { FeedbackCTA } from "@/components/FeedbackCTA";
import { GuideCard } from "@/components/GuideCard";
import { ItineraryCard } from "@/components/ItineraryCard";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import { SEOJsonLd } from "@/components/SEOJsonLd";
import { getCityBySlug } from "@/data/cities";
import { getCityGuideContent } from "@/data/city-guide-content";
import { guides } from "@/data/guides";
import { itineraries } from "@/data/itineraries";
import type { ContentImage } from "@/data/images";
import { cityKitMeta, cityKitSlugs } from "@/data/kits";
import { buildMetadata, cityJsonLd } from "@/lib/seo";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return cityKitSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const city = getCityBySlug(slug);
  const meta = city ? cityKitMeta[city.slug] : undefined;

  if (!city || !meta) {
    return {};
  }

  return buildMetadata({
    title: city.seoTitle,
    description: city.seoDescription,
    path: `/city-kits/${city.slug}`,
    image: city.heroImage.src,
    imageAlt: city.heroImage.alt,
    imageWidth: 2400,
    imageHeight: 1600,
  });
}

function formatUpdatedDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}

function Section({
  title,
  children,
  id,
}: {
  title: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="scroll-mt-24 rounded-lg border border-ink/10 bg-paper p-5 shadow-soft">
      <h2 className="text-2xl font-bold leading-tight text-ink">{title}</h2>
      <div className="mt-4 text-base leading-relaxed text-ink/70">{children}</div>
    </section>
  );
}

function PhotoCredit({ image }: { image: ContentImage }) {
  const credit = imageCredits.find(item => item.creditId === image.creditId);
  if (!credit?.licenseChecked || !credit.photographer || !credit.sourcePage) return null;
  const license = credit.license ?? (credit.sourcePlatform === "Unsplash" ? "Unsplash License" : credit.sourcePlatform === "Pexels" ? "Pexels License" : undefined);
  const licenseUrl = credit.licenseUrl ?? (credit.sourcePlatform === "Unsplash" ? "https://unsplash.com/license" : credit.sourcePlatform === "Pexels" ? "https://www.pexels.com/license/" : undefined);
  return <span className="block mt-1">Photo: <a className="underline underline-offset-2" href={credit.sourcePage} target="_blank" rel="noopener noreferrer">{credit.photographer} / {credit.sourcePlatform}</a>{license && licenseUrl ? <> · <a className="underline underline-offset-2" href={licenseUrl} target="_blank" rel="noopener noreferrer">{license}</a></> : null}{credit.sourcePlatform === "Wikimedia Commons" ? " · Resized / displayed with cropping" : null}</span>;
}

function CityPhoto({ image, sizes = "(min-width: 768px) 50vw, 100vw" }: { image: ContentImage; sizes?: string }) {
  return <figure className="min-w-0 overflow-hidden rounded-lg border border-ink/10 bg-paper">
    <div className="relative aspect-[4/3] bg-mist">
      <Image src={image.src} alt={image.alt} fill sizes={sizes} style={{ objectPosition: image.position }} className="object-cover" />
    </div>
    <figcaption className="px-3 py-2.5 text-xs leading-relaxed text-ink/70">{image.caption || image.alt}<PhotoCredit image={image} /></figcaption>
  </figure>;
}

function CityStory({
  title,
  eyebrow,
  image,
  reverse = false,
  children,
  id,
}: {
  title: string;
  eyebrow: string;
  image: ContentImage;
  reverse?: boolean;
  children: ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="scroll-mt-24 grid overflow-hidden rounded-lg bg-mist lg:grid-cols-2 lg:items-start">
      <div className={`p-4 lg:p-5 ${reverse ? "lg:order-2" : ""}`}><CityPhoto image={image} /></div>
      <div className="p-6 md:p-8">
        <p className="text-sm font-bold uppercase tracking-widest text-ember">{eyebrow}</p>
        <h2 className="mt-2 text-3xl leading-tight text-ink">{title}</h2>
        <div className="mt-5 text-base leading-relaxed text-ink/70">{children}</div>
      </div>
    </section>
  );
}

export default async function CityKitDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const city = getCityBySlug(slug);

  if (!city || !cityKitSlugs.includes(slug as (typeof cityKitSlugs)[number])) {
    notFound();
  }

  const meta = cityKitMeta[city.slug];
  const content = getCityGuideContent(city.slug);
  const days = getFirstVisitDays(city.slug);
  const relatedItineraries = itineraries
    .filter((itinerary) => itinerary.cities.includes(city.cityName))
    .slice(0, 3);
  const relatedGuideSlugs =
    content?.relatedGuideSlugs || [
      "how-to-pay-in-china-as-a-foreigner",
      "best-apps-for-traveling-in-china",
      "how-to-book-high-speed-trains-in-china",
    ];
  const relatedGuides = guides.filter((guide) => relatedGuideSlugs.includes(guide.slug)).slice(0, 3);


  return (
    <>
      <SEOJsonLd data={cityJsonLd(city, `/city-kits/${city.slug}`, content?.faq)} />
      <article>
        <header className="relative isolate min-h-[460px] md:min-h-[560px] overflow-hidden bg-ink text-white">
          <Image src={city.heroImage.src} alt={city.heroImage.alt} fill priority loading="eager" sizes="100vw" style={{ objectPosition: city.heroImage.position }} className="object-cover" />
          <div aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(10,26,22,.86) 0%, rgba(10,26,22,.70) 48%, rgba(10,26,22,.25) 100%), linear-gradient(0deg, rgba(10,26,22,.58), transparent 75%)" }} />
          <div className="editorial-container relative flex min-h-[460px] md:min-h-[560px] items-end py-14">
            <div className="max-w-3xl">
              <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-sm text-white/90"><Link href="/" className="underline decoration-white/30 underline-offset-4 hover:text-white">Home</Link><span aria-hidden="true">/</span><Link href="/city-kits" className="underline decoration-white/30 underline-offset-4 hover:text-white">Destinations</Link><span aria-hidden="true">/</span><span>{city.cityName}</span></nav>
              <p className="mb-3 text-sm font-bold uppercase tracking-widest text-mist">First-trip destination guide · {city.chineseName}</p>
              <h1 className="text-4xl leading-[1.06] sm:text-5xl text-white md:text-6xl">{meta.kitTitle}</h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{city.intro}</p>
              <a href="#city-itinerary" className="mt-7 inline-flex min-h-11 items-center justify-center rounded-md bg-ember px-5 py-3 font-bold text-white hover:bg-ember-hover">See the day-by-day plan</a>
              <a href="#city-videos" className="ml-0 mt-3 inline-flex min-h-11 items-center rounded-md border border-white/65 bg-ink/25 px-5 py-3 font-bold text-white hover:bg-ink/50 sm:ml-3">Watch real travel videos</a>
            </div>
          </div>
        </header>
        <div className="editorial-container py-2 text-xs text-ink/65"><PhotoCredit image={city.heroImage} /></div>

        <div className="border-b border-ink/10 bg-paper">
          <div className="editorial-container grid divide-y divide-ink/10 py-3 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            <div className="px-4 py-3 sm:first:pl-0"><p className="text-xs font-bold uppercase text-ink/45">Recommended stay</p><p className="font-semibold">{city.recommendedDays}</p></div>
            <div className="px-4 py-3"><p className="text-xs font-bold uppercase text-ink/45">Best for</p><p className="font-semibold">{city.bestFor.slice(0, 2).join(" · ")}</p></div>
            <div className="px-4 py-3"><p className="text-xs font-bold uppercase text-ink/45">Planning level</p><p className="font-semibold">{meta.difficultyLevel}</p></div>
            <div className="px-4 py-3"><p className="text-xs font-bold uppercase text-ink/45">Guide revised</p><p className="font-semibold">{formatUpdatedDate("2026-12-29")}</p></div>
          </div>
        </div>

        <section id="city-plan" className="scroll-mt-24 px-4 py-12">
          <div className="mx-auto grid max-w-5xl gap-5">
            <nav aria-label="City guide sections" className="flex flex-wrap gap-2">
              {[
                ["city-itinerary", "Day-by-day plan"], ["city-attractions", "Attractions"], ["city-food", "Food"],
                ["city-arrival", "Arrival & transport"], ["city-videos", "Travel videos"], ["city-addresses", "Chinese addresses"],
              ].map(([id, label]) => <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center rounded-full border border-ink/15 bg-paper px-4 py-2 text-sm font-semibold text-ink hover:border-jade hover:text-jade focus-visible:outline focus-visible:outline-2 focus-visible:outline-jade">{label}</a>)}
            </nav>
            <Section title="Why visit">
              <p>
                {content?.whyVisit?.[0] ||
                  `${city.cityName} is a practical first China stop for travelers who want a manageable base, clear transport choices, local food, and useful Chinese addresses before adding more complex routes.`}
              </p>
              <p className="mt-4 border-l-2 border-jade bg-mist px-4 py-3 text-sm">
                If this city is part of a visa-free transit itinerary, verify the immediate route, eligible ports and permitted activity area in the{" "}
                <Link href="/visa-free-transit" className="font-bold text-ember hover:text-ember-hover">
                  Visa-Free Transit Hub
                </Link>{" "}
                before booking.
              </p>
            </Section>

            <Section title="Your first visit, day by day" id="city-itinerary">
              <p className="mb-5">An easy route for a first visit, not a fixed schedule. Adjust to arrival time, opening days, reservations and weather.</p>
              <ol className="grid gap-3 md:grid-cols-2">
                {days.map((day, index) => <li key={day.title} className="min-w-0 rounded-lg border border-ink/10 bg-mist/50 p-4">
                  <p className="text-xs font-bold uppercase tracking-wide text-jade">{day.optional ? "Optional extension" : `Day ${index + 1}`}</p>
                  <h3 className="mt-2 text-lg font-bold text-ink">{day.title}</h3>
                  <p className="mt-2 font-medium text-ink">{day.route}</p>
                  <p className="mt-2 text-sm">{day.tip}</p>
                </li>)}
              </ol>
              <p className="mt-5 text-sm"><strong className="text-ink">Best time to visit:</strong> {city.bestTimeToVisit}</p>
            </Section>

            <Section title="Top attractions" id="city-attractions">
              <div className={`mb-5 grid gap-3 ${city.attractionImages.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>{city.attractionImages.map(image => <CityPhoto key={image.src} image={image} />)}</div>
              <ul className="grid gap-3">
                {(content?.topAttractionsDetailed || city.topAttractions.map((name) => ({
                  name,
                  recommendedTime: "1-3 hours",
                  chineseName: undefined,
                  description: "Use this stop as part of a flexible first-trip route.",
                }))).map((attraction) => (
                  <li key={attraction.name} className="border-l-2 border-ember/35 pl-3">
                    <strong className="text-ink">{attraction.name}{attraction.chineseName ? ` · ${attraction.chineseName}` : ""}</strong>
                    <span className="block text-sm font-semibold text-ink/50">
                      Recommended time: {attraction.recommendedTime}
                    </span>
                    <span>{attraction.description}</span>
                  </li>
                ))}
              </ul>
            </Section>

            {city.foodImage ? <CityStory title="Food to try" id="city-food" eyebrow="Local table" image={city.foodImage}>
              <ul className="grid gap-3">
                {(content?.localFoodsDetailed || city.localFoods.map((food) => ({
                  name: food,
                  chineseName: "",
                  description: "A useful local food to keep on your first-trip list.",
                }))).map((food) => (
                  <li key={`${food.name}-${food.chineseName}`} className="border-l-2 border-ember/35 pl-3">
                    <strong className="text-ink">
                      {food.name}
                      {food.chineseName ? ` · ${food.chineseName}` : ""}
                    </strong>
                    <span className="block">{food.description}</span>
                  </li>
                ))}
              </ul>
            </CityStory> : null}

            <Section title="Arrival, where to stay & getting around" id="city-arrival">
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <h3 className="text-lg font-bold text-ink">Best bases</h3>
                  <ul className="mt-3 grid gap-3">{(content?.bestAreasToStay || city.whereToStay).slice(0, 3).map((area) => <li key={area} className="border-l-2 border-ember/35 pl-3">{area}</li>)}</ul>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-ink">Getting around</h3>
                  <ul className="mt-3 grid gap-3">{city.transportTips.slice(0, 3).map((tip) => <li key={tip} className="border-l-2 border-ember/35 pl-3">{tip}</li>)}</ul>
                </div>
              </div>
              {content?.arrivalTips ? <div className="mt-5 rounded-lg bg-mist/60 p-4 sm:p-5">
                <div className={city.transportImage && ["guangzhou", "shenzhen"].includes(city.slug) ? "grid gap-5 md:grid-cols-2" : ""}>
                  <div>
                    <h3 className="text-lg font-bold text-ink">From the airport or railway station</h3>
                    <ul className="mt-3 grid gap-3">{content.arrivalTips.map(tip => <li key={tip} className="border-l-2 border-jade/40 pl-3">{tip}</li>)}</ul>
                  </div>
                  {city.transportImage && ["guangzhou", "shenzhen"].includes(city.slug) ? <CityPhoto image={city.transportImage} /> : null}
                </div>
              </div> : null}
            </Section>

            {content?.bookInAdvance ? (
              <Section title="What to book in advance">
                <ul className="grid gap-3">
                  {content.bookInAdvance.map((item) => (
                    <li key={item} className="border-l-2 border-ember/35 pl-3">
                      {item}
                    </li>
                  ))}
                </ul>
              </Section>
            ) : null}

            <CityVideoLinks citySlug={city.slug} cityName={city.cityName} />

            <Section title="Useful Chinese addresses" id="city-addresses">
              <p className="mb-4">Copy a Chinese destination into your map or ride-hailing app, or show it to your driver. Verify the exact entrance before travel.</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {city.usefulChineseAddresses.map((address) => {
                  const chineseName = address.chineseName || address.chinese.split(" ").filter(Boolean).at(-1) || address.chinese;
                  return (
                    <div key={address.label} className="flex min-w-0 flex-col rounded-md border border-ink/10 bg-sand p-4">
                      <h3 className="font-bold text-ink">{address.englishName || address.label}</h3>
                      <p className="mt-1 text-lg font-semibold text-ink" lang="zh-CN">{chineseName}</p>
                      <p className="mt-2 text-sm text-ink/70" lang="zh-CN">{address.chineseAddress || address.chinese}</p>
                      <p className="mt-1 text-xs text-ink/65">{address.english}</p>
                      {address.bestUseCase ? <p className="mt-2 text-sm">{address.bestUseCase}</p> : null}
                      {address.taxiOrMetroNote ? <p className="mt-1 text-sm">{address.taxiOrMetroNote}</p> : null}
                      <div className="mt-auto pt-3"><CopyChineseAddress address={address.chineseAddress || address.chinese} label={address.label} /></div>
                    </div>
                  );
                })}
              </div>
            </Section>

            <Section title="Common mistakes">
              <ul className="grid gap-3">
                {city.commonMistakes.map((mistake) => (
                  <li key={mistake} className="border-l-2 border-ember/35 pl-3">
                    {mistake}
                  </li>
                ))}
              </ul>
            </Section>

            <Section title="Local tips">
              <ul className="grid gap-3">
                {meta.localTips.map((tip) => (
                  <li key={tip} className="border-l-2 border-ember/35 pl-3">
                    {tip}
                  </li>
                ))}
              </ul>
            </Section>

            {content?.officialSourceLinks ? (
              <Section title="Official resources">
                <div className="grid gap-3">
                  {content.officialSourceLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border-l-2 border-ember/35 pl-3 text-base text-ink/70 hover:text-ember"
                    >
                      <span className="inline-flex items-center gap-2 font-bold text-ink">
                        {link.label}
                        <ExternalLink aria-hidden="true" size={15} />
                      </span>
                      {link.note ? <span className="block text-sm text-ink/58">{link.note}</span> : null}
                    </a>
                  ))}
                </div>
              </Section>
            ) : null}
          </div>
        </section>
      </article>

      {content?.faq ? <FAQSection faqs={content.faq} /> : null}

      <CityPlanYourStay cityName={city.cityName} citySlug={city.slug} />

      <section className="px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 max-w-3xl">
            <h2 className="text-3xl font-bold leading-tight text-ink">
              {relatedItineraries.length ? "Routes that include "+city.cityName : "Build a trip around "+city.cityName}
            </h2>
          </div>
          {relatedItineraries.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-3">{relatedItineraries.map(itinerary=><ItineraryCard key={itinerary.id} itinerary={itinerary}/>)}</div>
          ) : (
            <div className="rounded-lg border border-ink/10 bg-mist p-5">
              <p className="text-ink/75">Our seven multi-day kits do not currently include {city.cityName}. Start with this city's own day-by-day plan, then use the duration planner to design your wider trip.</p>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2"><a href="#city-itinerary" className="inline-flex min-h-11 items-center font-bold text-jade underline">Use this city's plan</a><TrackedLink href="/tools/china-trip-duration-planner" eventName="city_duration_planner_clicked" eventParams={{city_slug:city.slug}} className="inline-flex min-h-11 items-center font-bold text-jade underline">Plan your travel days</TrackedLink></div>
            </div>
          )}
          <TrackedLink href="/itinerary-kits#route-finder" eventName="city_route_finder_clicked" eventParams={{city_slug:city.slug}} className="mt-5 inline-flex min-h-11 items-center font-bold text-jade underline">Compare all China itineraries</TrackedLink>
        </div>
      </section>

      <section className="bg-ink px-4 py-12 text-white">
        <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="mb-2 text-sm font-bold uppercase text-mist">Printable setup help</p>
            <h2 className="text-3xl font-bold leading-tight">Need payment and app backup cards?</h2>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-white/90">
              The China Payment & Apps Kit gives you printable checklists,
              payment failure backup steps, app stack notes, and taxi or checkout
              phrase cards before your first day in China.
            </p>
          </div>
          <TrackedLink href="/products/china-payment-apps-kit" eventName="guide_paid_cta_clicked" eventParams={{city_slug:city.slug,placement:"city_kit_paid_guide"}} className="inline-flex min-h-12 items-center justify-center rounded-md bg-ember px-5 py-3 text-center font-bold text-white hover:bg-ember-hover">
            Preview the $9.99 Kit
          </TrackedLink>
        </div>
      </section>

      <section className="px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 max-w-3xl">
            <p className="mb-2 text-sm font-bold uppercase text-ember">Related guides</p>
            <h2 className="text-3xl font-bold leading-tight text-ink">
              Prepare the practical details
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {relatedGuides.map((guide) => (
              <GuideCard key={guide.id} guide={guide} />
            ))}
          </div>
        </div>
      </section>

      <ChecklistCTA title="Download the free checklist before you visit" />
      <FeedbackCTA sourceLabel={`city-kit-${city.slug}`} />
      <NewsletterSignup />
    </>
  );
}


