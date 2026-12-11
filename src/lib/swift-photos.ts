// Swift Friday photos (public/images) and where they are used around the site.
const P = (f: string, alt: string) => ({ src: `/images/${f}.jpg`, alt: `${alt} at Swift Friday, NOMAD Kampala night club, Bunga – Ggaba Road` });

export const SWIFT = {
  stage: P("27-swift-friday-artist-on-stage-v2", "Live artist performing on stage"),
  mic: P("28-swift-friday-artist-singing-mic-v2", "Artist singing live on the NOMAD stage"),
  glow: P("25-swift-friday-glow-stick-belaire-rose-v2", "VIP bottle service with LED glow stick and Belaire Rosé"),
  champagne: P("32-swift-friday-glow-stick-champagne-bottles-v2", "Bottle girls carrying champagne and an LED glow stick"),
  rich: P("35-swift-friday-rich-champagne-don-julio-v2", "Rich champagne and Don Julio bottle service"),
  showers: P("33-swift-friday-champagne-showers-sign-v2", "Champagne showers bottle presentation"),
  pour: P("37-swift-friday-rose-champagne-pour-v2", "Rosé champagne poured at a VIP table"),
  dancing: P("38-swift-friday-guests-dancing-v2", "Guests dancing"),
  green: P("26-swift-friday-green-light-singing-v2", "Guests enjoying the music"),
  tequila: P("29-swift-friday-bottle-service-tequila-v2", "Guest raising a bottle during bottle service"),
};
