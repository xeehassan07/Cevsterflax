"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronDown, Search } from "lucide-react";
import { countries, type Country } from "@/lib/countries";
import { cn } from "@/lib/cn";

// Flag images render reliably everywhere (emoji flags show as letters on
// Windows). Same source as the Zephgain reference site.
const flagSrc = (iso: string) =>
  `https://flagcdn.com/w20/${iso.toLowerCase()}.png`;

// Pinned to the top of the list with a divider, like intl-tel-input's
// preferred countries on the Zephgain reference site.
const PREFERRED = ["US", "GB"];

// Gap between the trigger and the dropdown, and a conservative dropdown
// height (search bar + scrollable list) used for the flip-up calculation.
const GAP = 6;
const DROP_H = 340;

type CountryPickerProps = {
  /** ISO code of the selected country. */
  iso: string;
  /** Called with the full country when the visitor picks one. */
  onSelect: (country: Country) => void;
  /** Mirrors the phone field's error state onto the trigger border. */
  invalid?: boolean;
};

/**
 * Phone country selector - [ 🇺🇸 +1 ▾ ] trigger that opens a searchable
 * country list (flag + name + dial code).
 *
 * The list renders in a portal with position:fixed so it is never clipped by
 * an ancestor's overflow (the hero section clips on small screens) and always
 * paints above later page content. It flips upward when there is not enough
 * room below the trigger.
 */
export default function CountryPicker({
  iso,
  onSelect,
  invalid,
}: CountryPickerProps) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [pos, setPos] = useState<{ top: number; left: number; width: number } | null>(
    null,
  );
  const rootRef = useRef<HTMLDivElement | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const dropRef = useRef<HTMLDivElement | null>(null);
  const searchRef = useRef<HTMLInputElement | null>(null);

  const sel = countries.find((c) => c.iso === iso) ?? countries[0];

  // Close on outside click (the list lives in a portal on <body>, so both the
  // trigger and the portal content count as "inside") or on Escape.
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      const t = e.target as Node;
      const inside =
        (rootRef.current && rootRef.current.contains(t)) ||
        (dropRef.current && dropRef.current.contains(t));
      if (!inside) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Anchor the dropdown to the trigger with viewport coordinates. Runs on
  // open and re-anchors on scroll/resize so the list always stays attached
  // to the field and inside the viewport.
  useEffect(() => {
    if (!open) {
      setPos(null);
      return;
    }
    const place = () => {
      const btn = btnRef.current;
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const width = Math.min(320, vw - 40);
      const spaceBelow = vh - r.bottom - GAP;
      // Flip upward when the list would overflow the bottom of the viewport.
      const up = spaceBelow < DROP_H && r.top > spaceBelow;
      const top = up
        ? Math.max(8, r.top - GAP - DROP_H)
        : Math.min(r.bottom + GAP, Math.max(8, vh - DROP_H - 8));
      const left = Math.min(Math.max(8, r.left), vw - width - 8);
      setPos((prev) =>
        prev && prev.top === top && prev.left === left && prev.width === width
          ? prev
          : { top, left, width },
      );
    };
    place();
    requestAnimationFrame(() => searchRef.current?.focus());
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open]);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return countries;
    return countries.filter(
      (c) =>
        c.name.toLowerCase().includes(s) ||
        c.iso.toLowerCase().includes(s) ||
        String(c.dial).includes(s.replace("+", "")),
    );
  }, [q]);

  // Preferred countries pinned on top (in declared order) - hidden while searching.
  const preferred = useMemo(
    () =>
      q.trim()
        ? []
        : PREFERRED.map((code) => countries.find((c) => c.iso === code)).filter(
            (c): c is Country => Boolean(c),
          ),
    [q],
  );

  const select = (c: Country) => {
    onSelect(c);
    setOpen(false);
    setQ("");
  };

  const onSearchKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && filtered.length) select(filtered[0]);
  };

  const row = (c: Country, preferred: boolean) => (
    <li
      key={c.iso}
      role="option"
      aria-selected={c.iso === iso}
      onClick={() => select(c)}
      className={cn(
        "flex cursor-pointer items-center gap-2.5 rounded-control px-2.5 py-2 text-small text-ink",
        "transition-colors hover:bg-surface-2",
        c.iso === iso && "bg-surface-2",
        preferred && "font-medium",
      )}
    >
      <img
        src={flagSrc(c.iso)}
        alt=""
        width={20}
        height={15}
        className="h-[15px] w-5 shrink-0 rounded-[2px] object-contain"
      />
      <span className="min-w-0 flex-1 truncate">{c.name}</span>
      <span className="font-semibold text-ink-muted">+{c.dial}</span>
    </li>
  );

  const drop =
    open && pos
      ? createPortal(
          <div
            ref={dropRef}
            className="fixed z-[70] flex flex-col overflow-hidden rounded-card border border-line bg-surface shadow-card-lg"
            style={{
              top: pos.top,
              left: pos.left,
              width: pos.width,
              maxHeight: Math.max(120, window.innerHeight - pos.top - 8),
            }}
          >
            {/* Search */}
            <div className="flex items-center gap-2 border-b border-line px-3 py-2.5">
              <Search className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden />
              <input
                ref={searchRef}
                type="search"
                placeholder="Search"
                role="combobox"
                aria-expanded={open}
                aria-label="Search countries"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={onSearchKey}
                className="h-6 w-full min-w-0 bg-transparent text-small text-ink outline-none placeholder:text-ink-faint"
              />
            </div>

            {/* List */}
            <ul
              role="listbox"
              aria-label="List of countries"
              className="max-h-[264px] list-none overflow-y-auto p-1.5"
            >
              {preferred.map((c) => row(c, true))}
              {preferred.length > 0 && (
                <li
                  role="separator"
                  aria-disabled="true"
                  className="mx-2 my-1 h-px bg-line"
                />
              )}
              {filtered.map((c) => row(c, false))}
              {filtered.length === 0 && (
                <li className="flex justify-center py-2 text-small text-ink-faint">
                  No results found
                </li>
              )}
            </ul>
          </div>,
          document.body,
        )
      : null;

  return (
    <div
      ref={rootRef}
      className={cn(
        "flex shrink-0 items-center rounded-control border bg-base/60 transition-colors focus-within:border-brand",
        invalid ? "border-danger/70" : "border-line",
      )}
    >
      <button
        type="button"
        ref={btnRef}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={`Selected country ${sel.name} (+${sel.dial})`}
        className="flex h-12 items-center gap-2 rounded-control px-2.5 transition-colors hover:bg-brand/5"
      >
        <img
          src={flagSrc(sel.iso)}
          alt={sel.name}
          width={20}
          height={15}
          className="h-[15px] w-5 shrink-0 rounded-[2px] object-contain"
        />
        <span className="text-body font-semibold text-ink">+{sel.dial}</span>
        <ChevronDown
          className={cn(
            "h-4 w-4 text-ink-muted transition-transform duration-300",
            open && "rotate-180 text-brand",
          )}
          aria-hidden
        />
      </button>
      {drop}
    </div>
  );
}
