import Link from "next/link";
import { FacebookLogo, EnvelopeSimple, MapPin } from "@phosphor-icons/react/dist/ssr";
import { Logo } from "@/components/site/Logo";
import { Container } from "@/components/ui/Container";
import { getUI } from "@/lib/content/ui";
import { contact, network } from "@/lib/content/data";
import { pick, type Locale } from "@/lib/i18n";

export function Footer({ locale }: { locale: Locale }) {
  const ui = getUI(locale);
  const p = `/${locale}`;

  const explore = [
    { href: `${p}/members/`, label: ui.nav.members },
    { href: `${p}/projects/`, label: ui.nav.initiatives },
    { href: `${p}/club-41/`, label: ui.nav.club41 },
    { href: `${p}/events/`, label: ui.nav.events },
    { href: `${p}/contact/`, label: ui.nav.contact },
  ];

  return (
    <footer className="mt-auto border-t border-line bg-surface">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr] md:gap-8">
          <div>
            <Logo withText imgClassName="h-14 w-14" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {ui.footer.tagline}
            </p>
          </div>

          <nav aria-label={ui.footer.explore}>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-faint">
              {ui.footer.explore}
            </h2>
            <ul className="mt-2 flex flex-col text-sm">
              {explore.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="inline-flex min-h-11 items-center py-1.5 text-muted transition-colors hover:text-ink"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-faint">
              {ui.footer.connect}
            </h2>
            <ul className="mt-2 flex flex-col text-sm text-muted">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex min-h-11 items-center gap-2 break-all py-1.5 transition-colors hover:text-ink"
                >
                  <EnvelopeSimple size={16} className="shrink-0" /> {contact.email}
                </a>
              </li>
              <li>
                <a
                  href={contact.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 break-words py-1.5 transition-colors hover:text-ink"
                >
                  <FacebookLogo size={16} className="shrink-0" /> facebook.com/rt5varna
                </a>
              </li>
              <li className="inline-flex min-h-11 items-center gap-2 py-1.5">
                <MapPin size={16} className="shrink-0" /> {pick(contact.city, locale)}
              </li>
            </ul>

            <h2 className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-faint">
              {ui.footer.network}
            </h2>
            <ul className="mt-2 flex flex-col text-sm text-muted">
              {network.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center py-1.5 transition-colors hover:text-ink"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 text-xs text-faint sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {ui.footer.builtWith}. {ui.footer.rights}
          </p>
          <p>Adopt · Adapt · Improve</p>
        </div>
      </Container>
    </footer>
  );
}
