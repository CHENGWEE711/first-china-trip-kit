# V4 Phase 5 — discoverability, videos, conversion and release QA

## Editorial video link review (2026-12-29)
All entries point to original platform URLs, never copied video/audio. Metrics below are rounded individual-video like counts visible in indexed public Douyin result snippets, not live counters, thumbnail licenses, follower counts or total creator likes. Indexes were crawled approximately 2–3 months before review. Live playback and current metrics remain unconfirmed. These are editorial selections, not ranked claims. TikTok video paths were blocked by the public search index; no TikTok URLs or metrics were invented. Use original direct video URLs only, require verified source evidence, and set likes/views to null if not observable.

| City | Original link | Indexed likes | Published |
| --- | --- | ---: | --- |
| Shanghai | https://www.douyin.com/video/7392926125413895465 | ~76000 | 2024-07-18 |
| Beijing | https://www.douyin.com/video/7561741759332535606 | ~28000 | 2025-10-16 |
| Xi'an | https://www.douyin.com/video/7256610768295152952 | ~321000 | 2023-07-17 |
| Chengdu | https://www.douyin.com/video/7384039112925302070 | ~112000 | 2024-06-24 |
| Hangzhou | https://www.douyin.com/video/7510183048403537191 | ~15000 | 2025-05-30 |
| Suzhou | https://www.douyin.com/video/7224803334736104707 | ~55000 | 2023-04-22 |
| Guangzhou | https://www.douyin.com/video/7472735953501605171 | ~61000 | 2025-02-18 |
| Shenzhen | https://www.douyin.com/video/7392907086276971811 | ~118000 | 2024-07-18 |

Review monthly: open original page in an authorized browser; record creator, date, topic, observable per-video metrics and observation date. Remove deleted, private, misleading or outdated clips; keep no inaccessible destinations represented as verified. Do not use account totals as video likes. Use permissioned API only if authorized; no scraping bypass. Link-only, no embeds or copied thumbnails.

## Measurement and conversion
Default GA4 enhanced measurement handles page views; manual page-view component is opt-in via NEXT_PUBLIC_GA_MANUAL_PAGEVIEWS=true only after turning off GA4 browser-history page-view measurement. This avoids the prior default manual + enhanced history duplication. See https://developers.google.com/analytics/devguides/collection/ga4/views. No GA4 Admin configuration was changed. Confirm enhanced measurement and the history option are enabled in default mode; validate path and count in DebugView before launch. Preview analytics remain disabled unless explicitly configured for debug.

Use event-scoped dimensions (only if useful): source_page, placement, city_slug, video_platform, itinerary_slug, budget_band, interest, product_id, partner_name and existing UTM dimensions. All custom events now receive safe source page and bounded campaign identifiers. Latest explicit valid UTM attribution in session storage is retained across internal navigation; private-mode storage denial should not block newsletter or clicks. Do not put email, phone, booking references or personal data into campaign IDs. GA4 Enhanced Measurement can collect page URLs, so use GA4 data-redaction settings as appropriate. No actual advertising or marketing post was published.

- Acquisition: page_view by session source/medium; Search Console impressions and clicks by canonical page. Track source-specific UTM URLs on social bios/posts, not on internal navigation.
- City interest: city_video_filter_changed, city_video_clicked, city_route_finder_clicked, city_duration_planner_clicked.
- Planning: itinerary_match_submitted → itinerary_match_route_clicked → itinerary_budget_estimated.
- Lead intent: checklist_download_clicked is the local PDF link click, not confirmed file delivery; newsletter_subscribed is the existing successful form-response event. Never count a link click as a purchase.
- Paid intent: guide_paid_cta_clicked / itinerary_paid_guide_preview_clicked → payment_apps_guide_buy_clicked. Actual purchase and revenue require verified Payhip/GA4 purchase data. Affiliate link clicks are ordinary click events, not commission.
- First target: 100–300 relevant visitors; report distinct users, route matcher engagement, checklist clicks, successful signups, outbound guide clicks and verified sales/commission. Unknown values remain unknown.

## Release checklist
- Public canonical URLs, actual page-level titles, descriptions, breadcrumbs, clean sitemap. Lastmod only on known edit dates or existing dated guide content. Verify production sitemap in Search Console after release; keep all previews noindex.
- On staging, free PDF directly downloadable without email, paid preview works, checkout only shows if valid Payhip product URL configured. Public PDF aliases inspected: payment guide is 3-page preview, bundle is 2-page read-me preview; the paid files must be delivered separately through Payhip. The identical hashes are not evidence of full guide exposure. Never deploy actual full paid PDFs under public/. Do not remove existing aliases until product delivery and references are checked.
- Validate Payhip store listing/product identity, exact price, sample and purchase delivery in production. No payment attempts during this phase. Add real product URLs to correct Vercel environment; never invent links or change payout/account details. City-level Klook variables for all eight cities documented in .env.example.
- Run npm test, npm run typecheck, npm run build; run targeted responsive test on 320px and iPhone viewport, e.g. PLAYWRIGHT_BASE_URL=<preview> npx playwright test tests/responsive/v4-phase5-growth.spec.ts --project=chromium-mobile --project=chromium-mobile-320. Existing preview privacy/noindex checks must remain.
- Check public internal links and external destination identity; link-only playback, external prices and checkout completion require human/authorized verification. No full production merge in this phase.
