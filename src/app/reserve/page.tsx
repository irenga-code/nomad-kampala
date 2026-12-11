import ReserveForm from "@/components/ReserveForm";
import { listEvents } from "@/lib/db";
import { SWIFT } from "@/lib/swift-photos";
import Photo from "@/components/Photo";
import { breadcrumbLd, OG, pageMeta } from "@/lib/seo";
import { toLd } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata = pageMeta({
  title: "Reserve a VIP Table in Kampala | Bunga – Ggaba Road",
  description: "Book a VIP table at NOMAD Kampala, Bunga – Ggaba Road. Bottle service, birthdays and celebrations. Call or WhatsApp +256 751 087 952 to reserve.",
  path: "/reserve",
  image: OG.reserve,
});

export default function Reserve({ searchParams }: { searchParams: { event?: string } }) {
  const events = listEvents().map(({ slug, title, day }) => ({ slug, title, day }));
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toLd(breadcrumbLd([{ name: "Reserve a table", path: "/reserve" }])) }} />
      <div className="page-title container">
        <p className="eyebrow">Reservations</p>
        <h1>Reserve a VIP Table at NOMAD Kampala</h1>
        <p>Send your request and our team will confirm by phone or WhatsApp.</p>
      </div>
      <div className="container">
        <div className="photo-row three">
          {[SWIFT.pour, SWIFT.showers, SWIFT.rich].map((p) => (
            <span className="ph" key={p.src}><Photo src={p.src} alt={p.alt} sizes="(max-width: 760px) 30vw, 380px" style={{ objectFit: "cover" }} /></span>
          ))}
        </div>
      </div>
      <section className="block">
        <div className="container"><ReserveForm events={events} preselect={searchParams.event} /></div>
      </section>
    </>
  );
}
