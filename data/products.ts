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
  cover?: string;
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
    slug: "china-payment-apps-kit",
    title: "China Payment & Apps Kit",
    price: "$9.99",
    cover: "/products/2027/payment-2027.png",
    summary: "Set up Alipay and WeChat Pay, link an international card and plan what to do if a payment fails.",
    bestFor: "You want help paying, getting online and using everyday apps in China.",
    includes: [
      "41-page bilingual guide with illustrated steps and QR codes for official resources",
      "10 pages of mobile cards for quick reference offline",
      "3 pages of fillable worksheets with 18 fields",
    ],
    status: "available",
    checkoutProvider: "payhip",
    externalPurchaseUrl: payhipUrls.paymentGuide,
    refundNote: "Review the sample pages before buying. Refunds may be limited after download.",
    updatedAt: "2026-12-30",
  },
  {
    id: "china-arrival-setup-bundle",
    slug: "china-arrival-setup-bundle",
    title: "China Arrival Setup Bundle",
    price: "$24.99",
    cover: "/products/2027/arrival-airport-2027.jpg",
    summary: "Plan your first 24 hours from the airport to your hotel, with transfers for seven cities and the full payment guide in one 81-page bilingual PDF.",
    bestFor: "You want a step-by-step arrival plan as well as help with payments and apps.",
    includes: [
      "Airport transfers for Shanghai, Beijing, Guangzhou, Shenzhen, Chengdu, Xi’an and Hangzhou",
      "Hotel check-in, rail travel, offline phrase cards and worksheets with 21 fillable fields",
      "The 41-page Payment & Apps guide in Part II (one PDF; separate Kit files are not included)",
    ],
    status: "available",
    checkoutProvider: "payhip",
    externalPurchaseUrl: payhipUrls.arrivalBundle,
    refundNote: "Review the sample pages before buying. Refunds may be limited after download.",
    updatedAt: "2026-12-31",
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

export const paymentKit = getProductById("china-payment-apps-setup-guide")!;
export const arrivalBundle = getProductById("china-arrival-setup-bundle")!;
