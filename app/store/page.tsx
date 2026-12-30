import Link from "next/link";
import { ProductActionButton } from "@/components/ProductActionButton";
import { NewsletterForm } from "@/components/NewsletterForm";
import { ProductCard } from "@/components/ProductCard";
import { ProductLadderComparison } from "@/components/ProductLadderComparison";
import { KitPair } from "@/components/TravelKit";
import { GuidePreview } from "@/components/PaymentHubInteractive";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { getProductById, paymentKit, arrivalBundle } from "@/data/products";
import { buildMetadata } from "@/lib/seo";
import { hasWhatsAppContact } from "@/lib/whatsapp";
import { siteConfig } from "@/lib/site";

export const metadata = buildMetadata({
  title: "China Travel Kits | First China Trip Kit",
  description: `Compare the free checklist, ${paymentKit.title} (${paymentKit.price}) and ${arrivalBundle.title} (${arrivalBundle.price}).`,
  path: "/store",
});

export default function StorePage() {
  const whatsappEnabled = hasWhatsAppContact();
  const checklist = getProductById("china-first-trip-checklist")!;

  return (
    <>
      <section className="bg-sand px-5 py-14" id="upcoming-travel-kits">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-ember">2027 editions · English + 中文</p>
          <h1 className="text-5xl text-ink">China travel kits</h1>
          <p className="mb-8 mt-4 text-lg text-ink/75">Start with the <a href="#checklist" className="font-semibold text-ember underline">free checklist</a> or <a href="#free-vs-paid" className="font-semibold text-ember underline">compare the kits</a> for your first day in China.</p>
          <KitPair />
          <div className="mt-6">
              <ProductActionButton
                canBuy
                className="mt-0 w-full sm:w-auto"
                eventNames={["checklist_download_clicked"]}
                href="/china-first-time-visitor-checklist.pdf"
                download
                label="Download Free Checklist"
                placement="store_hero"
                productId="china-first-trip-checklist"
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink/68">
              <span>2027 edition · 5 bilingual printable pages</span>
              <ProductActionButton canBuy download href="/china-travel-mobile-cards-2027.pdf" label="Free mobile cards (2 pages)" productId="china-first-trip-checklist" placement="store_hero_mobile" eventNames={["checklist_download_clicked"]} analyticsParams={{ format: "mobile_cards" }} className="!min-h-0 !w-auto !rounded-none !bg-transparent !p-0 !text-jade !shadow-none underline underline-offset-4 hover:!bg-transparent hover:!text-ember" />
            </div>
        </div>
      </section>
      <ProductLadderComparison id="free-vs-paid" />
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 lg:grid-cols-2" id="inside-the-guide">
        <div id="checklist" className="scroll-mt-24"><ProductCard product={checklist} /></div>
        <div id="preview-pages" className="scroll-mt-24">
          <h2 className="mb-6 text-3xl">Inside the {paymentKit.title}</h2>
          <GuidePreview />
          <Link className="mt-6 block font-semibold text-ember underline" href={`/products/${paymentKit.slug}`}>Explore all three PDFs · {paymentKit.price}</Link>
        </div>
      </section>
      <section id="product-updates" className="bg-ink px-4 py-10 text-white">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-[1fr_420px] md:items-center">
          <div>
            <p className="mb-3 text-sm font-bold uppercase text-mist">Product updates</p>
            <h2 className="text-3xl font-bold leading-tight">Want future travel kits?</h2>
            <p className="mt-3 max-w-2xl text-base text-white/72">
              Join the list for new city kits, route packs, and China travel updates.
            </p>
          </div>
          <NewsletterForm source="store-notify" compact />
        </div>
      </section>

      <section className="bg-paper px-4 py-12">
        <div className="mx-auto grid max-w-5xl gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="text-3xl font-bold leading-tight text-ink">
              Digital delivery and refund notes
            </h2>
            <p className="mt-3 text-base text-ink/68">
              Digital kits are delivered through Payhip after purchase. {" "}
              Because these are downloadable digital planning files, refunds may be
              limited after download. If you purchased the wrong file or cannot access your guide,
              contact{" "}
              <a href={`mailto:${siteConfig.contactEmail}`} className="font-semibold text-ember">
                {siteConfig.contactEmail}
              </a>{" "}
              and we will review the issue.
            </p>
            <p className="mt-3 text-base text-ink/68">
              Read the{" "}
              <Link href="/refund-policy" className="font-semibold text-ember">
                Digital Delivery and Refund Policy
              </Link>
              .
            </p>
            <h2 className="mt-9 text-3xl font-bold leading-tight text-ink">
              Important travel disclaimer
            </h2>
            <p className="mt-3 text-base text-ink/68">
              First China Trip Kit provides travel planning information only. We do
              not provide legal, immigration, visa, financial, or official government
              advice. Visa rules, payment app support, transport policies, and attraction
              booking requirements may change. Always verify current official requirements
              before booking or traveling.
            </p>
          </div>
          {whatsappEnabled ? (
            <aside className="rounded-lg border border-ink/10 bg-sand p-5 shadow-soft">
              <h2 className="text-2xl font-bold leading-tight text-ink">
                Need help choosing a guide?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink/68">
                Message us on WhatsApp with your travel month, trip length, and
                the problem you are trying to solve.
              </p>
              <WhatsAppLink
                placement="store_support"
                sourcePage="/store"
                className="mt-5 w-full sm:w-fit"
              />
              <p className="mt-4 text-sm leading-relaxed text-ink/58">
                WhatsApp is for general trip-planning and digital-product support
                questions. We do not provide legal, immigration, visa, financial,
                or official government advice.
              </p>
            </aside>
          ) : null}
        </div>
      </section>
    </>
  );
}
