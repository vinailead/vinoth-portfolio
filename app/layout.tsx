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
  title: "Vinoth Nataraj — AI Consultant, Architect & Builder",
  description:
    "Workflow assessments, AI solution architecture, and production builds grounded in reusable frontier LLM and open-source engineering frameworks.",
  metadataBase: new URL("https://vinothnataraj.com"),
  openGraph: {
    title: "Vinoth Nataraj — AI Consultant, Architect & Builder",
    description:
      "I help teams identify where AI actually pays off, choose the right architecture, and ship it to production.",
    url: "https://vinothnataraj.com",
    siteName: "Vinoth Nataraj",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${plexMono.variable}`}
    >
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
