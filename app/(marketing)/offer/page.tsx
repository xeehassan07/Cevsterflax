import type { Metadata } from "next";
import { offerPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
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
    <section className="border-b border-line bg-base">
      <Container>
        <div className="flex flex-col gap-12 py-16 md:py-20">
          <Reveal>
            <PageHeader
              eyebrow={offerPage.eyebrow}
              title={offerPage.title}
              description={offerPage.subtitle}
            />
          </Reveal>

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
              <LeadForm source="offer" />
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
