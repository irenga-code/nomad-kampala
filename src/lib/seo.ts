// Shared SEO helpers: page metadata, JSON-LD builders and date helpers. Server-side only.
import type { Metadata } from "next";
import { CONTENT_UPDATED, GEO, OPENING_HOURS, SITE } from "./site";
import { NIGHT_EXTRA } from "./nights";
import type { MenuItem, NightEvent } from "./db";

export const abs = (path: string) => (/^https?:/.test(path) ? path : `${SITE.url}${path === "/" ? "" : path}`);
export const lastModified = () => new Date(`${CONTENT_UPDATED}T00:00:00+03:00`);

export const OG = {
  home: { src: "/images/og/og-home.jpg", alt: "NOMAD Kampala night club on Bunga – Ggaba Road: live artists, DJs and VIP bottle service" },
  events: { src: "/images/og/og-events.jpg", alt: "Weekly nights at NOMAD Kampala: Tipsy Tuesday, Run The City, Swift Friday, The After Dark and Sunday School" },
  order: { src: "/images/og/og-order.jpg", alt: "Bottle service and restaurant food to order from NOMAD Kampala" },
  gallery: { src: "/images/og/og-gallery.jpg", alt: "Photos from nights at NOMAD Kampala night club" },
  archive: { src: "/images/og/og-archive.jpg", alt: "Past nights and international artists at NOMAD Kampala" },
  contact: { src: "/images/og/og-contact.jpg", alt: "NOMAD Kampala night club, opposite Shell on Bunga – Ggaba Road, Kampala" },
  reserve: { src: "/images/og/og-reserve.jpg", alt: "Reserve a VIP table at NOMAD Kampala, Bunga – Ggaba Road" },
};

type MetaInput = {
  title: string; description: string; path: string;
  image?: { src: string; alt: string };
  absoluteTitle?: boolean; // true: do not append the site suffix
};

/** Unique title/description, canonical, Open Graph and Twitter card for one page. */
export function pageMeta({ title, description, path, image = OG.home, absoluteTitle }: MetaInput): Metadata {
  const full = absoluteTitle ? title : `${title} | ${SITE.name} Night Club`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website", url: abs(path), siteName: SITE.name, locale: "en_UG", title: full, description,
      images: [{ url: image.src, width: 1200, height: 630, alt: image.alt }],
    },
    twitter: { card: "summary_large_image", title: full, description, images: [{ url: image.src, alt: image.alt }] },
  };
}

// ---------- dates (Kampala is UTC+3 all year) ----------
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
/** Next calendar date (YYYY-MM-DD, Kampala time) on which the weekly night happens; today counts. */
export function nextDate(day: string, from = new Date()): string {
  const k = new Date(from.getTime() + 3 * 3600 * 1000);
  const add = (DAYS.indexOf(day) - k.getUTCDay() + 7) % 7;
  return new Date(Date.UTC(k.getUTCFullYear(), k.getUTCMonth(), k.getUTCDate() + add)).toISOString().slice(0, 10);
}

// ---------- JSON-LD ----------
const venueId = `${SITE.url}/#venue`;
const place = {
  "@type": "Place",
  name: SITE.name,
  address: {
    "@type": "PostalAddress", streetAddress: "Opposite Shell, Bunga - Ggaba Road",
    addressLocality: "Kampala", addressRegion: "Central Region", addressCountry: "UG",
  },
  ...(GEO ? { geo: { "@type": "GeoCoordinates", latitude: GEO.lat, longitude: GEO.lng } } : {}),
};

/** Weekly recurring Event for one theme night. */
export function eventLd(e: NightEvent, withContext = false) {
  const extra = NIGHT_EXTRA[e.slug];
  const start = nextDate(e.day);
  return {
    ...(withContext ? { "@context": "https://schema.org" } : {}),
    "@type": "Event",
    "@id": `${SITE.url}/events/${e.slug}#event`,
    name: `${e.title} at ${SITE.name}`,
    description: e.description,
    url: abs(`/events/${e.slug}`),
    image: [abs(e.image), ...(extra ? extra.photos.map((p) => abs(p.src)) : [])],
    startDate: start,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventSchedule: {
      "@type": "Schedule", repeatFrequency: "P1W", byDay: `https://schema.org/${e.day}`,
      scheduleTimezone: "Africa/Kampala", startDate: start,
    },
    location: place,
    organizer: { "@type": "Organization", name: SITE.name, url: SITE.url },
  };
}

/** Site-wide graph: WebSite + the venue (NightClub, BarOrPub and Restaurant) with its weekly nights. */
export function siteGraph(events: NightEvent[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite", "@id": `${SITE.url}/#website`, url: SITE.url, name: SITE.name,
        description: SITE.description, inLanguage: "en", publisher: { "@id": venueId },
      },
      {
        "@type": ["NightClub", "BarOrPub", "Restaurant"],
        "@id": venueId,
        name: SITE.name,
        url: SITE.url,
        description: SITE.description,
        image: [OG.home.src, "/images/hero/light-lasers.jpg", "/images/25-swift-friday-glow-stick-belaire-rose-v2.jpg"].map(abs),
        logo: { "@type": "ImageObject", url: abs("/images/nomad-logo.png") },
        telephone: SITE.phones[0],
        address: place.address,
        ...(GEO ? { geo: place.geo, hasMap: `https://www.google.com/maps?q=${GEO.lat},${GEO.lng}` } : {}),
        ...(OPENING_HOURS.length
          ? { openingHoursSpecification: OPENING_HOURS.map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.days, opens: h.opens, closes: h.closes })) }
          : {}),
        areaServed: { "@type": "City", name: "Kampala" },
        priceRange: "$$",
        servesCuisine: ["Grills", "Pizza", "Bar food"],
        hasMenu: abs("/order"),
        acceptsReservations: abs("/reserve"),
        sameAs: [SITE.instagram],
        contactPoint: SITE.phones.map((t) => ({ "@type": "ContactPoint", telephone: t, contactType: "reservations", areaServed: "UG", availableLanguage: ["English"] })),
        potentialAction: {
          "@type": "ReserveAction",
          target: { "@type": "EntryPoint", urlTemplate: abs("/reserve"), inLanguage: "en", actionPlatform: ["http://schema.org/DesktopWebPlatform", "http://schema.org/MobileWebPlatform"] },
          result: { "@type": "Reservation", name: "Reserve a VIP table at NOMAD Kampala" },
        },
        event: events.map((e) => eventLd(e)),
      },
    ],
  };
}

export function breadcrumbLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: abs(t.path) })),
  };
}

const SECTIONS = [{ c: "bottle", n: "Bottles & Spirits" }, { c: "drinks", n: "Cocktails & Drinks" }, { c: "kitchen", n: "Restaurant & Food" }];
export function menuLd(items: MenuItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: `${SITE.name} bottles, drinks and restaurant menu`,
    url: abs("/order"),
    inLanguage: "en",
    mainEntityOfPage: abs("/order"),
    hasMenuSection: SECTIONS.map((s) => ({
      "@type": "MenuSection", name: s.n,
      hasMenuItem: items.filter((i) => i.category === s.c).map((i) => ({ "@type": "MenuItem", name: i.name, description: i.description })),
    })),
  };
}
