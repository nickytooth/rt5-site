import type { Metadata } from "next";
import { Manrope, Onest, Oswald } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
  display: "swap",
});

const onest = Onest({
  subsets: ["latin", "cyrillic"],
  variable: "--font-onest",
  display: "swap",
});

// Heavy grotesque for oversized editorial impact type (hero statement).
const oswald = Oswald({
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

/**
 * Where the site is actually served from. Link previews load the share image
 * from this address, so it has to be one that answers directly (rt5varna.com
 * only redirects to the home page for now).
 *
 * Read at build time, in this order:
 *  1. SITE_URL, set by hand, e.g. "https://rt5varna.com" once the domain
 *     points at the site itself
 *  2. the public domain Railway gives the service
 *  3. the Vercel address
 */
const SITE_URL =
  process.env.SITE_URL ??
  (process.env.RAILWAY_PUBLIC_DOMAIN
    ? `https://${process.env.RAILWAY_PUBLIC_DOMAIN}`
    : "https://rt5-varna.vercel.app");

const tagline = "Приятелство и добри дела във Варна от 2014 г.";

// The picture messengers and social networks show when the link is shared.
const shareImage = {
  url: "/brand/og.png",
  width: 1200,
  height: 630,
  alt: "Round Table 5 Varna",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Round Table 5 Varna",
    template: "%s · Round Table 5 Varna",
  },
  description:
    "Round Table 5 Varna: клуб на амбициозни млади мъже, които градят приятелства и правят добро за Варна.",
  icons: { icon: "/brand/logo-300.png", apple: "/brand/apple-icon.png" },
  openGraph: {
    title: "Round Table 5 Varna",
    description: tagline,
    type: "website",
    siteName: "Round Table 5 Varna",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Round Table 5 Varna",
    description: tagline,
    images: [shareImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="bg"
      className={`${manrope.variable} ${onest.variable} ${oswald.variable}`}
    >
      <body className="flex min-h-[100dvh] flex-col">{children}</body>
    </html>
  );
}
