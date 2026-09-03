import { hero } from "@/lib/content";
import { CheckCircle2 } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import LeadForm from "@/components/sections/LeadForm";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink">
      {/* Dark navy → brand-blue background */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0b0f19] via-[#0a1530] to-[#013f9f]"
        aria-hidden
      />
      {/* soft blue glow for depth */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 55% at 50% 0%, rgba(1,63,159,0.22), transparent 70%)",
        }}
        aria-hidden
      />

      <Container className="relative">
        <div className="grid grid-cols-1 gap-12 py-16 md:py-24 lg:grid-cols-12 lg:gap-10">
          {/* Copy + platform preview */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <Reveal>
              <div className="flex flex-col gap-5">
                <p className="text-small font-semibold uppercase tracking-[0.22em] text-[#8ab8ff]">
                  {hero.eyebrow}
                </p>
                <h1 className="text-display text-white text-balance">{hero.title}</h1>
                <p className="max-w-xl text-body text-white/70">{hero.subtitle}</p>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Button href={hero.cta.href} size="lg">
                    {hero.cta.label}
                  </Button>
                  {/* Mobile: collapse the form to a single scroll CTA */}
                  <Button
                    href="#final-cta"
                    variant="secondary"
                    size="lg"
                    className="md:hidden"
                  >
                    {hero.form.button}
                  </Button>
                </div>
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {hero.points.map((point) => (
                    <li key={point} className="flex items-center gap-2.5">
                      <CheckCircle2
                        className="h-5 w-5 shrink-0 text-[#8ab8ff]"
                        aria-hidden
                      />
                      <span className="text-body text-white/75">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Signup form (desktop) */}
          <div className="hidden lg:col-span-5 md:block">
            <Reveal delay={0.15}>
              <LeadForm source="hero" />
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
