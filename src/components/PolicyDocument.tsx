import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { policyUpdated } from "@/lib/policies";

export function PolicyDocument({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <article className="policy-content policy-document">
      <Link className="policy-back" href="/policies"><ArrowLeft aria-hidden /> All policies</Link>
      <h1>{title}</h1>
      <p className="policy-date">Last updated <time dateTime={policyUpdated}>{new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(policyUpdated))}</time></p>
      <div className="policy-prose">{children}</div>
    </article>
  );
}
