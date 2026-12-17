import { steps } from "@/lib/content";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export default function GettingStarted() {
  return (
    <section id="how-it-works" className="relative overflow-hidden border-y border-line bg-surface">
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-40" aria-hidden />
      <Container className="relative">
        <div className="flex flex-col gap-12 py-16 md:py-24">
          <Reveal>
            <SectionHeader
              eyebrow={steps.eyebrow}
              title={steps.h2}
              description={steps.body}
            />
          </Reveal>

          <Reveal>
            <div className="relative">
              {/* continuous connector line (desktop) behind the badges */}
              <div
                className="absolute left-0 right-0 top-[22px] hidden h-px bg-line md:block"
                aria-hidden
              />
              <ol className="grid list-none grid-cols-1 gap-8 md:grid-cols-5 md:gap-6">
                {steps.items.map((step, i) => (
                  <li
                    key={step.title}
                    className="relative flex gap-4 md:flex-col md:items-center md:gap-5"
                  >
                    <div className="flex flex-col items-center">
                      <span className="z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-brand/30 bg-surface-2 text-small font-semibold text-brand">
                        {i + 1}
                      </span>
                      {i < steps.items.length - 1 ? (
                        <span
                          className="mt-3 min-h-8 w-px flex-1 bg-line md:hidden"
                          aria-hidden
                        />
                      ) : null}
                    </div>
                    <div className="pb-8 md:pb-0 md:text-center">
                      <h3 className="text-h3 text-ink">{step.title}</h3>
                      <p className="mt-2 text-body text-ink-muted">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal className="text-center">
            <Button
              href={steps.cta.href}
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              {steps.cta.label}
            </Button>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
