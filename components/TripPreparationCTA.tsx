import { ProductActionButton } from "@/components/ProductActionButton";
import { TrackedLink } from "@/components/TrackedLink";
import { payhipUrls } from "@/lib/payhip";

export function TripPreparationCTA({slug}:{slug:string}) {
  const placement = "itinerary_trip_prep";
  return (
    <section id="trip-prep" className="scroll-mt-24 rounded-lg border border-jade/20 bg-mist p-5 sm:p-6">
      <h2 className="text-2xl font-bold text-ink">Get ready before you fly</h2>
      <p className="mt-2 text-ink/70">Your route is only half the plan. Set up payments, mobile data and offline backups before arrival.</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg bg-paper p-4">
          <h3 className="font-bold text-ink">Free first-trip checklist</h3>
          <p className="mt-2 text-sm text-ink/70">A printable entry, payment, apps and arrival-day checklist. No signup required.</p>
          <ProductActionButton canBuy href="/china-first-time-visitor-checklist.pdf" download productId="china-first-trip-checklist" placement={placement} analyticsParams={{itinerary_slug:slug}} eventNames={["checklist_download_clicked"]} label="Download free PDF" className="mt-4 inline-flex min-h-11 items-center rounded-md bg-jade px-4 py-2 font-bold text-white hover:bg-ink"/>
        </div>
        <div className="rounded-lg bg-paper p-4">
          <h3 className="font-bold text-ink">China Payment & Apps Kit · $9.99</h3>
          <p className="mt-2 text-sm text-ink/70">Detailed printable setup cards, payment troubleshooting and practical offline backups.</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <TrackedLink href="/products/china-payment-apps-kit" eventName="itinerary_paid_guide_preview_clicked" eventParams={{itinerary_slug:slug}} className="inline-flex min-h-11 items-center font-bold text-jade underline">Preview guide</TrackedLink>
            {payhipUrls.paymentGuide && <ProductActionButton canBuy href={payhipUrls.paymentGuide} isExternal price="$9.99" productId="china-payment-apps-setup-guide" placement={placement} analyticsParams={{itinerary_slug:slug}} eventNames={["payment_apps_guide_buy_clicked","payment_guide_buy_clicked"]} label="Get the $9.99 Kit" className="inline-flex min-h-11 items-center rounded-md bg-ember px-4 py-2 font-bold text-white hover:bg-ember-hover"/>}
          </div>
          {!payhipUrls.paymentGuide && <p className="mt-2 text-xs text-ink/65">Checkout is temporarily unavailable. The preview is still free.</p>}
        </div>
      </div>
    </section>
  );
}
