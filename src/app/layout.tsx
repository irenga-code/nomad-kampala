import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import WhatsAppFab from "@/components/WhatsAppFab";
import CartProvider, { CartDrawer, CartFab } from "@/components/CartProvider";
import { SITE, toLd } from "@/lib/site";
import { listEvents } from "@/lib/db";
import { OG, siteGraph } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "NOMAD Kampala | Night Club & VIP Lounge in Kampala, Uganda",
    template: "%s | NOMAD Kampala Night Club",
  },
  description: SITE.description,
  applicationName: SITE.name,
  category: "Nightlife",
  keywords: [
    "night clubs in Kampala", "night club in Kampala", "Kampala nightlife", "VIP lounge Kampala", "Swift Friday Kampala",
    "bottle service Kampala", "best night club Kampala", "night clubs in Uganda", "Bunga Ggaba Road night club",
    "VIP table reservation Kampala", "Martell Hennessy Kampala", "NOMAD Kampala",
  ],
  openGraph: {
    type: "website", siteName: SITE.name, locale: "en_UG", url: SITE.url,
    title: "NOMAD Kampala | Night Club & VIP Lounge in Kampala, Uganda",
    description: SITE.description,
    images: [{ url: OG.home.src, width: 1200, height: 630, alt: OG.home.alt }],
  },
  twitter: { card: "summary_large_image", title: "NOMAD Kampala | Night Club & VIP Lounge in Kampala", description: SITE.description, images: [{ url: OG.home.src, alt: OG.home.alt }] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  // Set GOOGLE_SITE_VERIFICATION in Vercel to verify the site in Google Search Console.
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
};

export const viewport: Viewport = { themeColor: "#07050b", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toLd(siteGraph(listEvents())) }} />
        <CartProvider>
          <a className="skip-link" href="#main">Skip to content</a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <MobileBar />
          <CartFab />
          <WhatsAppFab />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
