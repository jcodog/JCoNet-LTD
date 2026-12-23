import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { policyLinks } from "@/lib/policies";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Policies",
  description: "Read JCoNet LTD's terms of service, privacy policy and refund policy.",
  alternates: { canonical: "/policies" },
};

export default function PoliciesPage() {
  return (
    <div className="policy-content">
      <h1>Policies</h1>
      <p className="policy-intro">Our terms, how we handle your information and what to expect when you buy something from JCoNet.</p>
      <ul className="policy-list">
        {policyLinks.map(({ href, title, description }) => (
          <li key={href}>
            <Link href={href}>
              <div><h2>{title}</h2><p>{description}</p></div>
              <ArrowUpRight aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
      <p className="policy-contact">Questions? Contact <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>.</p>
    </div>
  );
}
