import type { Metadata } from "next";
import { PolicyDocument } from "@/components/PolicyDocument";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How JCoNet LTD uses personal information and how to exercise your privacy rights.",
  alternates: { canonical: "/policies/privacy" },
};

export default function PrivacyPage() {
  return (
    <PolicyDocument title="Privacy policy">
      <section><h2>1. Who is responsible for your data?</h2>
        <p>JCoNet LTD (company number {site.companyNumber}) is the controller of personal information we collect for our own purposes. Our registered office is {site.registeredOffice}. For privacy enquiries, email <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>.</p>
        <p>This notice covers jconet.co.uk and common processing across services we operate. Product-specific notices provide further detail on processing for those products. In services configured by third parties, such as a community administrator, the third party may have separate responsibilities for the information they choose to collect or use.</p>
      </section>
      <section><h2>2. Information we handle</h2>
        <ul>
          <li><strong>Website visits:</strong> technical request information, such as IP address, browser, request time and security or error logs, as needed to deliver and protect the website.</li>
          <li><strong>Accounts and support:</strong> where you sign in or contact us, your account identifier, name, email, profile information, session data, verification status and the information you choose to send us.</li>
          <li><strong>Purchases:</strong> billing contact details, transaction identifiers, purchased items, payment and refund status. Payment details entered at Stripe Checkout are handled by Stripe; our services use the associated order and payment records to deliver purchases.</li>
          <li><strong>Connected products:</strong> Cleo uses linked Discord and Twitch account information, guild permissions and configuration or activity necessary to provide community features. Snake stores account-linked scores, game-run information, bought items and public leaderboard usernames. CodStats handles account and saved progress information when those features are used.</li>
        </ul>
        <p>Some information comes from linked identity providers or payment services when you use them. Information needed for a particular feature or order must be supplied to use that feature or complete the order. You can browse the public JCoNet homepage without an account.</p>
      </section>
      <section><h2>3. Why we use it</h2>
        <ul>
          <li><strong>Contract:</strong> operate your account, provide requested services, process purchases, manage entitlements and support transactions.</li>
          <li><strong>Legitimate interests:</strong> keep services reliable and secure, prevent abuse and fraud, investigate errors and respond to ordinary enquiries. We balance these interests with your rights.</li>
          <li><strong>Legal obligation:</strong> maintain required financial records, respond to valid legal requests and meet applicable legal duties.</li>
          <li><strong>Consent:</strong> where a feature relies on consent, use information for that specific purpose. You can withdraw consent without affecting processing that was lawful before withdrawal.</li>
        </ul>
      </section>
      <section><h2>4. Who receives information</h2>
        <p>We use service providers to operate our services. These include Vercel for website hosting, Neon for database and realtime services, Convex for Cleo’s backend, Clerk for connected product sign-in, Stripe for payments, and email providers for correspondence. When you connect Discord or Twitch, we exchange the information needed for the features you choose.</p>
        <p>We may disclose information to professional advisers, payment and fraud prevention services, or competent authorities where necessary and lawful. Public community or leaderboard features may display the information required for those features. External sites have their own privacy notices.</p>
      </section>
      <section><h2>5. International transfers</h2>
        <p>Our providers may process information outside the UK. Where UK data protection law requires safeguards for a transfer, we use an applicable adequacy decision or appropriate contractual safeguards, such as the UK International Data Transfer Agreement or Addendum. Contact us for details of safeguards relevant to your information.</p>
      </section>
      <section><h2>6. Retention</h2>
        <p>We retain account and service information for as long as needed to provide the service and deal with account closure, support, security or disputes. We retain transaction records for applicable accounting and legal obligations. Technical logs, session records and verification data are retained only as needed for their operational purposes. Where a product has a specific retention period, its notice or settings explain it. When information is no longer required, we delete or anonymise it where appropriate.</p>
      </section>
      <section><h2>7. Cookies and browser storage</h2>
        <p>The JCoNet website stores your light or dark theme preference in local storage. When authentication is used, session cookies help keep you signed in and protect your account. Connected products and payment pages may use their own cookies, as explained by their privacy notices. You can clear browser storage or cookies; you may need to sign in again or reselect preferences.</p>
        <p>Where optional analytics or marketing technologies require consent, we will ask before using them.</p>
      </section>
      <section><h2>8. Your rights and choices</h2>
        <p>Depending on the circumstances, you can request access to, correction or deletion of your data; restrict or object to processing; receive portable copies; or withdraw consent. In particular, you have the right to object to processing based on legitimate interests and to direct marketing. Email <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> to exercise these rights. We may ask for proportionate information to verify your identity; never send us passwords, sign-in codes or card details.</p>
        <p>You can also complain to the <a href="https://ico.org.uk/make-a-complaint/">Information Commissioner’s Office (ICO)</a>. We would appreciate the opportunity to address your concern first, but you do not have to contact us before complaining.</p>
      </section>
      <section><h2>9. Children and security</h2>
        <p>We ask users to meet any applicable platform or product age rules. If you believe a child’s information has been provided inappropriately, please contact us. We use reasonable technical and organisational safeguards to protect personal information. No online service can guarantee absolute security.</p>
      </section>
      <section><h2>10. Changes to this notice</h2>
        <p>We update this notice when our processing changes. The date at the top tells you when it was last revised. We will provide additional notice where required by law.</p>
      </section>
    </PolicyDocument>
  );
}
