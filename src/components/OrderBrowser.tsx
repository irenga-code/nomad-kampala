"use client";
import { useMemo, useState } from "react";
import { CAT_LABEL, useCart, type Cat } from "./CartProvider";
import Photo from "./Photo";
import WhatsAppIcon from "./WhatsAppIcon";
import { waLink } from "@/lib/site";

export type Item = { id: number; slug: string; name: string; category: Cat; sub: string; description: string; image: string | null; tag: string | null };
type Tab = "all" | Cat;
const TABS: { id: Tab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "bottle", label: "Bottles & Spirits" },
  { id: "drinks", label: "Cocktails & Drinks" },
  { id: "kitchen", label: "Restaurant & Food" },
];
const COPY: Record<Cat, string> = {
  bottle: "Cognac, tequila, whisky and bubbly, brought to your table.",
  drinks: "Signature cocktails, shots, beer and soft drinks.",
  kitchen: "Hot from the NOMAD kitchen: pizza, grills and sharing platters.",
};

function Glyph({ cat, sub }: { cat: Cat; sub: string }) {
  let d: React.ReactNode;
  if (cat === "kitchen") d = <path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 1.5-3 4-3 7h3v11" />;
  else if (sub === "Shots") d = <><path d="M7 4h10l-1.4 15a1.5 1.5 0 0 1-1.5 1.3H9.9A1.5 1.5 0 0 1 8.4 19L7 4Z" /><path d="M7.4 9h9.2" /></>;
  else if (sub === "Beer & Soft") d = <><path d="M6 6h9v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V6Z" /><path d="M15 9h2.5a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5H15M9 10v6M12 10v6" /></>;
  else d = <><path d="M4 4h16l-8 9-8-9Z" /><path d="M12 13v7M8 20h8" /></>;
  return <svg viewBox="0 0 24 24" aria-hidden="true">{d}</svg>;
}

const SIZES = "(max-width: 520px) 46vw, (max-width: 1100px) 30vw, 260px";

