import { MailCheck } from "lucide-react";
import { NewsletterForm } from "@/components/NewsletterForm";
import { ProductActionButton } from "@/components/ProductActionButton";
import { Section } from "@/components/Section";

export function NewsletterSignup() {
  return (
    <Section id="newsletter" variant="dark" spacing="compact">
      <div className="grid gap-8 md:grid-cols-[1.05fr_0.95fr] md:items-center">
        <div>
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-mist">
            <MailCheck aria-hidden="true" size={16} />
            Newsletter
          </p>
          <h2 className="max-w-xl text-3xl leading-tight md:text-4xl">
            Get the Free China First Trip Checklist
          </h2>
          <p className="mt-3 max-w-2xl text-base text-white/72">
            A practical pre-trip checklist for visa, payment, apps, internet,
            transport, and packing. Sign up for occasional trip-planning updates, or download the PDF without email.
          </p>
          <ProductActionButton canBuy download href="/china-first-time-visitor-checklist.pdf" productId="china-first-trip-checklist" placement="newsletter_direct_download" eventNames={["checklist_download_clicked"]} label="Download without email" className="mt-4 !bg-paper !text-ink hover:!bg-mist" />
        </div>
        <NewsletterForm source="newsletter-section" />
      </div>
    </Section>
  );
}
