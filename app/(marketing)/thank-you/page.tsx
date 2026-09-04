import type { Metadata } from "next";
import { thankYouPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  ...pageMetadata({
    path: "/thank-you",
    title: "Thank You | Cevsterflax",
    description: thankYouPage.subtitle,
  }),
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <section className="border-b border-line bg-base">
      <Container>
        <div className="flex flex-col items-center gap-10 py-16 md:py-24">
          <Reveal>
            <div className="flex max-w-xl flex-col items-center gap-5 text-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-brand/15 text-brand">
                <CheckCircle2 className="h-9 w-9" aria-hidden />
              </span>
              <h1 className="text-display text-ink text-balance">{thankYouPage.title}</h1>
              <p className="text-body text-ink-muted">{thankYouPage.subtitle}</p>
              <Button href={thankYouPage.cta.href} size="lg">
                {thankYouPage.cta.label}
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
