import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Building2,
  CheckCircle2,
  Clock3,
  Landmark,
  MapPin,
  MoonStar,
  Mountain,
  PlaneTakeoff,
  CalendarDays,
  ShieldCheck,
  Smartphone,
  TrainFront,
  Utensils,
  WalletCards,
  Wifi,
} from "lucide-react";
import { buttonClassName } from "@/components/Button";
import { Container } from "@/components/Container";
import { GuideCard } from "@/components/GuideCard";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import { ProductActionButton } from "@/components/ProductActionButton";
import { Section } from "@/components/Section";
import { SectionHeader } from "@/components/SectionHeader";
import { SEOJsonLd } from "@/components/SEOJsonLd";
import { TrackedLink } from "@/components/TrackedLink";
import { cities } from "@/data/cities";
import { guides } from "@/data/guides";
import { homeCitySlides } from "@/data/images";
import imageCredits from "@/data/image-credits.json";
import { CityPhotoCarousel } from "@/components/CityPhotoCarousel";
import { itineraries } from "@/data/itineraries";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { payhipUrls } from "@/lib/payhip";

export const metadata: Metadata = buildMetadata({
  title: "First China Trip Kit | Visas, Payments, Apps & Itineraries",
  description:
    "Plan a first China trip with practical help for visa-free entry checks, payments, apps, cities, transport and realistic itineraries.",
  path: "/",
  image: "/images/cities/shanghai-bund-skyline.webp",
  imageAlt: "Shanghai skyline across the Huangpu River near the Bund",
  imageWidth: 2000,
  imageHeight: 1333,
});

const featuredGuideSlugs = [
  "how-to-pay-in-china-as-a-foreigner",
  "best-apps-for-traveling-in-china",
  "china-240-hour-visa-free-transit-guide",
] as const;

const taskLinks = [
  {
    title: "Can I Enter Visa-Free?",
    body: "Check your passport and route before booking.",
    href: "/visa-free-transit",
    icon: PlaneTakeoff,
  },
  {
    title: "Set Up Payments & Apps",
    body: "Get mobile payments and essential apps ready.",
    href: "/payments-and-apps",
    icon: Smartphone,
  },
  {
    title: "Choose My First Cities",
    body: "Find the right cities for your first China trip.",
    href: "/city-kits",
    icon: MapPin,
  },
  {
    title: "Build My Itinerary",
    body: "Turn your ideas into a simple, realistic plan.",
    href: "/itinerary-kits#route-finder",
    icon: CalendarDays,
  },
] as const;

const beforeYouFlyItems = [
  {
    number: "01",
    title: "Visa",
    href: "/visa-free-transit",
    label: "Check the visa-free questions",
    icon: ShieldCheck,
    bullets: [
      "Match the policy to your passport and exact purpose.",
      "Check entry and exit ports before booking.",
      "Verify changing rules with official sources.",
    ],
  },
  {
    number: "02",
    title: "Payments",
    href: "/payments-and-apps",
    label: "Build a payment backup plan",
    icon: WalletCards,
    bullets: [
      "Set up a primary mobile wallet.",
      "Add a second card or payment option.",
      "Carry a small cash backup on arrival day.",
    ],
  },
  {
    number: "03",
    title: "Apps & Internet",
    href: "/payments-and-apps#apps",
    label: "Prepare the essential app stack",
    icon: Wifi,
    bullets: [
      "Choose data access before you land.",
      "Save maps, translation and addresses offline.",
      "Test logins while you still have time to fix them.",
    ],
  },
  {
    number: "04",
    title: "Transport & Arrival",
    href: "/guides/how-to-book-high-speed-trains-in-china",
    label: "Plan the first transfer",
    icon: TrainFront,
    bullets: [
      "Save the exact airport or station name.",
      "Keep the hotel address in Chinese.",
      "Leave extra time for your first train day.",
    ],
  },
] as const;

