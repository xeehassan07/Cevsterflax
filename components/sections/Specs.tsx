import {
  BrainCircuit,
  CandlestickChart,
  CreditCard,
  Headphones,
  MonitorSmartphone,
  ShieldCheck,
  UserPlus,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { specs } from "@/lib/content";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

/* Icon per capability, matched to the row order in `specs.rows`. */
const ROW_ICONS = [
  BrainCircuit, // AI trading engine
  CreditCard, // Funding methods
  MonitorSmartphone, // Device access
  ShieldCheck, // Account security
  CandlestickChart, // Markets
  UserPlus, // Onboarding
  Headphones, // Support
] as const;

export default function Specs() {
  return (
    <section className="relative overflow-hidden border-y border-line bg-surface">
      <div
        className="pointer-events-none absolute inset-0 bg-dots opacity-40"
        aria-hidden
      />
      <Container className="relative">
        <div className="flex flex-col gap-12 py-16 md:py-24">
          <Reveal>
            <SectionHeader eyebrow={specs.eyebrow} title={specs.h2} />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {specs.rows.map((row, i) => {
                const Icon = ROW_ICONS[i] ?? BrainCircuit;
                const featured = i === 0;
                const wide = i === 0 || i === specs.rows.length - 1;
                return (
                  <div
                    key={row.item}
                    className={cn(
                      "group flex flex-col rounded-card border p-6 transition-all duration-300",
                      wide && "sm:col-span-2 lg:col-span-2",
                      featured
                        ? "border-brand bg-brand text-white shadow-glow"
                        : "border-line bg-surface hover:-translate-y-1 hover:border-line-strong hover:shadow-card",
                    )}
                  >
                    <span
                      className={cn(
                        "grid h-11 w-11 place-items-center rounded-xl transition-colors",
                        featured
                          ? "bg-white/15 text-white"
                          : "bg-brand/10 text-brand",
                      )}
                    >
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <p
                      className={cn(
                        "mt-4 text-body font-semibold",
                        featured ? "text-white" : "text-ink",
                      )}
                    >
                      {row.item}
                    </p>
                    <p
                      className={cn(
                        "mt-1.5 text-small",
                        featured ? "text-white/80" : "text-ink-muted",
                      )}
                    >
                      {row.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal className="text-center">
            <Button href={specs.contact.href} variant="secondary">
              {specs.contact.label}
            </Button>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
