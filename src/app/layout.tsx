import type { Metadata } from "next";
import "@fontsource-variable/manrope/index.css";
import "@/styles/globals.css";
import { ThemeProvider } from "@/components/providers/theme";

const title = "JCoNet LTD | CodStats and Cleo";
const description = "Independent UK software studio behind CodStats for Call of Duty players and Cleo for Discord communities.";

export const metadata: Metadata = {
  metadataBase: new URL("https://jconet.co.uk"),
  title, description,
  icons: { icon: "/jconet-avatar-dark.svg", apple: "/jconet-avatar-dark-1024.png" },
  manifest: "/site.webmanifest",
  alternates: { canonical: "/" },
  openGraph: {
    title, description, siteName: "JCoNet LTD", locale: "en_GB", type: "website", url: "/",
    images: [{ url: "/jconet-avatar-dark-1024.png", width: 1024, height: 1024, alt: "JCoNet LTD" }],
  },
  twitter: { card: "summary", site: "@JCoNetLTD", title, description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
