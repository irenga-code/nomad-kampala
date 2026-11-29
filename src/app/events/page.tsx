import Link from "next/link";
import { listEvents } from "@/lib/db";
import { todayName } from "@/lib/tonight";
import { breadcrumbLd, OG, pageMeta } from "@/lib/seo";
import { toLd } from "@/lib/site";
import Photo from "@/components/Photo";

export const dynamic = "force-dynamic";
export const metadata = pageMeta({
  title: "Weekly Events & Kampala Nightlife",
  description: "Kampala nightlife every week: Tipsy Tuesday, Run The City, Swift Friday, The After Dark and Sunday School at NOMAD night club on Bunga - Ggaba Road.",
  path: "/events",
  image: OG.events,
});

function nextSeven() {
  const out: { date: Date; iso: string }[] = [];
  const now = Date.now();
  for (let i = 0; i < 7; i++) {
    const d = new Date(now + i * 86400000);
    out.push({ date: d, iso: d.toLocaleDateString("en-CA", { timeZone: "Africa/Kampala" }) });
  }
  return out;
}

export default function Events() {
  const events = listEvents();
  const today = todayName();
  const week = nextSeven().map(({ date, iso }) => ({
    iso,
    weekday: date.toLocaleDateString("en-US", { weekday: "long", timeZone: "Africa/Kampala" }),
    label: date.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "Africa/Kampala" }),
  })).map((d) => ({ ...d, event: events.find((e) => e.day === d.weekday) ?? null }));
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toLd(breadcrumbLd([{ name: "Events", path: "/events" }])) }} />
      <div className="page-title container">
        <span className="eyebrow">What&apos;s on</span>
        <h1>Kampala Nightlife: Weekly Events at NOMAD</h1>
        <p>Something is always happening at NOMAD. Pick your night and reserve your table.</p>
      </div>
      <section className="block">
        <div className="container">
          <span className="eyebrow">Next 7 days</span>
          <h2 style={{ margin: "0.6rem 0 1.4rem" }}>This week at NOMAD</h2>
          <div className="week">
            {week.map((d) => (
              <div className={`week-day${d.weekday === today ? " today" : ""}`} key={d.iso}>
                <span className="wd">{d.weekday === today ? "Tonight" : d.weekday} · {d.label}</span>
                {d.event ? (
                  <>
                    <h3>{d.event.title}</h3>
                    <p>{d.event.tagline}</p>
                    <Link className="btn" href={`/reserve?event=${d.event.slug}`}>Reserve</Link>
                  </>
                ) : (
                  <>
                    <h3>No public night</h3>
                    <p>Ask us about a private booking or VIP table.</p>
                    <Link className="btn" href="/reserve">Enquire</Link>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="block">
        <div className="container nights">
          {events.map((e) => (
            <Link href={`/events/${e.slug}`} className={`night${e.banner ? " banner" : ""}${e.day === today ? " today" : ""}`} key={e.slug}>
              <Photo src={e.image} alt={`${e.title} night at NOMAD Kampala`} sizes="(max-width: 520px) 92vw, 260px" style={{ objectFit: "cover" }} />
              <div className="body">
                <span className="day">{e.day}</span>
                <h3>{e.title}</h3>
                <p>{e.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
