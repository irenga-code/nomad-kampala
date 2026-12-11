import Link from "next/link";
import { SITE } from "@/lib/site";
import InstagramIcon from "./InstagramIcon";
import { CartButton } from "./CartProvider";
import NavLinks from "./NavLinks";
import MobileMenu from "./MobileMenu";

export default function Header() {
  return (
    <header className="site">
      <div className="container">
        <Link href="/" aria-label="NOMAD Kampala home">
          <img src="/images/nomad-logo-sm.png" alt="NOMAD Kampala logo" width={60} height={56} />
        </Link>
        <nav aria-label="Main">
          <ul>
            <NavLinks />
            <li className="ig"><a className="ig-link" href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="NOMAD Kampala on Instagram"><InstagramIcon /></a></li>
            <li className="hdr-tel"><a href={`tel:${SITE.phones[0]}`}>{SITE.phoneLabels[0]}</a></li>
            <li className="hdr-tools"><CartButton /></li>
            <li className="rsv"><Link className="btn solid" href="/reserve">Reserve</Link></li>
            <li className="hdr-burger"><MobileMenu /></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
