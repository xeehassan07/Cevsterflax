import { payments } from "@/lib/content";
import { cn } from "@/lib/cn";

type PaymentBadgesProps = {
  compact?: boolean;
  /** Rendered max-height in px; overrides the compact default. */
  size?: number;
  className?: string;
  eager?: boolean;
};

/** Payment method + SSL badges (image alts are verbatim SEO copy). */
export default function PaymentBadges({
  compact = true,
  size,
  className,
  eager = false,
}: PaymentBadgesProps) {
  const h = size ?? (compact ? 34 : 44);
  return (
    <ul
      className={cn(
        "flex flex-wrap items-center gap-2",
        compact ? "gap-x-2 gap-y-2" : "gap-x-3 gap-y-3",
        className,
      )}
    >
      {payments.map((p) => {
        const isSsl = p.src.includes("ssl-secured");
        const hPx = isSsl ? Math.round(h * 0.82) : h;
        return (
          <li key={p.src}>
            <img
              src={p.src}
              alt={p.alt}
              width={hPx}
              height={hPx}
              loading={eager ? "eager" : "lazy"}
              decoding="async"
              className="h-auto w-auto object-contain"
              style={{ maxHeight: hPx }}
            />
          </li>
        );
      })}
    </ul>
  );
}
