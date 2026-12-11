// Visuals, highlights and SEO copy for each weekly night. Event rows (title, day, description) live in db.ts.
import { SWIFT } from "./swift-photos";

export type NightPhoto = { src: string; alt: string; pos?: string };
export type NightExtra = {
  chips: string[];
  photos: [NightPhoto, NightPhoto, NightPhoto]; // main + two supporting photos
  seoTitle: string;
  seoDescription: string;
  ogImage: string;
};

const I = "/images/";

export const NIGHT_EXTRA: Record<string, NightExtra> = {
  "tipsy-tuesday": {
    chips: ["Live band", "Resident DJs", "Hosts: Roger Baros & Oscar Gadgets"],
    photos: [
      { src: `${I}05-live-band.jpg`, alt: "Live band performing on stage under the Martell sign at NOMAD Kampala", pos: "center 40%" },
      { src: `${I}04-guests-night-out.jpg`, alt: "Guests enjoying a night out at NOMAD Kampala night club" },
      { src: `${I}15-table-service.jpg`, alt: "VIP table service with bottles and ice at NOMAD Kampala" },
    ],
    seoTitle: "Tipsy Tuesday Kampala: Live Band Night",
    seoDescription: "Tipsy Tuesday at NOMAD Kampala: live band, resident DJs, hosts Roger Baros and Oscar Gadgets and premium bottle service every Tuesday on Bunga - Ggaba Road.",
    ogImage: `${I}og/og-tipsy-tuesday.jpg`,
  },
  "run-the-city": {
    chips: ["Live artists", "Bottle service", "Packed dance floor"],
    photos: [
      { src: `${I}10-artist-green-jacket.jpg`, alt: "Artist in a green jacket performing live at Run The City, NOMAD Kampala" },
      { src: `${I}09-artist-pink-hat.jpg`, alt: "Artist in a pink hat performing on stage at NOMAD Kampala" },
      { src: `${I}11-artist-leather-jacket.jpg`, alt: "Artist singing live in a leather jacket at NOMAD Kampala" },
    ],
    seoTitle: "Run The City Thursday: Live Artists in Kampala",
    seoDescription: "Run The City is NOMAD Kampala's Thursday night: live artist performances, bottle service and a packed dance floor on Bunga - Ggaba Road. Reserve your table.",
    ogImage: `${I}og/og-run-the-city.jpg`,
  },
  "swift-fridays": {
    chips: ["Top artists & DJs", "Martell Blue Swift", "Bottle service"],
    photos: [
      { ...SWIFT.stage, pos: "center 30%" },
      { ...SWIFT.glow, pos: "center 40%" },
      { ...SWIFT.dancing, pos: "center 45%" },
    ],
    seoTitle: "Swift Friday Kampala: Every Friday at NOMAD",
    seoDescription: "Swift Friday Kampala at NOMAD night club: top artists, DJs, Martell Blue Swift and VIP bottle service every Friday. Reserve a table.",
    ogImage: `${I}og/og-swift-fridays-v2.jpg`,
  },
  "the-after-dark": {
    chips: ["Top DJs", "Full hype team", "Just Between Friends"],
    photos: [
      { src: `${I}23-martell-cartel-bottle.jpg`, alt: "Martell Cartel bottle service with LED signs at NOMAD Kampala, Bunga – Ggaba Road" },
      { src: `${I}16-dj-booth.jpg`, alt: "Guest at the DJ booth during The After Dark, NOMAD Kampala, Bunga – Ggaba Road" },
      { src: `${I}22-martell-cartel-sign.jpg`, alt: "Martell stage sign and crowd at NOMAD Kampala, Bunga – Ggaba Road" },
    ],
    seoTitle: "The After Dark: Saturday Night in Kampala | Bunga – Ggaba Road",
    seoDescription: "The After Dark is NOMAD Kampala's Saturday late-night party on Bunga – Ggaba Road: top DJs, a full hype team and VIP tables. Book on +256 751 087 952.",
    ogImage: `${I}og/og-the-after-dark.jpg`,
  },
  "sunday-school": {
    chips: ["Premium cognac", "Tequila", "Hosted by Urban Ratibu"],
    photos: [
      { src: `${I}08-martell-bottle.jpg`, alt: "Martell cognac bottle raised during bottle service at NOMAD Kampala" },
      { src: `${I}07-don-julio-1942.jpg`, alt: "Don Julio 1942 presented at NOMAD Kampala bottle service" },
      { src: `${I}13-guest-smile.jpg`, alt: "Smiling guest at NOMAD Kampala night club" },
    ],
    seoTitle: "Sunday School Kampala: Sunday Night at NOMAD",
    seoDescription: "Sunday School at NOMAD Kampala, hosted by Urban Ratibu: premium cognac, tequila and the best Sunday vibes in Kampala nightlife. Reserve your table.",
    ogImage: `${I}og/og-sunday-school.jpg`,
  },
};
