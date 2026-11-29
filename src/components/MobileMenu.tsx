"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { NAV, SITE, WA_DISPLAY, waLink } from "@/lib/site";
import InstagramIcon from "./InstagramIcon";
import WhatsAppIcon from "./WhatsAppIcon";

// Full-screen menu for phones and tablets (the desktop links are hidden below 900px).
export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow; document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open]);
  return (
    <>
      <button className="burger" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu">
        <span /><span /><span />
      </button>
      {open && createPortal(
        <div className="mmenu" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="mm-top">
            <Link href="/" aria-label="NOMAD Kampala home"><img src="/images/nomad-logo-sm.png" alt="NOMAD Kampala logo" width={60} height={56} /></Link>
            <button className="x" onClick={() => setOpen(false)} aria-label="Close menu">&times;</button>
          </div>
          <nav aria-label="Mobile">
            <ul>
              <li><Link href="/" aria-current={path === "/" ? "page" : undefined}>Home</Link></li>
              {NAV.map((l) => (
                <li key={l.href}><Link href={l.href} aria-current={path === l.href || path.startsWith(`${l.href}/`) ? "page" : undefined}>{l.label}</Link></li>
              ))}
            </ul>
          </nav>
          <div className="mm-foot">
            <Link className="btn solid" href="/reserve">Reserve a table</Link>
            <a className="mm-line" href={waLink("Hello NOMAD Kampala, I would like some information.")} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={22} /> {WA_DISPLAY}</a>
            <a className="mm-line" href={SITE.instagram} target="_blank" rel="noopener noreferrer"><InstagramIcon size={22} /> {SITE.instagramHandle}</a>
            <p>{SITE.address}</p>
          </div>
        </div>
        , document.body)}
    </>
  );
}
