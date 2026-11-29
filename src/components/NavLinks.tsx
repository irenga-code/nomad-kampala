"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV } from "@/lib/site";

// Desktop navigation links; the current section is marked for visitors and assistive tech.
export default function NavLinks() {
  const path = usePathname();
  return (
    <>
      <li className="nl"><Link href="/" className={path === "/" ? "on" : undefined} aria-current={path === "/" ? "page" : undefined}>Home</Link></li>
      {NAV.map((l) => {
        const on = path === l.href || path.startsWith(`${l.href}/`);
        return (
          <li className="nl" key={l.href}>
            <Link href={l.href} className={on ? "on" : undefined} aria-current={on ? "page" : undefined}>{l.label}</Link>
          </li>
        );
      })}
    </>
  );
}
