import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sanchara — Consent-first trip surveys for NATPAC",
  description:
    "Sanchara records origin, time, mode, destination, and companions after a traveller agrees to take part. Built for NATPAC transport planning.",
  metadataBase: new URL("https://sanchara.sreecharandesu.in"),
  keywords: [
    "Sanchara",
    "Trip survey",
    "NATPAC",
    "Mobility data",
    "Transport planning",
  ],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Sanchara — Consent-first trip surveys for NATPAC",
    description:
      "A phone survey that records trip chains with the traveller's consent, stores them offline, and syncs them for planners.",
    url: "https://sanchara.sreecharandesu.in",
    siteName: "Sanchara",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Sanchara project site preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanchara — Consent-first trip surveys",
    description:
      "Trip chains for NATPAC: origin, mode, destination, and companions, recorded only after consent.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
