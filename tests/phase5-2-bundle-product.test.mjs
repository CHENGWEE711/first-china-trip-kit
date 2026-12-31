import assert from "node:assert/strict";
import { access, readFile, stat } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const bundleFiles = [
  "00_READ_ME_FIRST.pdf",
  "01_CHINA_ARRIVAL_SETUP_GUIDE.pdf",
  "02_PAYMENT_AND_APPS_SETUP_GUIDE.pdf",
  "03_MOBILE_QUICK_CARDS.pdf",
  "04_MY_CHINA_ARRIVAL_SHEET.pdf",
  "05_TROUBLESHOOTING_DECISION_TREES.pdf",
  "06_OFFLINE_CHECKLIST_AND_SOURCES.pdf",
];

test("2027 editions distinguish the three-file Kit from the single PDF Bundle", async () => {
  const [products, landing, comparison, readiness] = await Promise.all([
    readFile(new URL("data/products.ts", root), "utf8"),
    readFile(new URL("components/TravelKit.tsx", root), "utf8"),
    readFile(new URL("components/ProductLadderComparison.tsx", root), "utf8"),
    readFile(new URL("components/ArrivalReadinessChecker.tsx", root), "utf8"),
  ]);

  assert.match(products, /China Payment & Apps Kit",\s*price: "\$9\.99"/);
  assert.match(products, /China Arrival Setup Bundle",\s*price: "\$24\.99"/);
  assert.match(products, /81-page bilingual PDF/);
  assert.match(landing, /pages 41–81/);
  assert.match(comparison, /3 PDFs · 54 pages/);
  assert.match(comparison, /1 PDF · 81 pages/);
  for (const name of ["payment-2027", "payment-4", "payment-22", "payment-29", "payment-37", "arrival-3", "arrival-12", "arrival-22"]) {
    assert.ok((await stat(new URL(`public/products/2027/${name}.png`, root))).size > 1000);
  }
  assert.match(products, /arrival-airport-2027\.jpg/);
  for (const name of ["arrival-airport-2027", "arrival-3-final", "arrival-12-final", "arrival-22-final", "arrival-26-final", "arrival-30-final", "arrival-32-final"]) {
    assert.ok((await stat(new URL(`public/products/2027/${name}.jpg`, root))).size > 1000);
  }
  assert.match(readiness, /Targeted Bundle modules/);
  assert.match(readiness, /china-first-time-visitor-checklist\.pdf/);
  assert.doesNotMatch(readiness, /products\/china-arrival-setup-bundle\.pdf/);
});

test("Phase 5.2 delivery manifest and its public previews have the expected stable files", async () => {
  const generator = await readFile(new URL("scripts/generate-arrival-setup-bundle-package.py", root), "utf8");
  for (const filename of bundleFiles) {
    assert.match(generator, new RegExp(filename.replace(/[.]/g, "\\.")), `${filename} should be part of the delivery manifest`);
  }
  assert.match(generator, /OUT = Path\("product-assets\/china-arrival-setup-bundle"\)/);
  assert.match(generator, /def ensure_payment_guide\(\)/);
  for (const filename of [
    "arrival-bundle-v2-setup-routes.png",
    "arrival-bundle-v2-payment-tree.png",
    "arrival-bundle-v2-address-card.png",
    "arrival-bundle-v2-first-24-hours.png",
    "arrival-bundle-v2-arrival-sheet.png",
  ]) {
    const file = new URL(`public/products/previews/${filename}`, root);
    await access(file);
    assert.ok((await stat(file)).size > 1000, `${filename} should be a real preview image`);
  }
});

test("Archived Phase 5.2 generator validates privacy, links, form fields and the $7 sync rule", async () => {
  const source = await readFile(new URL("scripts/generate-arrival-setup-bundle-package.py", root), "utf8");
  assert.match(source, /PRODUCT_VERSION = "2\.0"/);
  assert.match(source, /get_fields\(\)/);
  assert.match(source, /traveler_name/);
  assert.match(source, /destination\.read_bytes\(\) != PAYMENT_GUIDE\.read_bytes\(\)/);
  assert.match(source, /Blank page found/);
  assert.match(source, /get_uri_links/);
  assert.match(source, /Mobile Quick Cards/);
});
