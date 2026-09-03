import { CheckCircle2 } from "lucide-react";
import { finalCta, hero } from "@/lib/content";
import Container from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import LeadForm from "@/components/sections/LeadForm";

export default function FinalCta() {
  return (
    <section
      id="final-cta"
      className="relative scroll-mt-24 overflow-hidden border-y border-line bg-surface"
    >
      <div className="pointer-events-none absolute inset-0 glow-hero" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 bg-grid opacity-40"
        aria-hidden
      />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-12 py-16 md:py-24 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <div className="flex flex-col gap-5">
              <h2 className="text-h2 text-ink text-balance">{finalCta.h2}</h2>
              <p className="max-w-lg text-body text-ink-muted">{finalCta.body}</p>
              <ul className="flex flex-col gap-3">
                {hero.points.map((point) => (
                  <li key={point} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-brand" aria-hidden />
                    <span className="text-body text-ink">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <LeadForm source="cta_band" />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
