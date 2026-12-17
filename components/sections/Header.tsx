"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/lib/content";
import { cn } from "@/lib/cn";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 transition-colors duration-300",
          scrolled
            ? "border-b border-line bg-base/85 backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <nav
          aria-label="Main"
          className="mx-auto flex h-16 w-full max-w-page items-center justify-between px-5 sm:px-8 lg:h-[72px] lg:px-6"
        >
        <a
          href={site.url}
          aria-label="Cevsterflax - home"
          className="rounded-control"
        >
          <Logo />
        </a>

        {/* Full nav from 992px up: below that the 7 links plus logo and CTA
            overflow the header and touch each other, so the burger menu takes
            over until there is real room. */}
        <ul className="hidden items-center gap-8 min-[992px]:flex">
          {nav.links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-small font-medium text-ink-muted transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden min-[992px]:block">
          <Button href={nav.cta.href}>{nav.cta.label}</Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="grid h-10 w-10 place-items-center rounded-control border border-line text-ink min-[992px]:hidden"
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden />
          ) : (
            <Menu className="h-5 w-5" aria-hidden />
          )}
        </button>
      </nav>
      </header>

      {/* Mobile full-screen overlay menu - rendered OUTSIDE the <header> so the
         header's backdrop-blur (applied when scrolled) cannot turn the header
         into the containing block for this fixed-position overlay. Inside the
         header, `inset-0` would resolve against the header strip, the overlay
         would lose its viewport-sized background, and the menu items would
         paint over the page text. */}
      <div
        id="mobile-menu"
        onClick={() => setOpen(false)}
        className={cn(
          "fixed inset-0 top-16 z-40 flex flex-col bg-base min-[992px]:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
          "transition-opacity duration-300",
        )}
      >
        <nav aria-label="Mobile" className="flex flex-1 flex-col px-5 pt-8">
          <ul className="flex flex-col divide-y divide-line">
            {nav.links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-4 text-h3 text-ink transition-colors hover:text-brand"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="border-t border-line p-5 pb-8">
          <Button href={nav.cta.href} size="lg" className="w-full">
            {nav.cta.label}
          </Button>
        </div>
      </div>
    </>
  );
}
