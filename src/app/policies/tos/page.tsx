import type { Metadata } from "next";
import Link from "next/link";
import { PolicyDocument } from "@/components/PolicyDocument";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of service",
  description: "Terms governing the use of JCoNet LTD websites, software, games and services.",
  alternates: { canonical: "/policies/tos" },
};

export default function TermsPage() {
  return (
    <PolicyDocument title="Terms of service">
      <section><h2>1. Who we are</h2>
        <p>JCoNet LTD is a company registered in England and Wales, company number {site.companyNumber}. We operate JCoNet websites and software, including Cleo, CodStats and Snake. Our registered office is {site.registeredOffice}. You can contact us at <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>.</p>
        <p>These terms apply to services supplied by us. Any product-specific terms shown before you use or buy a service also apply to that product. They do not reduce your legal rights.</p>
      </section>
      <section><h2>2. Using our services</h2>
        <p>Use our services lawfully and only within your authority. If you manage a community using our tools, you must have the relevant permissions and comply with the platform’s own rules. If a service requires you to meet an age requirement, you must do so. If you are not old enough to enter a contract independently, involve a parent or guardian before making purchases.</p>
        <p>Keep your account and credentials secure. Contact us promptly if you suspect unauthorised access. You must not use our services to harass others, impersonate someone, distribute malicious content, cheat, abuse other users’ data, bypass access or payment restrictions, or interfere with the availability or security of our services.</p>
      </section>
      <section><h2>3. Digital purchases and subscriptions</h2>
        <p>Free features remain free to access as described on the relevant product. Optional paid items and plans provide the features or digital content listed at checkout. Prices, currency, applicable taxes, the billing interval and payment terms are shown before purchase. Where a subscription renews automatically, you can cancel future renewals using the method stated at purchase or by contacting us.</p>
        <p>Unless expressly stated otherwise, game cosmetics, maps and other entitlements are a personal licence to use digital content in the relevant service. They are not transferable currency or a claim to cash. Our <Link href="/policies/refund">refund policy</Link> explains cancellation and remedies.</p>
      </section>
      <section><h2>4. Content and intellectual property</h2>
        <p>Our software, branding, designs and other original material belong to JCoNet LTD or our licensors. We grant you permission to use the service for its intended purpose. You may not sell, redistribute, or copy protected material without permission, except where the law permits it.</p>
        <p>You retain the rights you hold in content you submit. You give us the limited permission needed to process and display that content when providing the service. Third-party names, trademarks and content belong to their respective owners; their appearance does not imply endorsement.</p>
      </section>
      <section><h2>5. Availability and changes</h2>
        <p>We maintain and improve our services and may make changes for security, reliability, legal requirements or product development. We may suspend access where reasonably necessary to protect the service or others, or where these terms are materially breached. Where practicable we explain the reason and how to contact us. We will give appropriate notice of material changes to paid services and respect any cancellation or refund rights that apply.</p>
        <p>Services that integrate with third-party platforms depend on those platforms. We cannot guarantee uninterrupted availability, but will provide paid services with reasonable care and skill and honour applicable consumer protections.</p>
      </section>
      <section><h2>6. Liability and your rights</h2>
        <p>Nothing in these terms excludes or limits liability for death or personal injury caused by negligence, fraud, or any liability or consumer right that cannot lawfully be excluded. We are responsible for losses caused by our breach that are reasonably foreseeable. We are not responsible for losses that could not reasonably have been foreseen or for losses caused solely by events outside our reasonable control.</p>
      </section>
      <section><h2>7. Privacy, complaints and applicable law</h2>
        <p>Our <Link href="/policies/privacy">privacy policy</Link> explains how we handle personal information. For help or a complaint, contact <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>. These terms are governed by the laws of England and Wales, without limiting mandatory protections or access to courts in the country where you live.</p>
      </section>
    </PolicyDocument>
  );
}
