"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { List, X } from "@phosphor-icons/react";
import { Logo } from "@/components/site/Logo";
import { LocaleSwitcher } from "@/components/site/Controls";
import { getUI } from "@/lib/content/ui";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/cn";

export function Nav({ locale }: { locale: Locale }) {
  const ui = getUI(locale);
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  useEffect(() => {
    let last = false;
    const onScroll = () => {
      const now = window.scrollY > 8;
      if (now !== last) {
        last = now;
        setScrolled(now);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu when the route changes.
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  // While the mobile menu is open: lock page scroll, close on Escape, and
  // close when the viewport grows into the desktop layout.
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (desktop.matches) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onChange);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onChange);
    };
  }, [open]);

  const p = `/${locale}`;
  const isHome = pathname === p || pathname === `${p}/`;
  const solid = !isHome || scrolled || open;

  const links = [
    { href: `${p}/about/`, label: ui.nav.about },
    { href: `${p}/members/`, label: ui.nav.members },
    { href: `${p}/projects/`, label: ui.nav.initiatives },
    { href: `${p}/club-41/`, label: ui.nav.club41 },
    { href: `${p}/events/`, label: ui.nav.events },
    { href: `${p}/contact/`, label: ui.nav.contact },
  ];

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 transition-[background-color,backdrop-filter] duration-300 [transition-timing-function:var(--ease-out)]",
          solid ? "bg-bg/85 backdrop-blur-md" : "bg-transparent",
        )}
      >
        <nav className="mx-auto flex h-[88px] max-w-[1200px] items-center justify-between gap-6 px-5 sm:px-8">
          <Link href={`${p}/`} aria-label="RT5 Varna" className="shrink-0">
            <Logo imgClassName="h-16 w-16" />
          </Link>

          <div className="flex items-center gap-8">
            <ul className="hidden items-center gap-7 lg:flex">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="font-hero text-[0.95rem] font-medium uppercase tracking-[0.06em] text-white/75 transition-colors duration-150 [transition-timing-function:var(--ease-out)] hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="hidden lg:block">
              <LocaleSwitcher locale={locale} light />
            </div>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? ui.common.close : ui.common.menu}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/30 text-white lg:hidden"
            >
              {open ? <X size={22} weight="bold" /> : <List size={22} weight="bold" />}
            </button>
          </div>
        </nav>
      </header>

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 top-[88px] bottom-0 z-30 overflow-y-auto bg-bg lg:hidden"
        >
          <ul className="mx-auto flex max-w-[1200px] flex-col gap-1 px-5 pb-6 sm:px-8">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 font-hero text-lg font-medium uppercase tracking-wide text-white hover:bg-surface"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="mt-3 px-3">
              <LocaleSwitcher locale={locale} light />
            </li>
          </ul>
        </div>
      )}
    </>
  );
}
