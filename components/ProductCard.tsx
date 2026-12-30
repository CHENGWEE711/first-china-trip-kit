import { KitCard } from "@/components/TravelKit";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { ProductActionButton } from "@/components/ProductActionButton";
import type { Product } from "@/data/products";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  if (product.cover) return <KitCard product={product} />;
  const purchaseUrl =
    product.externalPurchaseUrl ||
    product.checkoutUrl ||
    product.gumroadUrl ||
    product.payhipUrl;
  const isChecklist = product.id === "china-first-trip-checklist";
  const isPaymentAppsGuide = product.id === "china-payment-apps-setup-guide";
  const isArrivalBundle = product.id === "china-arrival-setup-bundle";
  const localDownloadUrl = isChecklist ? product.localDownloadUrl : undefined;
  const hasExternalPurchaseUrl = Boolean(purchaseUrl);
  const canBuy = isChecklist
    ? Boolean(purchaseUrl || localDownloadUrl)
    : product.status === "available" && hasExternalPurchaseUrl;
  const checkoutUnavailable =
    (isPaymentAppsGuide || isArrivalBundle) && product.status === "available" && !hasExternalPurchaseUrl;

  const hasProductPage = isArrivalBundle;
  if (!canBuy && !checkoutUnavailable && !hasProductPage) {
    return null;
  }
  const useLocalChecklist = isChecklist && Boolean(localDownloadUrl);
  const purchaseIsExternal = !useLocalChecklist && Boolean(purchaseUrl && /^https?:\/\//.test(purchaseUrl));
  const statusLabel = isChecklist
    ? "Free / Pay what you want"
    : checkoutUnavailable
      ? "Checkout temporarily unavailable"
      : "Available now";
  const statusClass = isChecklist
    ? "bg-ember text-white"
    : checkoutUnavailable
      ? "bg-sand text-ink"
    : product.status === "available"
      ? "bg-jade text-white"
      : "bg-mist text-ink/58";
  const actionHref = (useLocalChecklist ? localDownloadUrl : purchaseUrl) || localDownloadUrl || "/store";
  const actionLabel = isChecklist
    ? useLocalChecklist
      ? "Download Free Checklist"
      : "Download / Support on Payhip"
    : isArrivalBundle
      ? "View Bundle details"
    : isPaymentAppsGuide && purchaseUrl
      ? "Buy on Payhip — $9.99"
      : `Buy now — ${product.price}`;
  const actionEventNames = isChecklist
    ? useLocalChecklist
      ? ["checklist_download_clicked"]
      : ["checklist_download_clicked", "payhip_checklist_clicked"]
    : isPaymentAppsGuide
      ? ["payment_apps_guide_buy_clicked", "payment_guide_buy_clicked"]
      : undefined;

  return (
    <article className="flex h-full min-w-0 flex-col rounded-lg border border-ink/10 bg-paper p-5 shadow-soft">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <ShoppingBag aria-hidden="true" className="mt-1 text-ember" size={24} />
        <div className="flex flex-wrap justify-end gap-2 text-right">
          <span className={`rounded-md px-3 py-1 text-xs font-bold uppercase ${statusClass}`}>
            {statusLabel}
          </span>
          <span className="rounded-md bg-sand px-3 py-1 text-sm font-bold text-ember">
            {product.price}
          </span>
        </div>
      </div>
      <h3 className="mt-4 text-2xl font-bold leading-tight text-ink">{product.title}</h3>
      <p className="mt-3 text-base text-ink/68">{product.summary}</p>
      {isChecklist ? (
        <a href={localDownloadUrl} className="mt-4 overflow-hidden rounded-md border border-ink/10 bg-sand shadow-soft transition hover:border-ember/35" aria-label="Open the 2027 China Travel Checklist PDF">
          <Image
            src="/products/previews/china-travel-checklist-2027-cover.png"
            alt="2027 China Travel Checklist cover with Shanghai skyline at night"
            width={715}
            height={1011}
            sizes="(min-width: 1024px) 30vw, 100vw"
            className="mx-auto h-auto max-h-[420px] w-auto max-w-full object-contain"
          />
        </a>
      ) : null}
      {isPaymentAppsGuide ? (
        <a
          href="/store#preview-pages"
          className="mt-4 overflow-hidden rounded-md border border-ink/10 bg-sand shadow-soft transition hover:border-ember/35"
        >
          <Image
            src="/products/previews/payment-apps-guide-store-cover.png"
            alt="Product cover for the China Payment & Apps Kit"
            width={1200}
            height={800}
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="h-auto w-full"
          />
          <span className="block border-t border-ink/10 p-4">
            <span className="block text-sm font-bold uppercase text-ember">
              Preview pages available
            </span>
            <span className="mt-1 block text-sm leading-relaxed text-ink/62">
              See the cover, decision tree, app stack, phrase cards, and hotel card before purchase.
            </span>
          </span>
        </a>
      ) : null}
      {isArrivalBundle ? (
        <Link
          href="/products/china-arrival-setup-bundle#bundle-preview"
          className="mt-4 overflow-hidden rounded-md border border-ink/10 bg-sand shadow-soft transition hover:border-ember/35"
        >
          <Image
            src="/products/previews/arrival-bundle-v2-setup-routes.png"
            alt="15, 30 and 60 minute setup route preview for the China Arrival Setup Bundle"
            width={900}
            height={1164}
            loading="eager"
            sizes="(min-width: 1024px) 30vw, 100vw"
            className="h-auto w-full"
          />
          <span className="block border-t border-ink/10 p-4">
            <span className="block text-sm font-bold uppercase text-ember">7 focused files included</span>
            <span className="mt-1 block text-sm leading-relaxed text-ink/62">See genuine setup routes, offline cards, flowcharts and the fillable Arrival Sheet.</span>
          </span>
        </Link>
      ) : null}
      <p className="mt-4 text-sm font-bold uppercase text-ink/48">Best for</p>
      <p className="mt-1 text-base text-ink/68">{product.bestFor}</p>
      {isPaymentAppsGuide ? (
        <div className="mt-4 rounded-md bg-mist p-4">
          <p className="text-sm font-bold uppercase text-jade">
            What makes this different from the free checklist?
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink/66">
            The free checklist tells you what to prepare. This guide gives you
            printable setup checklists, decision trees, phrase cards, an app stack,
            and a first-day troubleshooting table for payment and transport friction.
          </p>
        </div>
      ) : null}
      <p className="mt-4 text-sm font-bold uppercase text-ink/48">Includes</p>
      <ul className="mt-2 grid gap-2 text-base text-ink/68">
        {product.includes.map((item) => (
          <li key={item} className="border-l-2 border-ember/35 pl-3">
            {item}
          </li>
        ))}
      </ul>
      {product.previewPdfUrl && !isPaymentAppsGuide ? (
        <a
          href={product.previewPdfUrl}
          className="mt-4 text-sm font-semibold text-ember hover:text-ember-hover"
        >
          Preview sample PDF
        </a>
      ) : null}
      <p className="mt-4 text-sm text-ink/58">{product.refundNote}</p>
      <div className="mt-auto pt-1">
        {hasProductPage ? (
          <Link href="/products/china-arrival-setup-bundle" className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-md bg-ember px-5 py-3 text-center text-[15px] font-semibold text-white shadow-soft transition hover:bg-ember-hover sm:w-fit">
            {actionLabel}
          </Link>
        ) : canBuy ? (
          <ProductActionButton
            href={actionHref}
            className="mt-5"
            download={useLocalChecklist}
            eventNames={actionEventNames}
            isExternal={purchaseIsExternal}
            canBuy
            label={actionLabel}
            placement="store_product_card"
            productId={product.id}
            price={product.price.replace("$", "")}
          />
        ) : (
          <div className="mt-5 rounded-md border border-ember/25 bg-sand p-4" role="status">
            <p className="font-bold text-ink">Secure checkout is temporarily unavailable.</p>
            <p className="mt-2 text-sm leading-relaxed text-ink/68">
              You can review every preview page now. Please contact us if you want
              to be notified when the Payhip checkout link is restored.
            </p>
            <a
              href="/contact"
              className="mt-3 inline-flex min-h-11 items-center font-semibold text-ember hover:text-ember-hover"
            >
              Contact support
            </a>
          </div>
        )}
        {isChecklist && product.mobileDownloadUrl ? (
          <ProductActionButton canBuy download href={product.mobileDownloadUrl} label="Download Free Mobile Cards" productId={product.id} placement="store_product_card_mobile" eventNames={["checklist_download_clicked"]} analyticsParams={{ format: "mobile_cards" }} className="mt-3 border border-ink/12 !bg-paper !text-ink hover:!bg-mist" />
        ) : null}
        {useLocalChecklist && purchaseUrl ? (
          <ProductActionButton canBuy isExternal href={purchaseUrl} label="Optional support on Payhip" productId={product.id} placement="store_product_card_support" eventNames={["payhip_checklist_clicked"]} className="mt-3 !min-h-0 !w-auto !bg-transparent !p-0 !text-ink/68 !shadow-none underline underline-offset-4 hover:!bg-transparent hover:!text-ember" />
        ) : null}
      </div>
    </article>
  );
}
