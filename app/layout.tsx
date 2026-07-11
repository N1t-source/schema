import type { Metadata } from "next";
import { Fira_Code, Fira_Sans } from "next/font/google";
import "./globals.css";

const firaCode = Fira_Code({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const firaSans = Fira_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://voyage-founder-atlas.vercel.app"),
  title: {
    default: "VOYAGE Founder Atlas",
    template: "%s · VOYAGE Founder Atlas",
  },
  description:
    "Product architecture, database evolution, founder skills, company formation, funding, and governance—connected.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  openGraph: {
    title: "VOYAGE Founder Atlas",
    description: "The operating blueprint behind Journey ahead.",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "VOYAGE Founder Atlas compass over a midnight horizon" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "VOYAGE Founder Atlas",
    description: "The operating blueprint behind Journey ahead.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${firaCode.variable} ${firaSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
