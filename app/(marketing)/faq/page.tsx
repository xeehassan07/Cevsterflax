import type { Metadata } from "next";
import { faqPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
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
    <section className="border-b border-line bg-base">
      <Container>
        <div className="flex flex-col gap-12 py-16 md:py-20">
          <Reveal>
            <PageHeader
              eyebrow={faqPage.eyebrow}
              title={faqPage.title}
              description={faqPage.subtitle}
            />
          </Reveal>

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
  );
}
