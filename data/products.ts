import { payhipUrls } from "@/lib/payhip";

export type Product = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  bestFor: string;
  includes: string[];
  price: string;
  status: "comingSoon" | "available";
  checkoutProvider: "stripe" | "gumroad" | "lemon-squeezy" | "payhip" | "manual";
  checkoutUrl?: string;
  gumroadUrl?: string;
  payhipUrl?: string;
  externalPurchaseUrl?: string;
  localDownloadUrl?: string;
  mobileDownloadUrl?: string;
  previewPdfUrl?: string;
  refundNote: string;
  structuredDataDescription?: string;
  updatedAt: string;
  isNextLaunch?: boolean;
};

export const products: Product[] = [
  {
    id: "china-first-trip-checklist",
    slug: "china-first-trip-checklist",
    title: "China First Trip Checklist",
    summary:
      "The 2027 bilingual travel toolkit: a five-page printable checklist and two mobile quick cards for preparing your first China trip.",
    bestFor: "Travelers who want a simple pre-flight checklist before arriving in China.",
    includes: [
      "2027 bilingual printable checklist (5 pages)",
      "Entry eligibility and pre-flight preparation",
      "Payment, apps, internet and transport",
      "First 24 hours and emergency phrases",
      "Seven city ideas, sample budgets and official links",
      "Mobile offline checklist and emergency cards (2 pages)",
    ],
    price: "$0+",
    status: "available",
    checkoutProvider: "payhip",
    externalPurchaseUrl: payhipUrls.freeChecklist,
    localDownloadUrl: "/china-first-time-visitor-checklist.pdf",
    mobileDownloadUrl: "/china-travel-mobile-cards-2027.pdf",
    previewPdfUrl: "",
    refundNote:
      "Free local download is available. Optional support is offered only through an active checkout link.",
    updatedAt: "2026-12-30",
  },
  {
    id: "china-payment-apps-setup-guide",
    slug: "china-payment-apps-setup-guide",
    title: "China Payment & Apps Setup Guide",
    summary:
      "A printable setup pack for Alipay, WeChat Pay, essential apps, payment backups, and first-day troubleshooting.",
    structuredDataDescription:
      "A step-by-step pre-arrival setup pack for Alipay, WeChat Pay, maps, translation, ride-hailing, and payment backups.",
    bestFor:
      "First-time visitors who feel anxious about mobile payments, Chinese apps, taxis, and what to do if something fails on arrival day.",
    includes: [
      "Alipay setup checklist",
      "WeChat Pay backup checklist",
      "Payment backup decision tree",
      "Essential China apps stack",
      "First-day payment test plan",
      "Payment failure troubleshooting table",
      "Taxi and checkout Chinese phrase cards",
      "Hotel address card template",
      "Payment backup card",
      "Before-you-fly checklist",
      "Official verification reminders",
    ],
    price: "$7",
    status: "available",
    checkoutProvider: "payhip",
    externalPurchaseUrl: payhipUrls.paymentGuide,
    previewPdfUrl: "",
    refundNote:
      "Digital delivery is handled by Payhip after purchase. Refunds may be limited after download.",
    updatedAt: "2026-07-09",
    isNextLaunch: true,
  },
  {
    id: "china-arrival-setup-bundle",
    slug: "china-arrival-setup-bundle",
    title: "China Arrival Setup Bundle",
    summary:
      "A seven-file pre-arrival setup system with the complete $7 Payment & Apps Guide, internet planning, Chinese address tools, first-day routing and offline backups.",
    structuredDataDescription:
      "A practical seven-file PDF system for first-time visitors preparing payments, mobile data, hotel details, airport transfer, first-day actions and offline backups for China.",
    bestFor:
      "First-time visitors who want one printable, offline arrival plan after completing the free China Arrival Readiness Checker.",
    includes: [
      "15 / 30 / 60-minute Read Me First routes",
      "30-page China Arrival Setup Guide",
      "Complete $7 Payment & Apps Setup Guide",
      "10 bilingual Mobile Quick Cards",
      "Fillable My China Arrival Sheet",
      "Five troubleshooting decision trees",
      "Offline checklist, sources and update log",
    ],
    price: "$19",
    status: "available",
    checkoutProvider: "payhip",
    externalPurchaseUrl: payhipUrls.arrivalBundle,
    previewPdfUrl: "/products/previews/china-arrival-setup-bundle-preview.pdf",
    refundNote:
      "Digital delivery is handled by Payhip after purchase. Review the sample preview before buying; refunds may be limited after download.",
    updatedAt: "2026-07-29",
  },
  {
    id: "shanghai-3-day-travel-kit",
    slug: "shanghai-3-day-travel-kit",
    title: "Shanghai 3-Day Travel Kit",
    summary:
      "A practical 3-day Shanghai kit with daily routes, food ideas, Chinese addresses, metro tips, taxi cards, and first-time visitor notes.",
    bestFor:
      "Travelers landing in Shanghai who want hotel areas, daily routes, food notes, Chinese addresses, and booking reminders in one place.",
    includes: [
      "Daily route cards",
      "Food and neighborhood ideas",
      "Chinese addresses and taxi cards",
      "Metro and airport transfer notes",
      "First-time visitor reminders",
    ],
    price: "$9",
    status: "comingSoon",
    checkoutProvider: "manual",
    externalPurchaseUrl: "",
    previewPdfUrl: "",
    refundNote:
      "Refund and delivery details will be shown before purchase when this kit opens.",
    updatedAt: "2026-07-07",
  },
  {
    id: "10-day-classic-china-itinerary",
    slug: "10-day-classic-china-itinerary",
    title: "10-Day Classic China Itinerary",
    summary:
      "A classic first-time China route with city-by-city planning, train connections, hotel area suggestions, booking reminders, and printable daily schedules.",
    bestFor:
      "Visitors planning one classic China trip and wanting fewer planning tabs, fewer transfer surprises, and a clearer booking order.",
    includes: [
      "City-by-city planning notes",
      "Train connection guidance",
      "Hotel area suggestions",
      "Attraction booking checklist",
      "Printable daily schedules",
    ],
    price: "$19",
    status: "comingSoon",
    checkoutProvider: "manual",
    externalPurchaseUrl: "",
    previewPdfUrl: "",
    refundNote:
      "Refund and delivery details will be shown before purchase when this kit opens.",
    updatedAt: "2026-07-07",
  },
];

export function getProductById(id: string) {
  return products.find((product) => product.id === id);
}

export function getProductsByIds(ids: string[]) {
  return ids.map(getProductById).filter((product): product is Product => Boolean(product));
}
