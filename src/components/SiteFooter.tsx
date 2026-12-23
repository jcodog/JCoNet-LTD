import Link from "next/link";
import { Mail } from "lucide-react";
import { site } from "@/lib/site";
import { policyLinks } from "@/lib/policies";

export function SiteFooter() {
  return (
    <footer className="shell site-footer">
      <span>&copy; {new Date().getFullYear()} {site.name}</span>
      <nav className="policy-footer-links" aria-label="Legal">
        <Link href="/policies">Policies</Link>
        {policyLinks.map(({ href, title }) => <Link key={href} href={href}>{title}</Link>)}
      </nav>
      <a href={`mailto:${site.supportEmail}`}><Mail aria-hidden />{site.supportEmail}</a>
    </footer>
  );
}
