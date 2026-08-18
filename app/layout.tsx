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

export const metadata: Metadata = {
  metadataBase: new URL("https://rt5varna.com"),
  title: {
    default: "Round Table 5 Varna",
    template: "%s · Round Table 5 Varna",
  },
  description:
    "Round Table 5 Varna: клуб на амбициозни млади мъже, които градят приятелства и правят добро за Варна.",
  icons: { icon: "/brand/logo-300.png" },
  openGraph: {
    title: "Round Table 5 Varna",
    description: "Приятелство и добри дела във Варна от 2013 г.",
    type: "website",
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