const experienceLinks = [
  {
    title: "Futuristic China",
    body: "Skyline, design and high-energy city life.",
    href: "/city-kits/shanghai",
    icon: Building2,
  },
  {
    title: "Ancient China",
    body: "City walls, dynasties and living heritage.",
    href: "/city-kits/xian",
    icon: Landmark,
  },
  {
    title: "Nature & Mountains",
    body: "A softer route around lake and tea country.",
    href: "/city-kits/hangzhou",
    icon: Mountain,
  },
  {
    title: "Food & Street Markets",
    body: "Order with more confidence and less guesswork.",
    href: "/guides/china-food-ordering-guide",
    icon: Utensils,
  },
  {
    title: "High-Speed Rail Journeys",
    body: "Connect cities without losing a day to friction.",
    href: "/guides/how-to-book-high-speed-trains-in-china",
    icon: TrainFront,
  },
  {
    title: "China After Dark",
    body: "River lights, neighborhoods and late dinners.",
    href: "/city-kits/shanghai",
    icon: MoonStar,
  },
  {
    title: "Slow China",
    body: "Canals, gardens and space to wander.",
    href: "/city-kits/suzhou",
    icon: Clock3,
  },
  {
    title: "Visa-Free Stopover",
    body: "Shape an eligible transit stay around a valid route.",
    href: "/visa-free-transit",
    icon: PlaneTakeoff,
  },
] as const;

