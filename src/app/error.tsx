"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="page-title container" style={{ textAlign: "center", padding: "7rem 0" }}>
      <span className="eyebrow">Something went wrong</span>
      <h1>We hit a small problem</h1>
      <p>Please try again. If it keeps happening, message us on WhatsApp and we will help you right away.</p>
      <p style={{ marginTop: "1.5rem" }}><button className="btn solid" onClick={() => reset()}>Try again</button></p>
    </div>
  );
}
