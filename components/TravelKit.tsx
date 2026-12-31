import Image from "next/image";
import Link from "next/link";
import { paymentKit, arrivalBundle, type Product } from "@/data/products";
import { breadcrumbJsonLd, buildMetadata, productJsonLd } from "@/lib/seo";
import { ProductLadderComparison } from "./ProductLadderComparison";
import { ProductPageView } from "./ProductPageView";
import { SEOJsonLd } from "./SEOJsonLd";
import { GuidePreview } from "./PaymentHubInteractive";
import { ProductActionButton } from "./ProductActionButton";

const pathFor = (kit: Product) => `/products/${kit.slug}`;
const button = "inline-flex min-h-11 items-center rounded-md bg-ember px-5 py-3 text-sm font-bold text-white hover:bg-ember-hover";

export function kitMetadata(kit: Product) {
  return buildMetadata({
    title: `${kit.title} · ${kit.price} | China Trip Kit`,
    description: kit.summary,
    path: pathFor(kit),
    image: kit.cover,
    imageAlt: kit.title + " 2027 cover",
    imageWidth: 764,
    imageHeight: 1080,
  });
}

export function KitCard({product}: {product: Product}) {
  return (
    <article className="flex flex-col items-start gap-6 rounded-lg border border-ink/10 bg-paper p-6 shadow-soft sm:flex-row sm:items-center lg:flex-col lg:items-start xl:flex-row xl:items-center">
      <Link href={pathFor(product)} className="mx-auto w-40 shrink-0 transition hover:-translate-y-1">
        <Image src={product.cover!} width={764} height={1080} alt={product.title + " 2027 cover"} className="h-auto rounded shadow-md" />
      </Link>
      <div>
        <p className="text-sm font-bold uppercase tracking-wide text-ember">2027 edition · {product.price}</p>
        <h3 className="mt-3 text-3xl leading-tight text-ink">{product.title}</h3>
        <p className="my-5 leading-relaxed text-ink/75">{product.summary}</p>
        <Link href={pathFor(product)} className={button}>Explore the {product.id === paymentKit.id ? "Kit" : "Bundle"} →</Link>
      </div>
    </article>
  );
}

export function KitPair() {
  return <div data-testid="product-preview" className="grid gap-6 lg:grid-cols-2">
    <KitCard product={paymentKit} />
    <KitCard product={arrivalBundle} />
  </div>;
}

export function KitDetail({kit}: {kit: Product}) {
  const bundle = kit.id === arrivalBundle.id;
  const other = bundle ? paymentKit : arrivalBundle;
  const path = pathFor(kit);
  return <>
    <SEOJsonLd data={[productJsonLd(kit, path), breadcrumbJsonLd([
      {name:"Home", path:"/"}, {name:"Store", path:"/store"}, {name:kit.title, path},
    ])]} />
    <ProductPageView productId={kit.id} eventName={bundle ? "arrival_bundle_viewed" : "payment_guide_viewed"} placement="product_detail" />
    <section className="bg-sand px-5 py-12">
      <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[1fr_34%]">
        <div>
          <Link href="/store" className="font-semibold text-ember underline">← All travel kits</Link>
          <p className="mt-8 text-sm font-bold uppercase tracking-widest text-jade">2027 edition · English + 中文</p>
          <h1 className="mt-3 text-4xl leading-tight text-ink md:text-5xl">{kit.title}</h1>
          <p className="my-4 text-3xl font-bold text-ember">{kit.price} <span className="text-sm">USD</span></p>
          <p className="text-lg leading-relaxed text-ink/75">{kit.summary}</p>
          <p className="mt-3 text-sm leading-relaxed text-ink/75"><strong>Best for:</strong> {kit.bestFor}</p>
          <ul className="my-6 grid gap-3">{kit.includes.map(item => <li className="border-l-2 border-jade/50 pl-3" key={item}>{item}</li>)}</ul>
          <div className="flex flex-wrap items-center gap-3">
          {kit.status === "available" && kit.externalPurchaseUrl ?
            <ProductActionButton canBuy isExternal productId={kit.id} price={kit.price.slice(1)} href={kit.externalPurchaseUrl} label={`Buy on Payhip · ${kit.price}`} eventName={bundle ? "arrival_bundle_buy_clicked" : "payment_guide_buy_clicked"} />
            : <p className="font-semibold text-ink/70">Checkout for the 2027 edition is not open yet.</p>}
          <a className="inline-flex min-h-11 w-full items-center justify-center rounded-md border border-jade/60 px-5 py-3 text-sm font-bold text-jade hover:bg-mist sm:w-fit" href={bundle ? "#bundle-preview" : "#preview-pages"}>See sample pages ↓</a>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-ink/70">One-time purchase · Downloadable PDF{bundle ? "" : "s"} via Payhip · Save before your flight for offline use. Official links require internet access. <Link href="/refund-policy" className="font-semibold text-jade underline">Delivery &amp; refund policy</Link>.</p>
          <p className="mt-2 text-sm text-ink/70">Questions before buying? <Link href="/contact" className="font-semibold text-jade underline">Contact us</Link>.</p>
        </div>
        <Image src={kit.cover!} priority width={764} height={1080} alt={kit.title+" 2027 cover"} className="mx-auto h-auto w-full max-w-xs rounded-md shadow-xl" />
      </div>
    </section>
    <section id={bundle ? "bundle-preview" : "preview-pages"} className="mx-auto max-w-5xl scroll-mt-24 px-5 py-14">
      <h2 className="text-3xl text-ink">Inside the {bundle ? "Bundle" : "Kit"}</h2>
      <p className="mb-8 mt-3 text-ink/70">{bundle ? "Start with your arrival plan. Part II begins on page 40, followed by the full payment guide on pages 41–81." : "Save all three files before you fly. The illustrated steps work offline. QR links to official resources need internet access."}</p>
      {bundle ? <div className="grid gap-6 sm:grid-cols-3">
        {[[3,"Contents"],[12,"Airport transfers"],[22,"Your first 24 hours"],[26,"Payment and internet troubleshooting"],[30,"Offline phrase cards"],[32,"Fillable arrival worksheet"]].map(([page,label]) =>
          <figure key={page}><a href={`/products/2027/arrival-${page}-final.jpg`} target="_blank" rel="noopener noreferrer" aria-label={`Enlarge sample page ${page}: ${label}`} className="block rounded-sm focus-visible:ring-2 focus-visible:ring-jade"><Image src={`/products/2027/arrival-${page}-final.jpg`} width={600} height={849} alt={String(label)} className="h-auto w-full border border-ink/10 shadow-md transition hover:shadow-lg" /></a>
            <figcaption className="mt-3 text-sm font-semibold text-ink/75">Page {page} · {label} <span className="block text-xs font-normal text-jade">Select to enlarge ↗</span></figcaption></figure>)}
      </div> : <GuidePreview />}
      <Link className="mt-10 inline-block font-semibold text-ember underline" href={pathFor(other)}>Compare with {other.title} · {other.price}</Link>
    </section>
    <ProductLadderComparison />
  </>;
}
