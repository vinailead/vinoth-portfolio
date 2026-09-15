import type { Metadata } from "next";
import { Manrope, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
});

export const metadata: Metadata = {
  title: "Vinoth Nataraj — AI & Analytics Leader",
  description:
    "AI and analytics leadership plus hands-on builds — telecom call intelligence, CX automation, and lead intelligence, shipped since January 2026.",
  metadataBase: new URL("https://vinothnataraj.com"),
  openGraph: {
    title: "Vinoth Nataraj — AI & Analytics Leader",
    description:
      "AI and analytics leadership plus hands-on builds — shipped since January 2026.",
    url: "https://vinothnataraj.com",
    siteName: "Vinoth Nataraj",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${plexMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
