import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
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
    images: [{ url: "/og.png", width: 1536, height: 1024, alt: "VOYAGE Founder Atlas compass over a midnight horizon" }],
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
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