export default function HomePage() {
  const paymentGuideBuyUrl = payhipUrls.paymentGuide;
  const featuredGuides = featuredGuideSlugs.flatMap((slug) =>
    guides.filter((guide) => guide.slug === slug),
  );
  const classicItinerary = itineraries.find(
    (itinerary) => itinerary.slug === "10-days-classic-china-itinerary",
  )!;
  const popularItems = [
    {
      title: featuredGuides[0].title,
      category: "Payment guide",
      href: `/guides/${featuredGuides[0].slug}`,
      image: featuredGuides[0].featuredImage,
    },
    {
      title: featuredGuides[2].title,
      category: "Visa-free planning",
      href: `/guides/${featuredGuides[2].slug}`,
      image: featuredGuides[2].featuredImage,
    },
    {
      title: classicItinerary.title,
      category: "10-day itinerary",
      href: `/itinerary-kits/${classicItinerary.slug}`,
      image: classicItinerary.cardImage,
    },
  ];
  const trendingCities = ["xian", "shanghai"].flatMap((slug) =>
    cities.filter((city) => city.slug === slug),
  );
  const homeJsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: siteConfig.name,
      url: absoluteUrl("/"),
      description: siteConfig.description,
      inLanguage: "en",
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: siteConfig.name,
      url: absoluteUrl("/"),
      email: siteConfig.contactEmail,
    },
  ];

  return (
    <>
      <SEOJsonLd data={homeJsonLd} />

      <section id="home-hero" data-testid="home-hero" className="bg-paper">
        <Container
          size="wide"
          className="grid items-center gap-8 py-9 sm:gap-10 sm:py-12 lg:grid-cols-[minmax(0,0.90fr)_minmax(0,1.10fr)] lg:gap-10 lg:px-8 lg:pb-8 lg:pt-12 xl:gap-12 xl:pt-14"
        >
          <div className="flex flex-col justify-center lg:py-4">
            <h1 className="max-w-3xl text-[clamp(2.6rem,4.8vw,4.5rem)] leading-[1.03] tracking-[-0.035em] text-[#183b2f]">
              <span className="xl:block">Your first China</span>{" "}<span className="xl:block">trip, made easy.</span>
            </h1>
            <p className="mt-5 max-w-[34rem] text-base leading-relaxed text-ink/80 sm:text-lg md:text-xl">
              Check entry rules, set up payments, choose the right cities and build a trip you feel ready for.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 sm:mt-9">
              <TrackedLink
                href="/start-here"
                eventName="hero_primary_cta_clicked"
                eventParams={{ item_name: "Plan Your First China Trip", section: "homepage_hero" }}
                className={`${buttonClassName("primary")} min-h-12 rounded-[10px] px-6 py-3.5 text-base shadow-none max-[399px]:w-full`}
              >
                <span>Plan Your First China Trip</span>
                <ArrowRight aria-hidden="true" size={20} />
              </TrackedLink>
              <TrackedLink
                href="/payments-and-apps"
                eventName="homepage_task_clicked"
                eventParams={{ item_name: "Set Up Payments & Apps", section: "homepage_hero" }}
                className="inline-flex min-h-11 items-center text-[15px] font-semibold text-jade underline decoration-jade/60 underline-offset-4 hover:decoration-jade"
              >
                Set Up Payments &amp; Apps
              </TrackedLink>
            </div>
            <TrackedLink href="/tools/china-arrival-readiness-checker" eventName="homepage_readiness_clicked" className="mt-2 inline-flex min-h-11 w-fit items-center text-sm font-medium text-jade underline decoration-jade/60 underline-offset-4 hover:decoration-jade sm:mt-3 sm:text-[15px]">
              Check my arrival readiness
            </TrackedLink>
          </div>
          <CityPhotoCarousel slides={homeCitySlides.map((slide) => {
            const credit = imageCredits.find((item) => item.creditId === slide.image.creditId);
            if (!credit?.licenseChecked || !credit.license || !credit.licenseUrl) {
              throw new Error(`Missing verified photo credit: ${slide.image.creditId}`);
            }
            return {
              ...slide,
              credit: {
                photographer: credit.photographer,
                platform: credit.sourcePlatform,
                sourcePage: credit.sourcePage,
                license: credit.license,
                licenseUrl: credit.licenseUrl,
              },
            };
          })} />
        </Container>
      </section>

      <Section id="home-tasks" variant="light" spacing="compact" className="!pt-4 sm:!pt-6" containerSize="wide" containerClassName="lg:px-8">
        <h2 className="mb-6 text-3xl leading-tight text-[#183b2f] sm:mb-7 sm:text-4xl lg:text-5xl">Plan your trip, step by step</h2>
        <div data-testid="homepage-task-grid" className="grid overflow-hidden rounded-[12px] border border-jade/40 sm:grid-cols-2 lg:grid-cols-4">
          {taskLinks.map((item, index) => {
            const Icon = item.icon;
            return (
              <TrackedLink
                key={item.title}
                href={item.href}
                eventName="homepage_task_clicked"
                eventParams={{ item_name: item.title, section: "homepage_tasks" }}
                className={`group relative flex min-w-0 flex-col p-5 text-ink transition-colors hover:bg-mist/80 focus-visible:z-10 focus-visible:outline-offset-[-3px] sm:min-h-[176px] sm:p-6 ${index < 3 ? "border-b border-jade/20" : ""} ${index % 2 === 0 ? "sm:border-r sm:border-jade/20" : ""} ${index >= 2 ? "sm:border-b-0" : ""} ${index < 3 ? "lg:border-b-0 lg:border-r lg:border-jade/20" : ""}`}
              >
                <Icon aria-hidden="true" size={34} strokeWidth={1.6} className="text-jade" />
                <h3 className="mt-3 font-sans text-lg font-bold leading-tight tracking-[-0.025em] text-ink sm:text-[19px] xl:text-xl">{item.title}</h3>
                <div className="mt-2 flex flex-1 items-end gap-3">
                  <p className="flex-1 text-sm leading-relaxed text-ink/75 sm:text-[15px]">{item.body}</p>
                  <ArrowRight aria-hidden="true" size={20} className="mb-1 shrink-0 text-jade transition-transform group-hover:translate-x-1" />
                </div>
              </TrackedLink>
            );
          })}
        </div>
      </Section>

      <Section id="home-trending" variant="light" spacing="compact">
        <SectionHeader
          title="Discover China in real life"
          description="Explore eight cities and watch real travel videos before you go."
          actionHref="/city-kits"
          actionLabel="Compare all destinations"
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {trendingCities.map((city) => (
            <TrackedLink
              key={city.slug}
              href={`/city-kits/${city.slug}`}
              eventName="homepage_trending_clicked"
              eventParams={{ item_name: city.cityName, section: "homepage_trending" }}
              className="group relative min-h-[420px] overflow-hidden rounded-lg bg-ink text-white shadow-editorial"
            >
              <Image
                src={city.heroImage.src}
                alt={city.heroImage.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                style={{ objectPosition: city.heroImage.position }}
                className="object-cover transition duration-700 group-hover:scale-[1.025]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/68">
                  {city.bestFor.slice(0, 2).join(" · ")}
                </p>
                <div className="mt-3 flex items-end justify-between gap-4">
                  <div>
                    <h2 className="text-4xl text-white md:text-5xl">{city.cityName}</h2>
                    <p className="mt-2 text-sm text-white/72">A realistic first stay: {city.recommendedDays}</p>
                  </div>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-paper text-ember">
                    <ArrowRight aria-hidden="true" size={19} />
                  </span>
                </div>
              </div>
            </TrackedLink>
          ))}
        </div>
      </Section>

      <Section id="home-popular" variant="light">
        <SectionHeader
          eyebrow="Practical reading"
          title="Essential first-trip guides"
          description="Start with these common travel planning questions."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {popularItems.map((item) => (
            <TrackedLink
              key={item.href}
              href={item.href}
              eventName="homepage_popular_content_clicked"
              eventParams={{ item_name: item.title, section: "homepage_popular" }}
              className="group overflow-hidden rounded-lg border border-ink/10 bg-surface shadow-soft"
            >
              <div className="relative aspect-[3/2] overflow-hidden bg-mist">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  style={{ objectPosition: item.image.position }}
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-jade">{item.category}</p>
                <h2 className="mt-3 text-2xl leading-tight text-ink">{item.title}</h2>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-ember">
                  Read the guide <ArrowRight aria-hidden="true" size={16} />
                </span>
              </div>
            </TrackedLink>
          ))}
        </div>
      </Section>

      <Section id="home-before-you-fly" variant="dark">
        <SectionHeader
          eyebrow="Before you fly"
          title="Four systems to make arrival day easier"
          description="Keep the preparation short, testable and backed up. Entry rules can change, so verify official requirements before relying on any visa-free route."
          inverse
        />
        <div className="grid overflow-hidden rounded-lg border border-white/15 md:grid-cols-2">
          {beforeYouFlyItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className={`p-6 sm:p-8 ${index % 2 === 0 ? "bg-white/[0.045]" : "bg-white/[0.085]"} ${index < 2 ? "border-b border-white/15" : ""} ${index % 2 === 0 ? "md:border-r md:border-white/15" : ""}`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-mist">{item.number}</span>
                  <Icon aria-hidden="true" size={24} className="text-mist" />
                </div>
                <h2 className="mt-7 text-3xl text-white">{item.title}</h2>
                <ul className="mt-5 grid gap-2.5 text-[15px] leading-relaxed text-white/70">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <CheckCircle2 aria-hidden="true" size={17} className="mt-1 shrink-0 text-mist" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <TrackedLink
                  href={item.href}
                  eventName="homepage_before_fly_clicked"
                  eventParams={{ item_name: item.title, section: "homepage_before_you_fly" }}
                  className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
                >
                  {item.label} <ArrowRight aria-hidden="true" size={16} />
                </TrackedLink>
              </article>
            );
          })}
        </div>
      </Section>

      <Section id="home-experiences" variant="light">
        <SectionHeader
          eyebrow="Choose by feeling, not just city names"
          title="Explore China Your Way"
          description="Find the experiences you most want to include."
        />
        <div className="grid border-y border-ink/12 sm:grid-cols-2 lg:grid-cols-4">
          {experienceLinks.map((item, index) => {
            const Icon = item.icon;
            return (
              <TrackedLink
                key={item.title}
                href={item.href}
                eventName="homepage_experience_clicked"
                eventParams={{ item_name: item.title, section: "homepage_experiences" }}
                className={`group min-h-[230px] border-b border-ink/12 p-6 transition hover:bg-sand/60 sm:border-r ${index % 2 === 1 ? "sm:border-r-0" : ""} ${index >= 6 ? "border-b-0" : ""} ${index % 4 === 3 ? "lg:border-r-0" : "lg:border-r"} ${index >= 4 ? "lg:border-b-0" : "lg:border-b"}`}
              >
                <Icon aria-hidden="true" size={24} className="text-ember" />
                <h2 className="mt-4 text-2xl leading-tight text-ink">{item.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink/62">{item.body}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-jade">
                  Explore <ArrowRight aria-hidden="true" size={15} className="transition group-hover:translate-x-1" />
                </span>
              </TrackedLink>
            );
          })}
        </div>
      </Section>

      <Section
        id="home-product"
        variant="warm"
        containerClassName="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center"
      >
        <TrackedLink
          href="/store#inside-the-guide"
          eventName="homepage_product_preview_clicked"
          eventParams={{
            item_name: "China Payment & Apps Setup Guide",
            section: "homepage_product_visual",
          }}
          className="group block"
        >
          <div
            data-testid="product-preview"
            className="grid min-h-[430px] grid-cols-[1.12fr_0.88fr] gap-3 rounded-lg bg-jade p-4 shadow-editorial sm:min-h-[520px] sm:gap-4 sm:p-6"
          >
            <div className="relative row-span-3 overflow-hidden rounded-md border-4 border-paper bg-paper shadow-editorial transition duration-500 group-hover:-translate-y-1">
              <Image
                src="/products/previews/payment-apps-guide-cover.png"
                alt="Cover of the China Payment and Apps Setup Guide"
                fill
                sizes="(min-width: 1024px) 30vw, 56vw"
                className="object-cover object-top"
              />
            </div>
            {[
              {
                src: "/products/previews/payment-apps-guide-decision-tree.png",
                alt: "Payment backup decision tree preview",
              },
              {
                src: "/products/previews/payment-apps-guide-app-stack.png",
                alt: "Essential China travel apps stack preview",
              },
              {
                src: "/products/previews/payment-apps-guide-hotel-card.png",
                alt: "Offline hotel address card preview",
              },
            ].map((preview) => (
              <div
                key={preview.src}
                className="relative overflow-hidden rounded-md border-2 border-paper bg-paper shadow-soft"
              >
                <Image
                  src={preview.src}
                  alt={preview.alt}
                  fill
                  sizes="(min-width: 1024px) 17vw, 40vw"
                  className="object-cover object-top"
                />
              </div>
            ))}
          </div>
        </TrackedLink>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ember">
            Printable PDF · immediate digital access · $7
          </p>
          <h2 className="mt-4 text-4xl leading-tight text-ink md:text-5xl">Set Up China Before You Land</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/68">
            The China Payment &amp; Apps Setup Guide turns the most common first-day problems into a
            compact pre-arrival setup plan.
          </p>
          <ul className="mt-8 grid gap-4">
            {[
              "Set up Alipay and WeChat Pay",
              "Install essential China travel apps",
              "Save practical arrival-day backups",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-ink/78">
                <BadgeCheck aria-hidden="true" className="mt-1 shrink-0 text-jade" size={20} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <TrackedLink
              href="/store#inside-the-guide"
              eventName="homepage_product_preview_clicked"
              eventParams={{
                item_name: "China Payment & Apps Setup Guide",
                section: "homepage_product_cta",
              }}
              className={`${buttonClassName("secondary", "bg-surface")} w-full sm:w-fit`}
            >
              <BookOpen aria-hidden="true" size={18} />
              <span>Preview the Guide</span>
            </TrackedLink>
            <ProductActionButton
              canBuy={Boolean(paymentGuideBuyUrl)}
              href={paymentGuideBuyUrl}
              isExternal
              label="Buy securely on Payhip — $7"
              productId="china-payment-apps-setup-guide"
              placement="home_product"
              eventNames={["payment_apps_guide_buy_clicked", "payment_guide_buy_clicked"]}
              analyticsParams={{
                item_name: "China Payment & Apps Setup Guide",
                section: "homepage_product",
              }}
            />
          </div>
        </div>
      </Section>

      <Section id="home-guides" variant="light">
        <SectionHeader
          eyebrow="Featured guides"
          title="Three practical reads for the highest-friction decisions"
          description="Practical answers to the questions travelers ask before their first trip."
          actionHref="/guides"
          actionLabel="View all guides"
        />
        <div className="grid gap-8 lg:grid-cols-3">
          {featuredGuides.map((guide) => (
            <GuideCard key={guide.id} guide={guide} />
          ))}
        </div>
      </Section>

      <div id="free-checklist" className="scroll-mt-24">
        <NewsletterSignup />
      </div>
    </>
  );
}

