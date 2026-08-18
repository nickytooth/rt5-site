"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { defaultLocale } from "@/lib/i18n";

// Root path redirects to the default locale. A client redirect keeps this
// compatible with static export (no server-side redirects available).
export default function RootRedirect() {
  const router = useRouter();
  useEffect(() => {
    router.replace(`/${defaultLocale}/`);
  }, [router]);

  return (
    <main className="flex flex-1 items-center justify-center">
      <noscript>
        <meta httpEquiv="refresh" content={`0; url=/${defaultLocale}/`} />
      </noscript>
      <a href={`/${defaultLocale}/`} className="text-gold-deep underline">
        Round Table 5 Varna
      </a>
    </main>
  );
}
