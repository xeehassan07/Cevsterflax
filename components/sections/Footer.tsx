import { footer, site, hero } from "@/lib/content";
import { ArrowUp, TriangleAlert } from "lucide-react";
import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <Container>
        <div className="flex flex-col gap-10 py-14 md:py-16">
          {/* Brand + link columns */}
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.6fr_repeat(3,1fr)]">
            <div className="flex flex-col items-start gap-4">
              <a
                href={site.url}
                aria-label="Cevsterflax - home"
                className="rounded-control"
              >
                <Logo />
              </a>
              <p className="max-w-xs text-small leading-relaxed text-ink-muted">
                {hero.subtitle}
              </p>
            </div>

            {footer.columns.map((column) => (
              <nav key={column.heading} aria-label={column.heading}>
                <p className="mb-4 text-small font-semibold uppercase tracking-[0.18em] text-ink">
                  {column.heading}
                </p>
                <ul className="flex flex-col gap-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-small text-ink-muted transition-colors hover:text-ink"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          {/* Risk disclosure */}
          <div className="rounded-card border border-line bg-surface-2 p-5 md:p-6">
            <p className="mb-2 flex items-center gap-2 text-small font-semibold uppercase tracking-[0.18em] text-ink-muted">
              <TriangleAlert className="h-4 w-4 shrink-0" aria-hidden />
              Risk disclosure
            </p>
            <p className="max-w-4xl text-small leading-relaxed text-ink-muted">
              {footer.disclaimer}
            </p>
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-small text-ink-faint">{footer.copyright}</p>
            <a
              href="#"
              className="inline-flex items-center gap-1.5 text-small text-ink-muted transition-colors hover:text-ink"
            >
              Back to top
              <ArrowUp className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
