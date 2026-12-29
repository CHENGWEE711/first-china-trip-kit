import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ExternalLink } from "lucide-react";
import { TripPreparationCTA } from "@/components/TripPreparationCTA";
import { ItineraryBudgetCalculator } from "@/components/ItineraryBudgetCalculator";
import { cityNames, getRouteProfile, railTimetable, railGuide, palaceTickets } from "@/data/itinerary-planning";
import { FAQSection } from "@/components/FAQSection";
import { FeedbackCTA } from "@/components/FeedbackCTA";
import { ItineraryAffiliateRecommendation } from "@/components/ItineraryAffiliateRecommendation";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import { ProductCard } from "@/components/ProductCard";
import { SEOJsonLd } from "@/components/SEOJsonLd";
import { getItineraryBySlug } from "@/data/itineraries";
import { getItineraryGuideContent } from "@/data/itinerary-guide-content";
import { itineraryKitSlugs } from "@/data/kits";
import { getProductsByIds } from "@/data/products";
import { buildMetadata, itineraryJsonLd } from "@/lib/seo";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return itineraryKitSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const itinerary = getItineraryBySlug(slug);

  if (!itinerary) {
    return {};
  }

  return buildMetadata({
    title: itinerary.seoTitle,
    description: itinerary.seoDescription,
    path: `/itinerary-kits/${itinerary.slug}`,
    image: itinerary.heroImage.src,
    imageAlt: itinerary.heroImage.alt,
  });
}

function Section({
  title,
  id,
  children,
}: {
  title: string;
  id?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 rounded-lg border border-ink/10 bg-paper p-5 shadow-soft">
      <h2 className="text-2xl font-bold leading-tight text-ink">{title}</h2>
      <div className="mt-4 text-base leading-relaxed text-ink/70">{children}</div>
    </section>
  );
}

const usefulPhrases = [
  {
    english: "Please take me to this address.",
    chinese: "请带我去这个地址。",
    pinyin: "Qing dai wo qu zhe ge di zhi.",
  },
  {
    english: "Can I pay with Alipay or WeChat Pay?",
    chinese: "可以用支付宝或微信支付吗？",
    pinyin: "Ke yi yong Zhi Fu Bao huo Wei Xin Zhi Fu ma?",
  },
  {
    english: "I have a train to catch.",
    chinese: "我要赶火车。",
    pinyin: "Wo yao gan huo che.",
  },
  {
    english: "Less spicy, please.",
    chinese: "请少辣。",
    pinyin: "Qing shao la.",
  },
];

const companionGuideByItinerary: Record<string, { href: string; label: string; note: string; hubHref?: string; hubLabel?: string }> = {
  "240-hour-visa-free-china-itinerary": {
    href: "/guides/china-240-hour-visa-free-transit-guide",
    label: "Read the detailed 240-hour policy Guide",
    hubHref: "/visa-free-transit#route-check",
    hubLabel: "Check whether your exact route and stay area match the current policy",
    note: "This page is route planning, not an eligibility decision. Use it for inspiration only after the Hub screens nationality, ports, immediate onward routing, timing and permitted areas; use the Guide for the longer explanation.",
  },
  "3-days-in-shanghai": {
    href: "/guides/3-days-in-shanghai-for-first-time-visitors",
    label: "Read the Shanghai planning Guide",
    note: "This itinerary is an executable schedule. Use the editorial Guide when you still need help choosing stops, pacing and neighborhood priorities.",
  },
};

function formatDate(value?: string) {
  if (!value) {
    return null;
  }

  return new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}

