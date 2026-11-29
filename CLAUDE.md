# NOMAD Kampala website

Premium night club website for NOMAD Kampala (Bunga - Ggaba Road, opposite Shell, Kampala, Uganda).
Goal: look professional and rank for searches like "night club in Kampala" / "night clubs in Uganda".

## Stack
Next.js 14 (App Router, TypeScript), NO database for now: `src/lib/db.ts` serves events, gallery, archive and menu from local data files; orders/reservations are stubs in `src/lib/storage.ts` (API returns 503 until Supabase is connected), plain CSS in `src/app/globals.css`.

## Images (IMPORTANT: where Claude Code finds the pictures)
- Cleaned, web-ready images: `public/images/` (served at `/images/<file>`). Use these only.
- Original Instagram screenshots (with arrows, dots, dates, event text): `originals/`. Do NOT use on the site.
- Logo (white, transparent PNG, extracted from the club's own artwork): `public/images/nomad-logo.png`. Never remove or alter it.
- Cleaning script: `tools/clean.py` (OpenCV). Re-run it if originals change.
- The gallery table is auto-filled from `public/images/NN-*.jpg`, so new numbered jpgs appear in the gallery after the DB row is added (delete `data/nomad.db` to reseed).

## Business facts (from the club's posters; verify with the client)
- Reservations / WhatsApp: +256 751 087 952 (only number; old numbers removed Nov 29)
- Address: Opposite Shell, Bunga - Ggaba Road
- Weekly nights seeded: Tipsy Tuesday, Run The City (Thursday is a guess), Just Between Saturday (2AM Concepts), Sunday School. Edit in `src/lib/db.ts` seed or the `events` table.
- Partner brands seen in photos: Martell, Johnnie Walker, Don Julio.

## SEO already in place
Per-page titles/descriptions/canonicals, Open Graph, `NightClub` JSON-LD in `layout.tsx`, `sitemap.xml`, `robots.txt`, descriptive alt text, keyword-rich headings.

## Design (v2)
Dark luxury theme (black, gold, cream) in `src/app/globals.css`. Home page: split hero with rotating photos and a live "Tonight / Next" badge (computed in Kampala time from the events table), brand marquee, nights grid, experience section, lightbox gallery, FAQ (with FAQPage schema), CTA band. Per-event pages at `/events/[slug]` with recurring `Event` schema. Fixed Call / WhatsApp / Reserve bar on mobile. Reference site studied by screenshot only: mezonoir.co.ug.

## Next steps
1. Set the real domain in `SITE_URL` (see `.env.example`), set `ADMIN_PASSWORD`; admin lives at `/admin` (HTTP Basic auth).
2. Replace seed text with the club's real descriptions, hours, and prices.
3. Add per-event pages and a dated upcoming-events list (use `Event` JSON-LD).
4. Add WhatsApp click-to-chat button and email/WhatsApp notification on new reservations.
5. Off-site SEO (matters most for ranking): Google Business Profile, Google Maps listing, Instagram link-back, listings on Kampala nightlife directories, reviews.
6. Deploy (Vercel will not keep SQLite files; use a VPS/Railway/Fly volume, or swap to Postgres/Supabase).

## Commands
`npm install` · `npm run dev` · `npm run build` · `npm start`


## Update (Nov 2026): 5 nights, Archive, international artists
- Weekly nights: Tue Tipsy Tuesday, Thu Run The City, Fri Swift Fridays (African Simba Events), Sat The After Dark (Just Between Friends), Sun Sunday School.
- Swift Fridays and The After Dark use finished poster banners (`public/images/banners/`, events.banner=1: title is on the artwork, so the card text is hidden).
- Archive: `/archive`, data in `src/lib/archive-data.ts`, posters in `public/images/archive/` (named YYYY-MM-DD-title.jpg; dates kept on posters, only Instagram UI removed). `country` set => shown as "International artist" (Eivin Cena, France; Afrique, Rwanda).
- To add a night: drop the cleaned poster in `public/images/archive/`, add an entry to ARCHIVE, nothing else needed (db.ts reads the file directly).
- Image cleaning scripts: `tools/uiclean.py` (removes Instagram arrows/dots/icons) and `tools/clean3.py` (job list with manual coordinates). Originals in `originals/batch2/`. Paths inside are absolute to the original machine: edit before reuse.

## Update (Nov 21 2026, batch 3)
- Hero is a full-bleed Ken Burns photo slideshow (`HeroSlider.tsx`, slides listed in `src/app/page.tsx`).
- Instagram: SITE.instagram in `src/lib/site.ts` (https://www.instagram.com/nomad_kampala/), linked in header, footer, contact, archive, home band, and JSON-LD sameAs.
- Batch 3 posters cleaned by `tools/clean4.py` (originals in `originals/batch3/`). International: Deobi (Nigeria), DJ Sonia and Chef Amandine (Rwanda), Eivin Cena (France), Afrique (Rwanda).
- VERCEL: the filesystem is read-only except /tmp, so the SQLite DB lives in /tmp there and reservations are NOT persistent. Move reservations to Vercel Postgres / Turso / Supabase before relying on them. The reserve form offers a WhatsApp confirm button as a fallback.

## Update (Nov 21 2026, Menu / Shop)
- `/menu`: Bottle Service, Cocktails & Drinks, Kitchen & Bites with tabs, search, UGX prices. Items live in `src/lib/menu-data.ts` (PRICES ARE ESTIMATES: confirm with NOMAD, no re-seed step; menu ids are list positions, so only append items).
- Cart: `components/CartProvider.tsx` (context, localStorage, drawer, floating bar). Checkout posts to `/api/orders`, which re-prices from the DB (never trusts client totals), saves to `orders`, and for "Table reservation" also inserts a row in `reservations`. WhatsApp link is built client-side with the itemised list.
- Admin (`/admin`) shows reservations and menu orders.
- Spinning bottles: `components/BottleRing.tsx` (pure CSS 3D ring) with transparent cutouts in `public/images/menu/` made by `tools/cutout.py`.

- Vercel: reservations/orders are in /tmp and not persistent. Move to a hosted DB (Supabase, Turso or Vercel Postgres) before relying on them.

## Update (Nov 21 2026, later): no prices, WhatsApp-first
- NO PRICES anywhere on the site. Each menu card has "Ask price" (opens WhatsApp for that item); the cart sends an itemised "please send prices" message.
- ONE WhatsApp number: WA_NUMBER in `src/lib/site.ts` (256751087952). Used by the floating bottom-right button (`WhatsAppFab`), menu, cart, reservation form, contact page, footer and mobile bar. Change it in that one place.
- Bottle ring replaced by a flat scrolling strip (`BottleMarquee.tsx`).

- Bottle strip and menu cards now use the club's ORIGINAL bottle pictures unchanged (`public/images/bottles/`), scrolling flat (`BottleMarquee.tsx`). The old cutout PNGs and `tools/cutout.py` are no longer used.
- Footer: 'Connect' block with green WhatsApp badge (clickable number → wa.me) and gradient Instagram icon (unique gradient id per instance).
- Hero background: 6 stage-light photos (public/images/hero), one at a time, 5.5s crossfade, NO zoom; portrait shots shown whole over blurred copy. 'Tonight' tag removed from event cards.
- Hero uses only full-cover landscape light photos (3). Home gallery = auto-advancing one-photo slider (GallerySlider, arrows/dots, pauses on hover) + 'See full gallery' button to /gallery grid.
- 'The experience' photo is a PicSlider: black-label photo, sparklers, confetti fade one after another.
- Home gallery ('Inside our nights') = endless auto-scrolling strip of rounded photo cards like africansimbaevents.com (GalleryStrip, pauses on hover, click opens lightbox) + 'See full gallery'.
- Sound feature removed entirely (no toggle, no sounds). Hero photos: lasers, beams, projectors, stage (landscape only).
- Menu: added Luc Belaire Luxe, Belaire Rare Rosé (Alcohol-Removed), Belaire Collection (5-bottle photo kept whole), Clase Azul Reposado (gift-box version removed); also in BottleMarquee.
- International artists cards = endless passing marquee (pauses on hover).

## Security hardening (applied)
- Next upgraded to 14.2.35; images.unoptimized (no next/image used); security headers + CSP in next.config.mjs (CSP allows google.com iframe for the contact map).
- /admin: middleware AND the page both call lib/admin-auth.ts (constant-time, no default username, password must be 12+ chars; set ADMIN_USER/ADMIN_PASSWORD in Vercel or admin returns 503).
- API routes use lib/validate.ts: JSON-only, same-origin, 8 KB cap, strict date/phone/slug checks, rate limit (best-effort, in memory), generic errors.
- JSON-LD escaped via toLd(); cart localStorage validated; window.open opener detached; db.ts is "server-only".
- STILL TODO: move the database off /tmp (Supabase/Turso/Vercel Postgres); add Vercel Firewall rate limits; `npm audit` still lists advisories for the whole Next 14 line (a move to a patched newer Next major is the long-term fix).
- CSP: 'unsafe-eval' and no upgrade-insecure-requests ONLY in dev (NODE_ENV!=production); without this, 'next dev' blocked hydration and all JS sliders froze.

- better-sqlite3 removed (Vercel native build). TODO: connect Supabase in src/lib/storage.ts (saveOrder/saveReservation) and db.ts (listOrders/listReservations); gallery photos are listed in src/lib/gallery-files.ts (add new numbered jpgs there).

## Update (Nov 28 2026): Swift Friday photos
- 14 Swift Friday photos (NOMAD + Swift Friday + African Simba logos are baked into the pictures) saved as `public/images/25-...38-*.jpg` (1600px square) and added to `src/lib/gallery-files.ts`.
- Placements are defined in `src/lib/swift-photos.ts` (SWIFT): home 'Swift Friday at NOMAD' mosaic (before the gallery), 3 extra shots in the Experience PicSlider, photo grid on `/events/swift-fridays`, 3-photo rows on `/menu` and `/reserve`. Not used in the hero (square, logos would be cropped).

## Update (Nov 28 2026): Order page, nights showcase, SEO
- `/order` (was `/menu`, which now 308-redirects) = Bottles & Spirits / Cocktails & Drinks / Restaurant & Food tabs, sub-category pills, search, sticky "Your order" panel (desktop), cart drawer + WhatsApp checkout grouped by category. Component: `OrderBrowser.tsx`. `?tab=bottle|drinks|kitchen` preselects a tab. Bottle PNGs are opaque white, so cards show them on a cream "plinth" with `mix-blend-mode: multiply`; the home teaser only uses dark photos.
- When `/api/orders` or `/api/reservations` return 503 (no DB yet), the cart and reserve form fall back to a ready WhatsApp message.
- Home: dark Bottle/Cocktail/Food teaser tiles (`TILES` in `src/app/page.tsx`) link to `/order?tab=...`. Weekly nights = `NightsShowcase.tsx` (tabs, prev/next, swipe, autoplay 7s that pauses on hover/focus/touch). Per-night photos, chips and SEO text live in `src/lib/nights.ts`.
- Mobile: burger + full-screen menu (`MobileMenu.tsx`, rendered in a portal because the header's backdrop-filter breaks `position: fixed`).
- SEO: `src/lib/seo.ts` (`pageMeta`, `siteGraph`, `eventLd`, `menuLd`, `breadcrumbLd`), `sitemap.ts`, `robots.ts`, 1200x630 share images in `public/images/og/`, one h1 per page, `next/image` optimisation on (`Photo.tsx`).
- TODO (client to confirm): fill `OPENING_HOURS` and `GEO` in `src/lib/site.ts`; they are left empty on purpose so no wrong data is published. Optional env: `GOOGLE_SITE_VERIFICATION`.

## Update (Nov 28 2026): NOMAD-only branding
- Only NOMAD branding may show. The 14 Swift Friday photos (`25-…38-*-v2.jpg`) were cropped to the top 87% to remove the baked-in "SWIFT FRIDAY" mark and African Simba Events logo (1600x1392 now). Originals without those marks are not in the repo; backups of the uncropped files are outside it.
- African Simba logo/text and the organiser phone/website were inpainted out of `banners/swift-fridays-v2.jpg` and the archive posters `2026-10-16…`, `2026-10-30…`, `2026-11-06…` (all `-v2`). The `-v2` suffix busts the 30-day image cache; use a new suffix whenever an image is replaced in place.
- No site text mentions African Simba Events any more (night chips, taglines, FAQ, archive details). The night's own name "Swift Fridays" is kept as the title. `og-swift-fridays-v2.jpg` was regenerated without the "hosted by" line.

## Update (Nov 28 2026): speed + nav order
- Nav order: Events, Gallery, Bottles & Food, Archive, Contact (`NAV` in `src/lib/site.ts`).
- Showcase photos load eagerly (hidden slides never triggered lazy-loading). `sharp` is now a dependency: without it `next dev` optimises images with a very slow WASM encoder. For real speed checks use `npm run build && npm start`.

## Update (Nov 29 2026): Park & Chill photos
- 19 photos saved as `public/images/39-…57-park-and-chill-*.jpg` and appended to `src/lib/gallery-files.ts`.
- The baked-in "PARK & CHILL" and "URBAN EMPIRE" strip was cropped off (top 1.5%, bottom 11.5% on the 12 branded shots) and the real `nomad-logo.png` was stamped bottom-left (12% width) on all 19, so only NOMAD branding shows. Originals without the strip are not in the repo.
- Nov 29 (later): 4 more photos: `58-…minister-of-enjoyment…`, `59-…hennessy-martell-table`, `60-…green-lights-venue` (Park & Chill, strip cropped + NOMAD logo stamped), `61-swift-friday-…-v3` (marks cropped, its own NOMAD logo kept). Home: `hero/park-and-chill-green-venue.jpg` (logo-free) is the first hero slide; 58 and 60 added to the Experience PicSlider.

## Update (Nov 29 2026): polish without external setup
- Favicon/app icons (`src/app/icon.png`, `apple-icon.png`, `public/icon-192/512.png`, black bg + NOMAD logo), `manifest.ts`, theme colour viewport.
- Branded `not-found.tsx` and `error.tsx`; skip-to-content link; gold focus rings.
- `/events`: "This week at NOMAD" = next 7 days with real dates (Kampala time), matched to weekly nights, Reserve button preselects the night. Days with no night say "No public night" (no invented facts).
- Reserve form: date picker cannot select past dates (Kampala time).
- Order page mobile fix: the page was ~753px wide on a 390px phone (the swipeable tabs forced the grid wider, so the page scrolled sideways like "two screens"). Fixed with `minmax(0,1fr)` + `min-width:0` on `.order-layout`/`.order-main`/`.mgrid` at the end of globals.css. Checked 360/390/430px: no horizontal overflow on /order (all tabs) and /.
- Nov 29: contact number changed to ONE number, +256751087952 (SITE.phones, phoneLabels, WA_NUMBER, WA_DISPLAY in src/lib/site.ts). Old numbers removed everywhere in code.

## Update (Nov 29 2026): photo speed + gallery shapes
- Problems found: gallery strip forced every photo into a 300x420 portrait card (36 of 61 photos are landscape, so they were cut badly); `/gallery` used fixed 4:5 boxes (same crop issue); lightboxes, the international-artists marquee, event page photo and cart thumbnails loaded full-size originals; the logo was 122 KB and the favicon 100 KB.
- Fixes: `src/lib/gallery-dims.ts` (width/height per photo; REGENERATE when adding numbered photos, falls back to 4:5) feeds `listGallery()`. Strip cards keep each photo's real shape (fixed height, width from ratio, clamped). `/gallery` is a masonry (CSS columns, natural aspect). `src/lib/img.ts` `opt()` serves resized photos for plain `<img>` (lightboxes etc.). `public/images/nomad-logo-sm.png` (240px copy, 35 KB) is used in header/footer/mobile menu; the original `nomad-logo.png` is untouched. Favicon `src/app/icon.png` is 192px (24 KB).
- Measured (localhost, production build): home on a 390px phone about 0.8 MB of images (was 1.1 MB), desktop home 1.1 MB (was 2.1 MB).

## Update (Nov 29 2026, later): static gallery files + Home in nav
- Live site showed broken gallery photos (alt text only). Cause not confirmed (live site not reachable from the workspace); most likely the Vercel image optimizer failing (quota or error) because gallery photos went through `/_next/image`. The gallery no longer uses the optimizer: every numbered photo has static WebP copies `public/images/gallery/<name>-s.webp` (900px, strip/grid) and `-l.webp` (1600px, lightbox), referenced as `thumb`/`large` by `listGallery()`. NEW GALLERY PHOTOS NEED: the jpg, an entry in `gallery-files.ts`, `gallery-dims.ts`, and the two webp copies (see the Python snippet idea: thumbnail to 900 and 1600, quality 72/78).
- Other pages (hero, nights showcase, archive, order) still use `next/image`; if the optimizer is the real cause on Vercel they would break too, so check them on the live site.
- Desktop nav now has Home first (mobile menu already had it).

## Update (Nov 29 2026, night): site address
- The client shares the site as https://www.nomadkampala.com, so the default `SITE.url` stays `https://www.nomadkampala.com` (an apex default was tried and reverted at the client's request). `SITE_URL` in Vercel must match the address people use. WhatsApp showed no link preview for the www link; if it persists, check in Vercel that www is a connected domain, redeploy, and re-share with `?v=2` (WhatsApp caches failed previews).

## Update (Nov 29 2026, late): NO Vercel image optimizer
- Live site: photos served through `/_next/image` (archive/artist cards, hero, nights, order) showed as missing alt text on Vercel, most on phones. All site photos now come from static files: `tools/make-variants.mjs` (sharp) builds `public/images/w/<384|640|1080|1920>/<path>.webp` automatically before `npm run dev` / `npm run build` (`predev`/`prebuild`; the folder is git-ignored and generated on Vercel at build time, ~15 s locally). `next.config.mjs` uses `images.loader: "custom"` with `src/lib/image-loader.ts`, so `next/image` (Photo.tsx) and `opt()` in `src/lib/img.ts` both point at those static files. Gallery photos keep their committed `public/images/gallery/*-s|-l.webp`. `/images/*` is cached 30 days, so a replaced image needs a NEW file name.
- Checked 11 pages on 390px and 1440px: no failed or broken images, no sideways overflow.
- Known: some archive posters have the OLD phone numbers baked into the picture (e.g. 2026-09-19 DJ Sonia poster). They are not in code; they need to be painted out of the images.
