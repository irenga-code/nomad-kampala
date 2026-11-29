import { listGallery } from "@/lib/db";
import GalleryGrid from "@/components/GalleryGrid";
import { breadcrumbLd, OG, pageMeta } from "@/lib/seo";
import { toLd } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata = pageMeta({
  title: "Night Club Photo Gallery, Kampala",
  description: "Photos from Kampala nightlife at NOMAD: live artists, bands, DJs, Swift Friday, VIP bottle service and the crowd on Bunga - Ggaba Road.",
  path: "/gallery",
  image: OG.gallery,
});

export default function Gallery() {
  const items = listGallery();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toLd(breadcrumbLd([{ name: "Gallery", path: "/gallery" }])) }} />
      <div className="page-title container">
        <span className="eyebrow">Gallery</span>
        <h1>Inside NOMAD: Kampala Night Club Photos</h1>
      </div>
      <section className="block">
        <div className="container"><GalleryGrid items={items} /></div>
      </section>
    </>
  );
}