export default async function ItineraryKitDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const itinerary = getItineraryBySlug(slug);

  if (!itinerary || !itineraryKitSlugs.includes(slug as (typeof itineraryKitSlugs)[number])) {
    notFound();
  }

  const profile = getRouteProfile(itinerary.slug);
  if (!profile) notFound();
  const content = getItineraryGuideContent(itinerary.slug);
  const products = getProductsByIds(content?.relatedProductIds || []);
  const companionGuide = companionGuideByItinerary[itinerary.slug];
  const bookingReminders = content?.bookingReminders || itinerary.tips;
  const updatedDate = formatDate("2026-12-29");
  const skipItems =
    content?.skipIfTired || [
      "Skip a second major attraction on arrival day if jet lag is heavy.",
      "Skip an optional viewpoint or shopping stop if transport takes longer than expected.",
      "Skip a far-side neighborhood dinner and eat near your hotel when luggage or weather slows the day.",
    ];

  return (
    <>
      <SEOJsonLd data={itineraryJsonLd(itinerary, `/itinerary-kits/${itinerary.slug}`, content?.faq)} />
      <article>
        <header className="relative isolate min-h-[560px] overflow-hidden bg-ink px-4 py-12 text-white">
          <Image
            src={itinerary.heroImage.src}
            alt={itinerary.heroImage.alt}
            fill
            priority
            sizes="100vw"
            style={{ objectPosition: itinerary.heroImage.position }}
            className="object-cover"
            data-testid="itinerary-hero-image"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/72 to-ink/20" />
          <div className="relative mx-auto flex min-h-[464px] max-w-5xl flex-col justify-end">
            <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap gap-2 text-sm text-white/90"><Link href="/" className="underline">Home</Link><span aria-hidden="true">/</span><Link href="/itinerary-kits" className="underline">Itineraries</Link><span aria-hidden="true">/</span><span>{itinerary.title}</span></nav>
            <p className="mb-3 text-sm font-bold uppercase text-mist">Itinerary Kit</p>
            <h1 className="text-4xl font-bold leading-tight text-white md:text-6xl">
              {itinerary.title} Kit
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/80">
              {itinerary.summary}
            </p>
            {content?.importantNotice ? (
              <div className="mt-6 hidden rounded-md border border-white/20 bg-ink/65 p-4 backdrop-blur-sm sm:block">
                <p className="text-sm font-bold uppercase text-ember">Important notice</p>
                <p className="mt-2 text-base leading-relaxed text-white/78">
                  {content.importantNotice}
                </p>
              </div>
            ) : null}
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-md bg-white/12 p-4 backdrop-blur-sm">
                <p className="text-sm font-bold uppercase text-white/55">Duration</p>
                <p className="mt-1 text-base font-semibold text-white">
                  {itinerary.durationDays} days
                </p>
              </div>
              <div className="rounded-md bg-white/12 p-4 backdrop-blur-sm">
                <p className="text-sm font-bold uppercase text-white/55">Cities</p>
                <p className="mt-1 text-base font-semibold text-white">
                  {itinerary.cities.join(" + ")}
                </p>
              </div>
              <div className="rounded-md bg-white/12 p-4 backdrop-blur-sm">
                <p className="text-sm font-bold uppercase text-white/55">Planning tools updated</p>
                <p className="mt-1 text-base font-semibold text-white">{updatedDate}</p>
              </div>
            </div>
          </div>
        </header>

        {content?.importantNotice ? (
          <section className="border-b border-ink/10 bg-sand px-4 py-5 sm:hidden" role="note" aria-label="Important notice">
            <div className="mx-auto max-w-5xl rounded-md border border-ember/25 bg-paper p-4 shadow-soft">
              <p className="text-sm font-bold uppercase text-ember">Important notice</p>
              <p className="mt-2 text-base leading-relaxed text-ink/72">{content.importantNotice}</p>
            </div>
          </section>
        ) : null}

        <nav aria-label="Jump to itinerary section" className="border-b border-ink/10 bg-paper px-4 py-3">
          <div className="mx-auto flex max-w-5xl flex-wrap gap-x-5 gap-y-2 text-sm font-bold text-jade">
            {[["route-overview","Route"],["transport","Transport"],["estimated-budget","Budget"],["day-plan","Daily plan"],["booking","Booking"],["trip-prep","Trip prep"]].map(([id,label])=><a key={id} href={"#"+id} className="inline-flex min-h-11 items-center hover:underline">{label}</a>)}
            <Link href="/itinerary-kits#route-finder" className="inline-flex min-h-11 items-center hover:underline">Find another route</Link>
          </div>
        </nav>
        <section className="px-4 py-8">
          <div className="mx-auto grid max-w-5xl gap-5">
            <Section title="Quick answer">
              <p>
                {content?.routeSummary?.[0] ||
                  `${itinerary.title} is a practical first-trip route for ${itinerary.cities.join(", ")} with ${itinerary.durationDays} days of planning structure.`}
              </p>
              {companionGuide ? (
                <aside className="mt-5 border-l-2 border-jade bg-mist px-4 py-3" aria-label="Related planning guide">
                  <p>{companionGuide.note}</p>
                  <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:gap-5">
                    {companionGuide.hubHref ? (
                      <Link href={companionGuide.hubHref} className="inline-flex min-h-11 items-center font-bold text-ember hover:text-ember-hover">
                        {companionGuide.hubLabel}
                      </Link>
                    ) : null}
                    <Link href={companionGuide.href} className="inline-flex min-h-11 items-center font-bold text-jade hover:text-ember">
                      {companionGuide.label}
                    </Link>
                  </div>
                </aside>
              ) : null}
            </Section>

            <Section title="Who this itinerary is for">
              <p>{itinerary.targetUser}</p>
              {content?.bestForDetails ? (
                <ul className="mt-4 grid gap-3">
                  {content.bestForDetails.map((item) => (
                    <li key={item} className="border-l-2 border-ember/35 pl-3">
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
            </Section>

            {content?.notBestFor ? (
              <Section title="Who should choose a different route">
                <ul className="grid gap-3">
                  {content.notBestFor.map((item) => (
                    <li key={item} className="border-l-2 border-ember/35 pl-3">
                      {item}
                    </li>
                  ))}
                </ul>
              </Section>
            ) : null}

            <Section id="route-overview" title="Route overview">
              <div className="mb-5 flex flex-wrap items-center gap-2 rounded-md bg-mist p-4" aria-label={"Route: "+profile.stops.map(s=>cityNames[s]).join(" to ")}>
                {profile.stops.map((city,index)=><div key={city+"-"+index} className="contents"><Link href={"/city-kits/"+city} className="rounded-full bg-paper px-4 py-2 text-sm font-bold text-jade hover:underline">{cityNames[city]}</Link>{index<profile.stops.length-1 && <span className="font-bold text-ember" aria-hidden="true">→</span>}</div>)}
              </div>
              <p><strong className="text-ink">Pace:</strong> {profile.pace}</p>
              <p className="mt-2"><strong className="text-ink">Hotel bases:</strong> {profile.nights}</p>
              <p className="mt-2"><strong className="text-ink">Best for:</strong> {profile.bestFor}</p>
              <p className="mt-2"><strong className="text-ink">Trade-off:</strong> {profile.tradeoff}</p>
              {profile.transitOnly && <p className="mt-4 border-l-2 border-ember pl-3">This is illustrative route planning, not a visa eligibility decision. <Link href="/visa-free-transit#route-check" className="font-bold text-jade underline">Check your exact route first.</Link></p>}
            </Section>
            <Section id="transport" title="Transport between cities">
              {profile.transfers.length ? <div className="grid gap-3">
                <p className="text-sm">Approximate time on the train, not door-to-door. Station pairs are examples; confirm your exact train, date and station before booking.</p>
                {profile.transfers.map(t=><div key={t.day+t.leg} className="rounded-md border border-ink/10 bg-sand p-4"><p className="text-sm font-bold text-ember">{t.day}</p><h3 className="mt-1 font-bold text-ink">{t.leg}</h3><p className="mt-1 text-sm">{t.stations}</p><p className="mt-1 font-semibold text-jade">{t.ride} in train</p><p className="mt-2 text-sm">{t.tip}</p></div>)}
                <p className="text-sm">Use your passport details exactly as written and carry the same original travel document. Check the arrival station before planning hotel transport.</p>
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold text-jade"><a href={railTimetable} target="_blank" rel="noopener noreferrer" className="underline">Check live trains on 12306</a><a href={railGuide} target="_blank" rel="noopener noreferrer" className="underline">12306 passport and ticket FAQ</a></div>
              </div> : <p>Stay in one city. Use the metro or a taxi for local travel; verify your exact arrival and departure station or airport. For longer excursions, build in a separate return buffer.</p>}
              <Link href="/guides/how-to-book-high-speed-trains-in-china" className="mt-4 inline-flex min-h-11 items-center font-bold text-jade hover:underline">China high-speed train booking guide</Link>
            </Section>
            <Section id="estimated-budget" title="Estimate your trip budget">
              <ItineraryBudgetCalculator profile={profile} />
            </Section>
            <TripPreparationCTA slug={itinerary.slug} />

            <Section title="Step-by-step planning flow">
              <ol className="grid list-decimal gap-3 pl-5">
                <li>Confirm your arrival point, departure point, and hotel base before adding extra neighborhoods or day trips.</li>
                <li>Save Chinese addresses for each station, airport, hotel, and main attraction you expect to use.</li>
                <li>Book time-sensitive tickets first, then leave meals and low-stakes walks flexible for weather and energy.</li>
                <li>Keep one removable stop each day so the route still works if payment setup, transport, or jet lag takes longer than expected.</li>
              </ol>
            </Section>

            <Section id="day-plan" title="Day-by-day plan">
              <div className="grid gap-5">
                {itinerary.dayByDayPlan.map((day) => {
                  const dayImage =
                    itinerary.dailyImages?.[day.day - 1] ??
                    itinerary.routeImages[day.day - 1] ??
                    itinerary.cardImage;
                  return (
                  <section
                    key={day.day}
                    id={`day-${day.day}`}
                    className="rounded-md border border-ink/10 bg-sand p-4"
                    data-testid={`itinerary-day-${day.day}`}
                  >
                    <p className="text-sm font-bold uppercase text-ember">Day {day.day}</p>
                    <h3 className="mt-1 text-xl font-bold leading-tight text-ink">
                      {day.title}
                    </h3>
                    <figure className="relative mt-4 aspect-[16/9] overflow-hidden rounded-md">
                      <Image
                        src={dayImage.src}
                        alt={dayImage.alt}
                        fill
                        loading="lazy"
                        sizes="(min-width: 1024px) 860px, 100vw"
                        style={{ objectPosition: dayImage.position }}
                        className="object-cover"
                        data-testid={`itinerary-day-image-${day.day}`}
                      />
                    </figure>
                    <div className="mt-4 grid gap-3">
                      <p>
                        <strong className="text-ink">Morning:</strong> {day.morning}
                      </p>
                      <p>
                        <strong className="text-ink">Afternoon:</strong> {day.afternoon}
                      </p>
                      <p>
                        <strong className="text-ink">Evening:</strong> {day.evening}
                      </p>
                      <p>
                        <strong className="text-ink">Transport:</strong> {day.transport}
                      </p>
                      <p>
                        <strong className="text-ink">Food:</strong> {day.food}
                      </p>
                      <p>
                        <strong className="text-ink">Budget note:</strong> {day.budgetTip}
                      </p>
                      <p className="border-l-2 border-jade pl-3"><strong className="text-ink">Practical tip:</strong> {day.notes}</p>
                      {content?.dailyAdjustments?.[day.day] && <div className="rounded-md bg-paper p-3 text-sm"><p><strong>If tired:</strong> {content.dailyAdjustments[day.day].ifTired}</p><p className="mt-2"><strong>Rainy-day backup:</strong> {content.dailyAdjustments[day.day].rainyDayBackup}</p></div>}
                    </div>
                  </section>
                  );
                })}
              </div>
            </Section>

            <Section id="booking" title="What to book in advance">
              <ol className="grid list-decimal gap-3 pl-5 font-medium text-ink">{profile.booking.map(item=><li key={item}>{item}</li>)}</ol>
              {profile.stops.includes("beijing") && <a href={palaceTickets} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center font-bold text-jade hover:underline">Official Palace Museum ticket channel</a>}
              <ul className="mt-4 grid gap-3">{bookingReminders.map(item=><li key={item} className="border-l-2 border-ember/35 pl-3">{item}</li>)}</ul>
            </Section>

            {content?.commonMistakes ? (
              <Section title="Common mistakes">
                <ul className="grid gap-3">
                  {content.commonMistakes.map((item) => (
                    <li key={item} className="border-l-2 border-ember/35 pl-3">
                      {item}
                    </li>
                  ))}
                </ul>
              </Section>
            ) : null}

            <Section title="Troubleshooting">
              <ul className="grid gap-3">
                <li className="border-l-2 border-ember/35 pl-3">
                  If transport takes longer than expected, drop the least important
                  optional stop before shortening meals or sleep.
                </li>
                <li className="border-l-2 border-ember/35 pl-3">
                  If payment or mobile data fails, use cash, hotel Wi-Fi, or staff
                  help before moving to the next long transfer.
                </li>
                <li className="border-l-2 border-ember/35 pl-3">
                  If weather changes the main plan, move outdoor skyline, garden,
                  or walking blocks to the clearest day and use museums or malls
                  as buffers.
                </li>
              </ul>
            </Section>

            <Section title="What to skip">
              <ul className="grid gap-3">
                {skipItems.map((item) => (
                  <li key={item} className="border-l-2 border-ember/35 pl-3">
                    {item}
                  </li>
                ))}
              </ul>
            </Section>

            <Section title="Useful Chinese phrases">
              <div className="grid gap-3">
                {usefulPhrases.map((phrase) => (
                  <div key={phrase.english} className="rounded-md bg-sand p-4">
                    <p className="font-semibold text-ink">{phrase.english}</p>
                    <p className="mt-1 text-lg font-semibold text-ink">{phrase.chinese}</p>
                    <p className="mt-1 text-sm text-ink/58">{phrase.pinyin}</p>
                  </div>
                ))}
              </div>
            </Section>

            {content?.chineseAddresses ? (
              <Section title="Chinese addresses">
                <div className="grid gap-3">
                  {content.chineseAddresses.map((address) => (
                    <div key={address.label} className="rounded-md bg-sand p-4">
                      <p className="font-bold text-ink">{address.label}</p>
                      <p className="mt-1">{address.english}</p>
                      <p className="mt-1 text-lg font-semibold text-ink">{address.chinese}</p>
                    </div>
                  ))}
                </div>
              </Section>
            ) : null}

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

      <ItineraryAffiliateRecommendation
        itinerarySlug={itinerary.slug}
        itineraryTitle={itinerary.title}
      />

      {products.length > 0 ? (
        <section className="bg-sand px-4 py-12">
          <div className="mx-auto max-w-7xl">
            <div className="mb-6 max-w-3xl">
              <p className="mb-2 text-sm font-bold uppercase text-ember">Related products</p>
              <h2 className="text-3xl font-bold leading-tight text-ink">
                Planning kits for this route
              </h2>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <FeedbackCTA sourceLabel={`itinerary-kit-${itinerary.slug}`} />
      <NewsletterSignup />
    </>
  );
}

