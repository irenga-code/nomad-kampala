import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <div className="page-title container" style={{ textAlign: "center", padding: "7rem 0" }}>
      <span className="eyebrow">Error 404</span>
      <h1>This page isn&apos;t on the guest list</h1>
      <p>The page you are looking for has moved or does not exist. Let&apos;s get you back to the night.</p>
      <p style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap", marginTop: "1.5rem" }}>
        <Link className="btn solid" href="/">Back to home</Link>
        <Link className="btn" href="/events">See weekly events</Link>
        <Link className="btn" href="/reserve">Reserve a table</Link>
      </p>
    </div>
  );
}
