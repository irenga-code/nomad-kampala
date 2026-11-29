"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import Photo from "./Photo";

export type Night = {
  slug: string; title: string; day: string; tagline: string; description: string; chips: string[];
  photos: { src: string; alt: string; pos?: string }[];
};

const AUTO_MS = 7000; // time each night is shown
const AFTER_USE_MS = 14000; // longer rest after a visitor interacts
const abbr = (d: string) => d.slice(0, 3).toUpperCase();

/** Every weekly night as its own slide: tabs, previous/next, swipe, and a gentle auto-rotation that pauses on interaction. */
export default function NightsShowcase({ nights, initial = 0 }: { nights: Night[]; initial?: number }) {
  const n = nights.length;
  const [i, setI] = useState(initial);
  const [hold, setHold] = useState(false); // pointer or keyboard focus inside the showcase
  const [dur, setDur] = useState(AUTO_MS);
  const [tick, setTick] = useState(0);
  const [reduced, setReduced] = useState(false);
  const tabs = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const f = () => setReduced(m.matches);
    f(); m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);

  useEffect(() => {
    if (hold || reduced) return;
    const t = setTimeout(() => { setI((v) => (v + 1) % n); setDur(AUTO_MS); setTick((k) => k + 1); }, dur);
    return () => clearTimeout(t);
  }, [i, tick, hold, reduced, dur, n]);

  // keep the active pill in view inside the (mobile) scrolling tab row, without moving the page
  useEffect(() => {
    const row = tabs.current;
    const el = row?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (row && el) row.scrollTo({ left: el.offsetLeft - (row.clientWidth - el.clientWidth) / 2, behavior: "smooth" });
  }, [i]);

  const go = useCallback((k: number) => { setI(((k % n) + n) % n); setDur(AFTER_USE_MS); setTick((t) => t + 1); }, [n]);
  const release = () => { setHold(false); setTick((t) => t + 1); };

  return (
    <div
      className="nshow"
      onPointerEnter={() => setHold(true)}
      onPointerLeave={release}
      onFocus={() => setHold(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) release(); }}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current; touchX.current = null;
        if (Math.abs(dx) > 55) go(i + (dx < 0 ? 1 : -1));
      }}
    >
      <div
        className="ntabs" ref={tabs} role="tablist" aria-label="Weekly nights at NOMAD Kampala"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); go(i + 1); (tabs.current?.children[(i + 1) % n] as HTMLElement)?.focus(); }
          if (e.key === "ArrowLeft") { e.preventDefault(); go(i - 1); (tabs.current?.children[(i - 1 + n) % n] as HTMLElement)?.focus(); }
        }}
      >
        {nights.map((x, k) => (
          <button key={x.slug} role="tab" id={`nt-${x.slug}`} aria-selected={k === i} aria-controls={`np-${x.slug}`} tabIndex={k === i ? 0 : -1} className={k === i ? "on" : ""} onClick={() => go(k)}>
            <small>{abbr(x.day)}</small><span>{x.title}</span>
            {k === i && !reduced && <i className="bar"><b key={`${i}-${tick}`} style={{ animationDuration: `${dur}ms`, animationPlayState: hold ? "paused" : "running" }} /></i>}
          </button>
        ))}
      </div>

      <div className="nstage">
        <div className="ntext">
          {nights.map((x, k) => (
            <article key={x.slug} id={`np-${x.slug}`} role="tabpanel" aria-labelledby={`nt-${x.slug}`} aria-hidden={k !== i} className={`npanel${k === i ? " on" : ""}`}>
              <span className="nbig" aria-hidden>{abbr(x.day)}</span>
              <span className="eyebrow">Every {x.day}</span>
              <h3>{x.title}</h3>
              <p className="ntag">{x.tagline}</p>
              <p className="ndesc">{x.description}</p>
              <ul className="nchips">{x.chips.map((c) => <li key={c}>{c}</li>)}</ul>
              <div className="nactions">
                <Link className="btn solid" href={`/reserve?event=${x.slug}`} tabIndex={k === i ? 0 : -1}>Reserve for {x.title}</Link>
                <Link className="btn" href={`/events/${x.slug}`} tabIndex={k === i ? 0 : -1}>Night details</Link>
              </div>
            </article>
          ))}
        </div>

        <div className="nvisual">
          <div className="nframe">
            {nights.map((x, k) => (
              <div key={x.slug} className={`nphotos${k === i ? " on" : ""}`} aria-hidden={k !== i}>
                {x.photos.map((p, j) => (
                  <div key={p.src} className={`np np${j}`} style={{ ["--j" as string]: j }}>
                    <Photo loading="eager" src={p.src} alt={p.alt} sizes={j === 0 ? "(max-width: 900px) 62vw, 400px" : "(max-width: 900px) 34vw, 260px"} style={{ objectFit: "cover", objectPosition: p.pos || "center" }} />
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div className="ncontrols">
            <button onClick={() => go(i - 1)} aria-label="Previous night">&lsaquo;</button>
            <span className="ncount" aria-live="polite"><b>{String(i + 1).padStart(2, "0")}</b> / {String(n).padStart(2, "0")}</span>
            <button onClick={() => go(i + 1)} aria-label="Next night">&rsaquo;</button>
          </div>
        </div>
      </div>
    </div>
  );
}
