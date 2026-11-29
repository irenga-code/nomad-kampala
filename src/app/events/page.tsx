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

export default function Events() {
  const events = listEvents();
  const today = todayName();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toLd(breadcrumbLd([{ name: "Events", path: "/events" }])) }} />
      <div className="page-title container">
        <span className="eyebrow">What&apos;s on</span>
        <h1>Kampala Nightlife: Weekly Events at NOMAD</h1>
        <p>Something is always happening at NOMAD. Pick your night and reserve your table.</p>
      </div>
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
