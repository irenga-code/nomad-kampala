import Photo from "@/components/Photo";
import OrderBrowser from "@/components/OrderBrowser";
import { listMenu } from "@/lib/db";
import { breadcrumbLd, menuLd, OG, pageMeta } from "@/lib/seo";
import { toLd } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata = pageMeta({
  title: "Bottle Service & Food Order in Kampala",
  description: "Order bottle service in Kampala: Martell, Hennessy, Don Julio, Luc Belaire, plus cocktails and restaurant food. Build one order and send it on WhatsApp.",
  path: "/order",
  image: OG.order,
});

const STEPS = [
  { n: "01", t: "Choose", d: "Bottles, cocktails and restaurant food, all in one order." },
  { n: "02", t: "Add", d: "Set quantities, then add a table booking if you like." },
  { n: "03", t: "Send on WhatsApp", d: "We reply with prices and confirm availability." },
];

export default function OrderPage({ searchParams }: { searchParams: { tab?: string } }) {
  const items = listMenu();
  const tab = (["bottle", "drinks", "kitchen"] as const).find((t) => t === searchParams.tab) ?? "all";
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toLd(menuLd(items)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toLd(breadcrumbLd([{ name: "Bottles & Food", path: "/order" }])) }} />
      <div className="page-title container">
        <span className="eyebrow">Bottles &amp; Restaurant</span>
        <h1>Order Bottles &amp; Food from NOMAD Kampala</h1>
        <p>Premium bottle service and dishes from our restaurant kitchen, in one order. Pick what you want, send it on WhatsApp, and we confirm prices and availability.</p>
      </div>
      <div className="container">
        <ol className="osteps">
          {STEPS.map((s) => (
            <li key={s.n}><b>{s.n}</b><div><strong>{s.t}</strong><span>{s.d}</span></div></li>
          ))}
        </ol>
      </div>
      <section className="block" style={{ paddingTop: "2rem" }}>
        <div className="container">
          <OrderBrowser items={items} initialTab={tab} />
          <div className="spotlights">
            <figure><Photo src="/images/bottles/martell-xo-dark.png" alt="Martell XO cognac, available as bottle service at NOMAD Kampala" sizes="(max-width: 900px) 100vw, 560px" style={{ objectFit: "cover" }} /><figcaption><b>Martell XO</b><span>The bottle for the big night</span></figcaption></figure>
            <figure><Photo src="/images/bottles/don-julio-reposado-cocktails.png" alt="Don Julio Reposado served with cocktails at NOMAD Kampala" sizes="(max-width: 900px) 100vw, 560px" style={{ objectFit: "cover" }} /><figcaption><b>Don Julio</b><span>Tequila corner, served your way</span></figcaption></figure>
          </div>
          <p className="count-note" style={{ textAlign: "center", marginTop: "2.5rem" }}>
            Ask us for prices on WhatsApp. Availability confirmed on order. Please drink responsibly. 18+ only.
          </p>
        </div>
      </section>
    </>
  );
}
