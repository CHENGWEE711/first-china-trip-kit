import Link from "next/link";

const rows = [
  ["Format", "Checklist", "3 PDFs · 54 pages", "1 PDF · 81 pages"],
  ["Payment and apps", "Preparation reminders", "41-page guide", "41-page guide in Part II"],
  ["Offline tools", "Packing list", "Mobile cards and fillable templates", "Arrival worksheets and phrase cards"],
  ["Airport transfers", "Preparation reminders", "Ride-hailing basics", "Seven city guides"],
  ["First day", "Checklist", "First payment and app setup", "Airport, hotel and first 24 hours"],
] as const;

type ProductLadderComparisonProps = {
  id?: string;
  title?: string;
};

export function ProductLadderComparison({
  id,
  title = "Choose the setup help that matches your trip",
}: ProductLadderComparisonProps) {
  return (
    <section id={id} className="bg-mist px-4 py-12">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-bold uppercase tracking-wide text-ember">Compare before you buy</p>
        <h2 className="mt-2 max-w-3xl text-3xl font-bold leading-tight text-ink">{title}</h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink/68">
          The Bundle includes the payment guide. Choose the Kit for separate mobile cards and templates, or the Bundle for an arrival plan in one PDF.
        </p>

        <div className="mt-6 grid gap-3 md:hidden">
          {rows.map(([feature, free, guide, bundle]) => (
            <article key={feature} className="rounded-lg border border-ink/10 bg-paper p-4 shadow-soft">
              <h3 className="text-base font-bold leading-tight text-ink">{feature}</h3>
              <dl className="mt-3 grid grid-cols-3 gap-2 text-xs leading-relaxed text-ink/70">
                <div><dt className="font-bold uppercase text-ink/48">Free</dt><dd className="mt-1">{free}</dd></div>
                <div><dt className="font-bold uppercase text-ink/48">$9.99 Kit</dt><dd className="mt-1">{guide}</dd></div>
                <div><dt className="font-bold uppercase text-ember">$24.99 Bundle</dt><dd className="mt-1 font-semibold text-ink">{bundle}</dd></div>
              </dl>
            </article>
          ))}
        </div>

        <div className="mt-6 hidden overflow-hidden rounded-lg border border-ink/10 bg-paper shadow-soft md:block">
          <table className="w-full text-left text-sm">
            <thead className="bg-ink text-white">
              <tr>
                <th scope="col" className="px-4 py-3 font-bold">Feature</th>
                <th scope="col" className="px-4 py-3 font-bold">Free Checklist</th>
                <th scope="col" className="px-4 py-3 font-bold">$9.99 Kit</th>
                <th scope="col" className="px-4 py-3 font-bold">$24.99 Bundle</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {rows.map(([feature, free, guide, bundle]) => (
                <tr key={feature} className="even:bg-sand/50">
                  <th scope="row" className="px-4 py-3 font-semibold text-ink">{feature}</th>
                  <td className="px-4 py-3 text-ink/70">{free}</td>
                  <td className="px-4 py-3 text-ink/70">{guide}</td>
                  <td className="px-4 py-3 font-semibold text-ink">{bundle}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-ink/58">Already own the $9.99 Kit? <Link href="/contact" className="font-semibold text-jade underline">Contact us</Link> before purchasing the Bundle. We can help you compare the contents.</p>
      </div>
    </section>
  );
}
