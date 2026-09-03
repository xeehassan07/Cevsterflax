import { funding } from "@/lib/content";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import PaymentBadges from "@/components/ui/PaymentBadges";
import { Reveal } from "@/components/ui/Reveal";

export default function Funding() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-dots opacity-50"
        aria-hidden
      />
      <Container className="relative">
        <div className="flex flex-col gap-12 py-12 md:py-16">
          <Reveal>
            <SectionHeader
              eyebrow={funding.eyebrow}
              title={funding.h2}
              description={funding.body}
            />
          </Reveal>

          <Reveal delay={0.1}>
            <Card className="px-6 py-8 md:px-10">
              <p className="mb-6 text-center text-small font-semibold uppercase tracking-[0.22em] text-ink-muted">
                {funding.label}
              </p>
              <div className="flex justify-center">
                <PaymentBadges compact={false} size={64} />
              </div>
            </Card>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
