import { SITE, WA_DISPLAY, toLd, waLink } from "@/lib/site";
import { breadcrumbLd, OG, pageMeta } from "@/lib/seo";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export const metadata = pageMeta({
  title: "Contact & Directions: Night Club on Ggaba Road, Kampala",
  description: "Find NOMAD Kampala night club opposite Shell on Bunga - Ggaba Road. Call or WhatsApp +256 751 087 952 to reserve a VIP table or ask about bottle service.",
  path: "/contact",
  image: OG.contact,
});

export default function Contact() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toLd(breadcrumbLd([{ name: "Contact", path: "/contact" }])) }} />
      <div className="page-title container">
        <p className="eyebrow">Find us</p>
        <h1>Contact NOMAD Kampala Night Club</h1>
      </div>
      <section className="block">
        <div className="container split">
          <div>
            <h2>Location</h2>
            <p>{SITE.address}</p>
            <h2 style={{ marginTop: "1.5rem" }}>Reservations</h2>
            {SITE.phones.map((p, i) => (
              <p key={p}><a href={`tel:${p}`}>Call {SITE.phoneLabels[i]}</a></p>
            ))}
            <p style={{ marginTop: "0.6rem" }}>
              <a className="ig-link" href={waLink("Hello NOMAD Kampala, I would like some information.")} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={18} /> WhatsApp {WA_DISPLAY}
              </a>
            </p>
            <h2 style={{ marginTop: "1.5rem" }}>Follow us</h2>
            <p><a href={SITE.instagram} target="_blank" rel="noopener noreferrer">Instagram {SITE.instagramHandle}</a></p>
          </div>
          <iframe
            title="NOMAD Kampala map"
            loading="lazy"
            style={{ width: "100%", height: 340, border: "1px solid var(--line)" }}
            src="https://www.google.com/maps?q=NOMAD+Kampala+Bunga+Ggaba+Road&output=embed"
          />
        </div>
      </section>
    </>
  );
}
