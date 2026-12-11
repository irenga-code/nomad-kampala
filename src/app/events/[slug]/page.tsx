import type { Metadata } from "next";
import { opt } from "@/lib/img";
import Link from "next/link";
import { notFound } from "next/navigation";
import { listEvents } from "@/lib/db";
import { SITE, toLd } from "@/lib/site";
import { SWIFT } from "@/lib/swift-photos";
import { NIGHT_EXTRA } from "@/lib/nights";
import { breadcrumbLd, eventLd, OG, pageMeta } from "@/lib/seo";
import Photo from "@/components/Photo";

export const dynamic = "force-dynamic";

type Props = { params: { slug: string } };
const find = (slug: string) => listEvents().find((e) => e.slug === slug);

export function generateMetadata({ params }: Props): Metadata {
  const e = find(params.slug);
  if (!e) return {};
  const x = NIGHT_EXTRA[e.slug];
  return pageMeta({
    title: x?.seoTitle ?? `${e.title} in Kampala, every ${e.day} at NOMAD`,
    description: x?.seoDescription ?? `${e.title} at NOMAD Kampala night club, every ${e.day}. ${e.tagline}. Reserve your table on Bunga - Ggaba Road.`,
    path: `/events/${e.slug}`,
    image: { src: x?.ogImage ?? OG.events.src, alt: `${e.title}, every ${e.day} at NOMAD Kampala night club` },
  });
}

export default function EventPage({ params }: Props) {
  const e = find(params.slug);
  if (!e) notFound();
  const others = listEvents().filter((x) => x.slug !== e.slug);
  const extra = NIGHT_EXTRA[e.slug];
  // Swift Friday has a full set of photos; the other nights show their three.
  const photos = e.slug === "swift-fridays"
    ? [SWIFT.stage, SWIFT.mic, SWIFT.glow, SWIFT.champagne, SWIFT.rich, SWIFT.dancing, SWIFT.pour, SWIFT.showers]
    : extra?.photos ?? [];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toLd(eventLd(e, true)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toLd(breadcrumbLd([{ name: "Events", path: "/events" }, { name: e.title, path: `/events/${e.slug}` }])) }} />
      <section className="block">
        <div className="container split">
          <div>
            <span className="eyebrow">Every {e.day}</span>
            <h1 style={{ fontSize: "clamp(2.4rem,6vw,4.4rem)", lineHeight: 1.02, margin: "0.8rem 0 1rem", color: "var(--cream)" }}>{e.title} <span className="h1-sub">in Kampala</span></h1>
            <p style={{ fontSize: "1.15rem", color: "var(--gold2)" }}>{e.tagline}</p>
            <p>{e.description}</p>
            <p>Find us opposite Shell on Bunga - Ggaba Road, Kampala. Call or WhatsApp {SITE.phoneLabels.join(" / ")}.</p>
            <p style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "1.5rem" }}>
              <Link className="btn solid" href={`/reserve?event=${e.slug}`}>Reserve for {e.title}</Link>
              <Link className="btn" href="/events">All events</Link>
            </p>
          </div>
          <div className="pic"><img src={opt(e.image, 1080)} alt={`${e.title} night at NOMAD Kampala, Bunga – Ggaba Road`} /></div>
        </div>
      </section>
      {photos.length > 0 && (
        <section className="block alt">
          <div className="container">
            <div className="section-head"><span className="eyebrow">Photos</span><h2>{e.title} nights</h2></div>
            <div className={`photo-row${photos.length === 3 ? " three" : ""}`}>
              {photos.map((p) => (
                <span className="ph" key={p.src}><Photo src={p.src} alt={p.alt} sizes="(max-width: 760px) 46vw, 290px" style={{ objectFit: "cover" }} /></span>
              ))}
            </div>
            <p style={{ marginTop: "1.5rem" }}><Link className="btn" href="/gallery">See full gallery</Link></p>
          </div>
        </section>
      )}
      <section className="block">
        <div className="container">
          <div className="section-head"><span className="eyebrow">More nights</span><h2>Also at NOMAD</h2></div>
          <div className="nights">
            {others.map((o) => (
              <Link href={`/events/${o.slug}`} className={`night${o.banner ? " banner" : ""}`} key={o.slug}>
                <Photo src={o.image} alt={`${o.title} at NOMAD Kampala`} sizes="(max-width: 520px) 92vw, 260px" style={{ objectFit: "cover" }} />
                <div className="body"><span className="day">{o.day}</span><h3>{o.title}</h3><p>{o.tagline}</p></div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
