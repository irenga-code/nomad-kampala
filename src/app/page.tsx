import Link from "next/link";
import { listEvents, listGallery } from "@/lib/db";
import { nextEvent, tonightEvent } from "@/lib/tonight";
import { FAQ } from "@/lib/faq";
import { SITE, toLd } from "@/lib/site";
import { opt } from "@/lib/img";
import HeroSlider from "@/components/HeroSlider";
import PicSlider from "@/components/PicSlider";
import GalleryStrip from "@/components/GalleryStrip";
import Reveal from "@/components/Reveal";
import NightsShowcase, { type Night } from "@/components/NightsShowcase";
import Photo from "@/components/Photo";
import { dateLabel, listArchive } from "@/lib/db";
import { SWIFT } from "@/lib/swift-photos";
import { NIGHT_EXTRA } from "@/lib/nights";
import { OG, pageMeta } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const metadata = pageMeta({
  title: "NOMAD Kampala | Night Club & VIP Lounge in Kampala, Uganda",
  absoluteTitle: true,
  description: "NOMAD is a premium night club and VIP lounge on Bunga - Ggaba Road, Kampala. Live artists, resident DJs, Swift Friday, bottle service and VIP table reservations.",
  path: "/",
  image: OG.home,
});

const TILES = [
  { href: "/order?tab=bottle", n: "01", title: "Bottles & Spirits", img: SWIFT.glow.src, alt: SWIFT.glow.alt, pos: "center 40%",
    copy: "Martell, Hennessy, Don Julio, Johnnie Walker and Luc Belaire, brought to your table with the full NOMAD show.", tags: ["Cognac", "Tequila", "Whisky", "Bubbly"] },
  { href: "/order?tab=drinks", n: "02", title: "Cocktails & Drinks", img: SWIFT.pour.src, alt: SWIFT.pour.alt, pos: "center 50%",
    copy: "Signature cocktails, shots, mocktails and ice-cold beer, poured fast and served cold.", tags: ["Cocktails", "Shots", "Beer", "Mocktails"] },
  { href: "/order?tab=kitchen", n: "03", title: "Restaurant & Food", img: "/images/20-pizza-01.jpg", alt: "Stone-baked pizza from the NOMAD Kampala restaurant kitchen", pos: "center",
    copy: "Stone-baked pizza, Kampala-style grills, wings and sharing platters from our kitchen.", tags: ["Pizza", "Grills", "Bites", "Platters"] },
];

const BRANDS = ["Martell", "Johnnie Walker", "Don Julio 1942", "Live Bands", "Resident DJs", "VIP Tables", "Bottle Service", "Kampala Nights"];

