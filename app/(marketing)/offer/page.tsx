import type { Metadata } from "next";
import { offerPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import LeadForm from "@/components/sections/LeadForm";
import { Reveal } from "@/components/ui/Reveal";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = pageMetadata({
  path: "/offer",
  title: "Offer | Cevsterflax",
  description: offerPage.subtitle,
});

export default function OfferPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{
          backgroundImage:
            "radial-gradient(70% 90% at 18% 0%, rgba(255,255,255,0.12), transparent 60%), linear-gradient(135deg, #013F9F 0%, #0A4FC4 55%, #1D6BE0 100%)",
        }}
      >
        <Container className="relative">
          <div className="flex flex-col items-start gap-5 py-10 text-left md:py-14">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-small font-semibold uppercase tracking-[0.18em] text-white">
                {offerPage.eyebrow}
              </span>
            </Reveal>
            <Reveal>
              <h1 className="max-w-3xl text-display text-white text-balance">
                {offerPage.title}
              </h1>
            </Reveal>
            <Reveal>
              <p className="max-w-2xl text-body text-white/85">{offerPage.subtitle}</p>
            </Reveal>
            <Reveal>
              <Button href="#offer-form" variant="secondary" size="lg">
                {offerPage.form.button}
              </Button>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Body */}
      <section className="border-b border-line bg-base">
        <Container>
          <div className="flex flex-col gap-12 py-16 md:py-20">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
              <div className="flex flex-col gap-6">
                <Reveal>
                  <Card className="p-6 md:p-8">
                    <h2 className="mb-5 text-h3 text-ink">{offerPage.plan.title}</h2>
                    <ul className="flex flex-col gap-3">
                      {offerPage.plan.points.map((point) => (
                        <li key={point} className="flex items-center gap-2.5">
                          <CheckCircle2
                            className="h-5 w-5 shrink-0 text-brand"
                            aria-hidden
                          />
                          <span className="text-body text-ink">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </Reveal>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {offerPage.details.map((detail, i) => (
                    <Reveal key={detail.label} delay={i * 0.05}>
                      <div className="flex h-full flex-col gap-1.5 rounded-card border border-line bg-surface p-5">
                        <h3 className="text-small font-semibold uppercase tracking-[0.14em] text-ink-muted">
                          {detail.label}
                        </h3>
                        <p className="text-body text-ink">{detail.value}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>

              <Reveal delay={0.1}>
                <div id="offer-form" className="scroll-mt-24">
                  <LeadForm source="offer" />
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
