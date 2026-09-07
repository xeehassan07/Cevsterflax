import type { Metadata } from "next";
import { faqPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import FaqAccordion from "@/components/sections/FaqAccordion";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = pageMetadata({
  path: "/faq",
  title: "FAQ | Cevsterflax",
  description: faqPage.subtitle,
});

export default function FaqPage() {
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
                {faqPage.eyebrow}
              </span>
            </Reveal>
            <Reveal>
              <h1 className="text-h2 text-white">{faqPage.title}</h1>
            </Reveal>
            <Reveal>
              <p className="max-w-2xl text-body text-white/85">{faqPage.subtitle}</p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Body */}
      <section className="border-b border-line bg-base">
        <Container>
          <div className="flex flex-col gap-12 py-16 md:py-20">
            <Reveal delay={0.05} className="mx-auto w-full max-w-3xl">
              <FaqAccordion items={faqPage.items} />
            </Reveal>

            <Reveal className="flex flex-col items-center gap-4 text-center">
              <p className="text-body text-ink-muted">{faqPage.cta.title}</p>
              <Button href={faqPage.cta.href}>{faqPage.cta.label}</Button>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