export default function Home() {
  const events = listEvents();
  const gallery = listGallery();
  const tonight = tonightEvent(events);
  const next = nextEvent(events);
  const archive = listArchive();
  const intl = archive.filter((a) => a.intl);
  const recent = archive.slice(0, 4);
  // Hero background: stage-light photos, one at a time (landscape only, so every photo fills the full background).
  const nights: Night[] = events.map((e) => ({
    slug: e.slug, title: e.title, day: e.day, tagline: e.tagline, description: e.description,
    chips: NIGHT_EXTRA[e.slug]?.chips ?? [],
    photos: NIGHT_EXTRA[e.slug]?.photos ?? [{ src: e.image, alt: `${e.title} at NOMAD Kampala night club` }],
  }));
  const startNight = Math.max(0, events.findIndex((e) => e.slug === (tonight ?? next).slug));
  const slides = [
    { src: "/images/hero/park-and-chill-green-venue.jpg", alt: "Guests under green stage lights at NOMAD Kampala night club" },
    { src: "/images/hero/light-beams.jpg", alt: "Laser beams and purple spotlights inside NOMAD Kampala night club" },
    { src: "/images/hero/light-lasers.jpg", alt: "Blue and pink laser beams at NOMAD Kampala night club" },
    { src: "/images/hero/light-projectors.jpg", alt: "Stage spotlights glowing through haze" },
    { src: "/images/hero/light-stage.jpg", alt: "Smoke and spotlights on the NOMAD stage" },
  ];
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toLd(faqLd) }} />

      <HeroSlider slides={slides}>
        <span className="badge">
          <i />
          {tonight ? `Tonight: ${tonight.title}` : `Next: ${next.title}`}
        </span>
        <h1>
          Kampala&apos;s <em>finest</em> night club
        </h1>
        <p className="lead">
          NOMAD is a premium night club and VIP lounge on Bunga - Ggaba Road. Live artists, resident DJs, Swift Friday and bottle service at the heart of Kampala nightlife.
        </p>
        <div className="cta">
          <Link className="btn solid" href="/reserve">Reserve a table</Link>
          <Link className="btn" href="/order">Order bottles &amp; food</Link>
          <Link className="btn" href="/events">Weekly events</Link>
        </div>
        <div className="hero-meta">
          <div><b>{events.length}</b><span>Nights a week</span></div>
          <div><b>Live</b><span>Artists &amp; bands</span></div>
          <div><b>VIP</b><span>Bottle service</span></div>
        </div>
      </HeroSlider>

      <div className="marquee" aria-hidden>
        <div className="track">
          {[...BRANDS, ...BRANDS].map((b, i) => <span key={i}>{b}</span>)}
        </div>
      </div>

      <section className="block nights-section">
        <div className="container">
          <Reveal>
            <div className="section-head center">
              <span className="eyebrow">Every week</span>
              <h2>Five nights of Kampala nightlife</h2>
              <p>From Tipsy Tuesday to Sunday School, every night at NOMAD has its own sound, crowd and bottle-service energy. Pick yours and reserve a table.</p>
            </div>
          </Reveal>
          <Reveal>
            <NightsShowcase nights={nights} initial={startNight} />
          </Reveal>
        </div>
      </section>

      <section className="block ring-section">
        <div className="container">
          <Reveal>
            <div className="section-head center">
              <span className="eyebrow">Bottles &amp; Restaurant</span>
              <h2>Bottle service and a full kitchen</h2>
              <p>Order premium bottles and dishes from our restaurant in one go. We confirm prices and availability on WhatsApp, and your table is ready when you arrive.</p>
            </div>
          </Reveal>
          <Reveal>
            <div className="tiles">
              {TILES.map((t) => (
                <Link href={t.href} className="tile" key={t.href}>
                  <Photo src={t.img} alt={t.alt} sizes="(max-width: 760px) 92vw, 380px" style={{ objectFit: "cover", objectPosition: t.pos }} />
                  <div className="tbody">
                    <span className="tn">{t.n}</span>
                    <h3>{t.title}</h3>
                    <p>{t.copy}</p>
                    <ul>{t.tags.map((x) => <li key={x}>{x}</li>)}</ul>
                    <span className="tgo">Order now <i aria-hidden>&rarr;</i></span>
                  </div>
                </Link>
              ))}
            </div>
            <p className="brandline">Martell &middot; Hennessy &middot; Don Julio &middot; Johnnie Walker &middot; Luc Belaire &middot; Clase Azul</p>
            <p style={{ textAlign: "center", display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
              <Link className="btn solid" href="/order">Order bottles &amp; food</Link>
              <Link className="btn" href="/reserve">Reserve a table</Link>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="block alt" id="international">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="eyebrow">International artists</span>
              <h2>The world comes to NOMAD</h2>
              <p>NOMAD Kampala hosts international artists alongside Uganda&apos;s best. Recent guests include Deobi from Nigeria, Eivin Cena from France, and DJ Sonia, Afrique and Chef Amandine from Rwanda.</p>
            </div>
          </Reveal>
        </div>
        <div className="intl-marquee" style={{ ["--n" as string]: intl.length }}>
          <div className="intl-track">
            {[0, 1].map((copy) =>
              intl.map((a) => (
                <Link href="/archive?filter=international" className="intl-card" key={`${copy}-${a.slug}`} aria-hidden={copy === 1 || undefined} tabIndex={copy === 1 ? -1 : undefined}>
                  <img src={opt(a.images[0], 640, 72)} alt={copy === 1 ? "" : a.alt} loading="lazy" width={320} height={400} />
                  <div><span className="adate">{dateLabel(a.date)}</span><h3>{a.headline}</h3><span className="intl-tag">{a.country}</span></div>
                </Link>
              ))
            )}
          </div>
        </div>
      </section>

      <section className="block alt">
        <div className="container split">
          <Reveal>
            <span className="eyebrow">The experience</span>
            <h2 style={{ fontSize: "clamp(2rem,4.4vw,3.2rem)", lineHeight: 1.08, margin: "0.8rem 0 1.2rem", color: "var(--cream)" }}>
              Where Kampala comes to be seen
            </h2>
            <p>NOMAD is a premium night club on Bunga - Ggaba Road, opposite Shell. We bring together live bands, Uganda&apos;s leading artists and top DJs in a space made for big nights.</p>
            <div className="features">
              <div><b>Live music</b><span>Bands and artists on stage</span></div>
              <div><b>VIP tables</b><span>Reserve ahead, arrive to a ready table</span></div>
              <div><b>Premium bottles</b><span>Martell, Johnnie Walker, Don Julio</span></div>
              <div><b>Resident DJs</b><span>Music that keeps the floor full</span></div>
            </div>
            <Link className="btn solid" href="/reserve">Book your table</Link>
          </Reveal>
          <Reveal className="pic">
            <PicSlider pics={[
              { src: "/images/06-bottle-service-black-label.jpg", alt: "VIP bottle service at NOMAD Kampala" },
              { src: "/images/hero/light-sparklers.jpg", alt: "Sparkler bottle service celebration at NOMAD Kampala", pos: "center 60%" },
              { src: "/images/hero/light-confetti.jpg", alt: "Crowd and confetti on the dance floor at NOMAD Kampala", pos: "center 55%" },
              { src: "/images/58-park-and-chill-minister-of-enjoyment-bottle-girls.jpg", alt: "Bottle girls presenting Don Julio at NOMAD Kampala night club", pos: "center 40%" },
              { src: "/images/60-park-and-chill-green-lights-venue.jpg", alt: "Packed dance floor under green lights at NOMAD Kampala", pos: "center 55%" },
              { ...SWIFT.glow, pos: "center 40%" },
              { ...SWIFT.rich, pos: "center 40%" },
              { ...SWIFT.champagne, pos: "center 40%" },
            ]} />
          </Reveal>
        </div>
      </section>

      <section className="block">
        <div className="container">
          <Reveal>
            <div className="section-head center">
              <span className="eyebrow">Gallery</span>
              <h2>Inside our nights</h2>
            </div>
          </Reveal>
          <GalleryStrip items={gallery} />
          <p style={{ textAlign: "center", marginTop: "2rem" }}><Link className="btn" href="/gallery">See full gallery</Link></p>
        </div>
      </section>

      <section className="block">
        <div className="container">
          <Reveal>
            <div className="section-head center">
              <span className="eyebrow">Archive</span>
              <h2>What happened at NOMAD</h2>
            </div>
          </Reveal>
          <div className="archive-grid">
            {recent.map((a) => (
              <Link href="/archive" className="acard" key={a.slug}>
                <span className="aimg"><Photo src={a.images[0]} alt={a.alt} sizes="(max-width: 600px) 92vw, 260px" style={{ objectFit: "cover" }} /></span>
                <div className="abody"><span className="adate">{dateLabel(a.date)}</span><h3>{a.title}</h3></div>
              </Link>
            ))}
          </div>
          <p style={{ textAlign: "center", marginTop: "2rem" }}><Link className="btn" href="/archive">Browse the archive</Link></p>
        </div>
      </section>

      <section className="block alt">
        <div className="container">
          <Reveal>
            <div className="section-head center">
              <span className="eyebrow">Good to know</span>
              <h2>Questions, answered</h2>
            </div>
            <div className="faq">
              {FAQ.map((f) => (
                <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="block alt ig-band">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Instagram</span>
            <p className="big">{SITE.instagramHandle}</p>
            <p>Follow NOMAD Kampala for every line-up, poster and night.</p>
            <a className="btn" href={SITE.instagram} target="_blank" rel="noopener noreferrer">Follow on Instagram</a>
          </Reveal>
        </div>
      </section>

      <section className="block cta-band">
        <div className="container">
          <Reveal>
            <h2>Your table is waiting</h2>
            <p>Call or WhatsApp {SITE.phoneLabels.join(" / ")}</p>
            <Link className="btn solid" href="/reserve">Reserve online</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
