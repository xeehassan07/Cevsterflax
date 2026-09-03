import { cn } from "@/lib/cn";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

/** Eyebrow + H2 + optional lead paragraph. */
export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      <p className="text-small font-semibold uppercase tracking-[0.22em] text-brand">
        {eyebrow}
      </p>
      <h2 className="max-w-3xl text-h2 text-ink text-balance">{title}</h2>
      {description ? (
        <p
          className={cn(
            "max-w-2xl text-body text-ink-muted",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
