import type { Metadata } from "next";
import Link from "next/link";
import { PolicyDocument } from "@/components/PolicyDocument";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Refund policy",
  description: "JCoNet LTD's policy for cancellations, digital content, subscriptions and refunds.",
  alternates: { canonical: "/policies/refund" },
};

export default function RefundPage() {
  return (
    <PolicyDocument title="Refund policy">
      <section><h2>1. Our approach</h2>
        <p>We want you to receive what you paid for. This policy applies to purchases made directly from JCoNet LTD, including digital cosmetics and maps in our games and paid software or subscriptions when offered. It does not affect your statutory rights. For a purchase from another seller, use the seller and contact details on your receipt; its policy applies alongside your legal rights.</p>
      </section>
      <section><h2>2. Digital content and the 14-day cancellation period</h2>
        <p>UK consumers generally have 14 days from entering an online digital content or service contract to cancel without giving a reason. For digital content supplied immediately, such as a game skin, you only lose that cancellation right when supply starts if you expressly agreed to immediate supply, acknowledged that this would end your cancellation right, and received the required confirmation. Merely unlocking or using an item does not automatically remove your legal rights.</p>
        <p>If you have validly waived the cancellation right for supplied digital content, we may refuse a change-of-mind refund. We still consider duplicate payments, delivery problems and other exceptional circumstances. Faulty or misdescribed content remains subject to your statutory remedies in all cases.</p>
      </section>
      <section><h2>3. Subscriptions and services</h2>
        <p>Where a service renews automatically, cancelling prevents future renewals. Access ordinarily continues until the end of the period you have paid for, as stated when you subscribe. A cancellation does not ordinarily refund an already supplied period, unless your legal rights or the terms of the offer provide otherwise.</p>
        <p>If you cancel during a legal cooling-off period after expressly requesting that a paid service begin, you may be charged a proportionate amount for the service already supplied, where permitted by law. If a plan or service is not delivered as agreed, we will assess the available remedies.</p>
      </section>
      <section><h2>4. Issues with purchases</h2>
        <p>Contact us if an item is missing, faulty, not as described, bought twice or charged incorrectly. Where applicable, we will put the issue right by providing the content, repairing or replacing it, or offering an appropriate price reduction or refund. Discounts and promotional prices do not reduce your statutory rights.</p>
      </section>
      <section><h2>5. Physical goods</h2>
        <p>For any physical goods sold directly by us online, consumers generally have 14 days from delivery to notify us of cancellation and a further 14 days to return the goods. We refund the eligible price and standard delivery charge within the time required by law. Lawful exceptions, such as genuinely personalised goods, may apply. If goods are faulty or not as described, your statutory rights still apply. Where another merchant sells or fulfils goods, follow the merchant’s instructions on your order confirmation.</p>
      </section>
      <section><h2>6. How to cancel or request a refund</h2>
        <p>Email <a href={`mailto:${site.supportEmail}?subject=Refund%20request`}>{site.supportEmail}</a> with the product, purchase date, your account or order reference and a brief explanation of the issue. If you are exercising a statutory cancellation right, simply tell us clearly that you wish to cancel; you do not need to give a reason. Do not send full card details, passwords or authentication codes.</p>
        <p>For a subscription, use the cancellation method included with your plan, or contact us if that is unavailable.</p>
      </section>
      <section><h2>7. How refunds are paid</h2>
        <p>When a refund is due, we process it without undue delay and within applicable statutory deadlines. For eligible digital refunds, this is normally within 14 days of agreeing that you are entitled to the refund. We use the original payment method unless you expressly agree otherwise. Your bank or payment provider may take additional time to post it. We do not charge a fee for a statutory refund.</p>
        <p>For further information, read our <Link href="/policies/tos">terms of service</Link> and <Link href="/policies/privacy">privacy policy</Link>.</p>
      </section>
    </PolicyDocument>
  );
}