function Card({ it }: { it: Item }) {
  const { lines, add, setQty } = useCart();
  const qty = lines.find((l) => l.id === it.id)?.qty ?? 0;
  const kind = it.image ? (it.image.includes("/bottles/") ? "plinth" : "photo") : "glyph";
  return (
    <article className="ocard">
      <div className={`oimg ${kind}`}>
        {it.image && kind === "plinth" && (
          <span className="pw"><Photo src={it.image} alt={`${it.name} bottle service at NOMAD Kampala`} sizes={SIZES} style={{ objectFit: "contain", objectPosition: it.slug === "jw-red-label" ? "80% 50%" : "center" }} /></span>
        )}
        {it.image && kind === "photo" && <Photo src={it.image} alt={`${it.name} from the NOMAD Kampala kitchen`} sizes={SIZES} style={{ objectFit: "cover" }} />}
        {kind === "glyph" && <Glyph cat={it.category} sub={it.sub} />}
        {it.tag && <span className="mtag">{it.tag}</span>}
      </div>
      <div className="mbody">
        <span className="msub">{it.sub}</span>
        <h3>{it.name}</h3>
        <p className="mdesc">{it.description}</p>
        <div className="mfoot">
          <a className="ask" href={waLink(`Hello NOMAD Kampala, what is the price of ${it.name}?`)} target="_blank" rel="noopener noreferrer" aria-label={`Ask the price of ${it.name} on WhatsApp`}><WhatsAppIcon size={18} /> Ask price</a>
          {qty === 0 ? (
            <button className="add" onClick={() => add({ id: it.id, name: it.name, image: it.image, cat: it.category })} aria-label={`Add ${it.name} to your order`}>Add</button>
          ) : (
            <div className="stepper" aria-label={`Quantity for ${it.name}`}>
              <button onClick={() => setQty(it.id, qty - 1)} aria-label={`Remove one ${it.name}`}>&minus;</button>
              <span aria-live="polite">{qty}</span>
              <button onClick={() => setQty(it.id, qty + 1)} aria-label={`Add one more ${it.name}`}>+</button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

/** Desktop side panel: the running order, grouped, with quantity controls and one-tap checkout. */
function OrderPanel() {
  const { lines, count, setQty, setOpen } = useCart();
  const groups = (["bottle", "drinks", "kitchen"] as Cat[]).map((c) => ({ c, items: lines.filter((l) => l.cat === c) })).filter((g) => g.items.length);
  const other = lines.filter((l) => !l.cat);
  return (
    <aside className="opanel" aria-label="Your order">
      <h2>Your order</h2>
      {count === 0 ? (
        <p className="empty">Nothing yet. Add bottles, cocktails or food, then send the whole order to us on WhatsApp.</p>
      ) : (
        <>
          {[...groups, ...(other.length ? [{ c: null, items: other }] : [])].map((g) => (
            <div className="og" key={g.c ?? "other"}>
              <h3>{g.c ? CAT_LABEL[g.c] : "Other items"}</h3>
              <ul>
                {g.items.map((l) => (
                  <li key={l.id}>
                    <span>{l.name}</span>
                    <div className="stepper sm" aria-label={`Quantity for ${l.name}`}>
                      <button onClick={() => setQty(l.id, l.qty - 1)} aria-label={`Remove one ${l.name}`}>&minus;</button>
                      <span>{l.qty}</span>
                      <button onClick={() => setQty(l.id, l.qty + 1)} aria-label={`Add one more ${l.name}`}>+</button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <button className="btn solid wa" onClick={() => setOpen(true)}><WhatsAppIcon size={20} color="currentColor" /> Checkout on WhatsApp</button>
          <p className="fine">{count} {count === 1 ? "item" : "items"}. We reply with prices and availability.</p>
        </>
      )}
    </aside>
  );
}

export default function OrderBrowser({ items, initialTab = "all" }: { items: Item[]; initialTab?: Tab }) {
  const [tab, setTab] = useState<Tab>(initialTab);
  const [sub, setSub] = useState("all");
  const [q, setQ] = useState("");

  const subs = useMemo(() => (tab === "all" ? [] : Array.from(new Set(items.filter((i) => i.category === tab).map((i) => i.sub)))), [items, tab]);
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return items.filter((i) => (tab === "all" || i.category === tab) && (sub === "all" || i.sub === sub) && (!s || `${i.name} ${i.sub} ${i.description}`.toLowerCase().includes(s)));
  }, [items, tab, sub, q]);
  const groups = (tab === "all" ? (["bottle", "drinks", "kitchen"] as Cat[]) : [tab]).map((c) => ({ c, items: list.filter((i) => i.category === c) })).filter((g) => g.items.length);
  const counts = (id: Tab) => (id === "all" ? items.length : items.filter((i) => i.category === id).length);

  const pick = (t: Tab) => {
    setTab(t); setSub("all");
    try { window.history.replaceState(null, "", t === "all" ? "/order" : `/order?tab=${t}`); } catch { /* ignore */ }
  };

  return (
    <div className="order-layout">
      <div className="order-main">
        <div className="ordbar">
          <div className="otabs" role="tablist" aria-label="Order categories">
            {TABS.map((t) => (
              <button key={t.id} role="tab" aria-selected={tab === t.id} className={tab === t.id ? "on" : ""} onClick={() => pick(t.id)}>{t.label} <small>{counts(t.id)}</small></button>
            ))}
          </div>
          <label className="search">
            <span className="sr-only">Search bottles and food</span>
            <input type="search" placeholder="Search Martell, mojito, pizza..." value={q} onChange={(e) => setQ(e.target.value)} />
          </label>
          {subs.length > 1 && (
            <div className="subs" role="group" aria-label="Filter by type">
              {["all", ...subs].map((s) => (
                <button key={s} className={sub === s ? "on" : ""} aria-pressed={sub === s} onClick={() => setSub(s)}>{s === "all" ? "Everything" : s}</button>
              ))}
            </div>
          )}
        </div>

        {list.length === 0 && <p className="count-note" style={{ textAlign: "center", padding: "3rem 0" }}>Nothing matches &ldquo;{q}&rdquo;. Try another word.</p>}
        {groups.map((g) => (
          <section key={g.c} id={g.c} className="mgroup">
            <h2>{CAT_LABEL[g.c]}</h2>
            <p className="gcopy">{COPY[g.c]}</p>
            <div className="mgrid">{g.items.map((it) => <Card key={it.id} it={it} />)}</div>
          </section>
        ))}
      </div>
      <OrderPanel />
    </div>
  );
}
