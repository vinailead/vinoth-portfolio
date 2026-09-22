import type { Metadata } from "next";
import { DM_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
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
    <html lang="en" className={`${dmSans.variable} ${plexMono.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
