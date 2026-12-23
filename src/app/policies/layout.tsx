import Image from "next/image";
import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SiteFooter } from "@/components/SiteFooter";

export default function PoliciesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="shell masthead">
        <Link href="/" className="brand">
          <Image className="dark:hidden" src="/jconet-lockup-horizontal-primary.svg" width={201} height={26} alt="JCoNet LTD" />
          <Image className="hidden dark:block" src="/jconet-lockup-horizontal-white-blue.svg" width={201} height={26} alt="JCoNet LTD" />
        </Link>
        <div className="actions">
          <ThemeToggle />
          <Link className="policy-home" href="/">Home</Link>
        </div>
      </header>
      <main id="main" className="shell policy-main">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
