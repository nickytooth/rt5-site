"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun } from "@phosphor-icons/react";
import { locales, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/cn";

export function LocaleSwitcher({
  locale,
  light = false,
}: {
  locale: Locale;
  light?: boolean;
}) {
  const pathname = usePathname();

  function pathFor(target: Locale): string {
    const parts = (pathname || `/${locale}`).split("/");
    parts[1] = target;
    const joined = parts.join("/");
    return joined.endsWith("/") ? joined : `${joined}/`;
  }

  return (
    <div className="flex items-center gap-0.5 text-[0.8rem] font-semibold">
      {locales.map((l, i) => (
        <span key={l} className="flex items-center gap-0.5">
          {i > 0 && <span className={light ? "text-white/40" : "text-faint"}>/</span>}
          <Link
            href={pathFor(l)}
            aria-current={l === locale ? "true" : undefined}
            className={cn(
              "flex min-h-11 min-w-11 items-center justify-center rounded px-1.5 uppercase transition-colors [transition-timing-function:var(--ease-out)]",
              l === locale
                ? light
                  ? "text-white"
                  : "text-gold-deep"
                : light
                  ? "text-white/60 hover:text-white"
                  : "text-muted hover:text-ink",
            )}
          >
            {l}
          </Link>
        </span>
      ))}
    </div>
  );
}

export function ThemeToggle({ label, light = false }: { label: string; light?: boolean }) {
  const [theme, setTheme] = useState<"light" | "dark" | null>(null);

  useEffect(() => {
    const stored = (typeof localStorage !== "undefined" &&
      localStorage.getItem("rt5-theme")) as "light" | "dark" | null;
    if (stored === "light" || stored === "dark") {
      setTheme(stored);
    } else {
      setTheme(
        window.matchMedia("(prefers-color-scheme: light)").matches
          ? "light"
          : "dark",
      );
    }
  }, []);

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("rt5-theme", next);
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={cn(
        "grid h-9 w-9 place-items-center rounded-full border transition-[transform,border-color] duration-150 [transition-timing-function:var(--ease-out)] active:scale-95",
        light
          ? "border-white/30 text-white hover:border-white/70"
          : "border-line-strong text-ink hover:border-gold/60",
      )}
    >
      {theme === "light" ? (
        <Moon size={17} weight="bold" />
      ) : (
        <Sun size={17} weight="bold" />
      )}
    </button>
  );
}
