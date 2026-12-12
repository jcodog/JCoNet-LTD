import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Products } from "@/components/LandingPage/Products";
import { Signal } from "@/components/LandingPage/Signal";
import { site, socialImage } from "@/lib/site";

const email = "customer_support@jconet.co.uk";
const title = `${site.name} | CodStats and Cleo`;

export const metadata: Metadata = {
  title: { absolute: title },
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    locale: "en_GB",
    images: [{ ...socialImage, secureUrl: socialImage.url }],
    title,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    site: "@JCoNetLTD",
    images: [socialImage],
    title,
    description: site.description,
  },
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  alternateName: "JCoNet",
  url: site.url,
  description: site.description,
  logo: `${site.url}/jconet-avatar-dark-1024.png`,
  email,
  sameAs: [site.twitch, site.x],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }}
      />
      <a className="skip" href="#main">Skip to content</a>
      <header className="shell masthead">
        <Link href="/" className="brand">
          <Image className="dark:hidden" src="/jconet-lockup-horizontal-primary.svg" width={201} height={26} alt="JCoNet LTD" />
          <Image className="hidden dark:block" src="/jconet-lockup-horizontal-white-blue.svg" width={201} height={26} alt="JCoNet LTD" />
        </Link>
        <nav aria-label="Main">
          <a href="#products">Products</a>
          <a href="#community">Community</a>
        </nav>
        <div className="actions">
          <ThemeToggle />
          <Button asChild variant="outline">
            <a href={`mailto:${email}`}>Get in touch <ArrowUpRight data-icon="inline-end" aria-hidden /></a>
          </Button>
        </div>
      </header>
      <main id="main">
        <section className="hero" aria-labelledby="intro">
          <Signal />
          <div className="shell intro">
            <div>
              <h1 id="intro">Tools for gamers<br />and <span>communities.</span></h1>
              <p>We’re JCoNet, the UK studio behind CodStats for Call of Duty players and Cleo for Discord servers.</p>
              <Button asChild size="lg">
                <a href="#products">Explore our products <ArrowDown data-icon="inline-end" aria-hidden /></a>
              </Button>
            </div>
            <Image className="monogram dark:hidden" src="/jconet-symbol-primary.svg" alt="" width={744} height={288} />
            <Image className="monogram hidden dark:block" src="/jconet-symbol-white-blue.svg" alt="" width={744} height={288} priority />
          </div>
        </section>
        <section className="shell catalogue" id="products" aria-labelledby="products-title">
          <h2 id="products-title">Our products</h2>
          <Products url={process.env.NEON_REALTIME_URL} />
        </section>
        <section className="shell community" id="community" aria-labelledby="community-title">
          <div>
            <h2 id="community-title">Join the community</h2>
            <p>Catch a camo grind on Twitch or follow along on X for product news.</p>
          </div>
          <div className="networks">
            <a href={site.twitch}>
              <svg aria-hidden viewBox="0 0 24 24"><path d="M4 1 1 5v15h6v3h3l3-3h5l5-5V1H4zm17 13-4 4h-5l-3 3v-3H5V3h16v11zM11 6h2v6h-2zm5 0h2v6h-2z"/></svg>
              Twitch <ArrowUpRight aria-hidden />
            </a>
            <a href={site.x}>
              <svg aria-hidden viewBox="0 0 24 24"><path d="M18.9 2H22l-7.5 8.6L23 22h-6.7l-5.2-6.9L5 22H2l7.7-8.8L1.5 2h6.9l4.7 6.3L18.9 2ZM17.3 20h1.9L7.4 3.9h-2L17.3 20Z"/></svg>
              X (Twitter) <ArrowUpRight aria-hidden />
            </a>
          </div>
        </section>
      </main>
      <footer className="shell">
        <span>© {new Date().getFullYear()} JCoNet LTD</span>
        <a href={`mailto:${email}`}><Mail aria-hidden />{email}</a>
      </footer>
    </>
  );
}
