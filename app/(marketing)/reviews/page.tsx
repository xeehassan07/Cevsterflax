import type { Metadata } from "next";
import { reviewsPage, steps, faqPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import Button from "@/components/ui/Button";
import FaqAccordion from "@/components/sections/FaqAccordion";
import { Reveal } from "@/components/ui/Reveal";
import { Check, X } from "lucide-react";

export const metadata: Metadata = pageMetadata({
  path: "/reviews",
  title: "Cevsterflax Review | Cevsterflax",
  description: reviewsPage.subtitle,
});

export default function ReviewsPage() {
  return (
    <section className="border-b border-line bg-base">
      <Container>
        <div className="flex flex-col gap-14 py-16 md:py-20">
          <Reveal>
            <PageHeader
              eyebrow={reviewsPage.eyebrow}
              title={reviewsPage.title}
              description={reviewsPage.subtitle}
            />
          </Reveal>

          {/* Overview */}
          <Reveal>
            <div className="mx-auto flex max-w-3xl flex-col gap-4">
              <h2 className="text-h2 text-ink">{reviewsPage.overview.heading}</h2>
              {reviewsPage.overview.body.map((p) => (
                <p key={p} className="text-body text-ink-muted">
                  {p}
                </p>
              ))}
            </div>
          </Reveal>

          {/* Pros & Cons */}
          <Reveal>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="flex h-full flex-col rounded-card border border-line bg-surface p-6">
                <h2 className="text-h3 text-ink">{reviewsPage.pros.heading}</h2>
                <ul className="mt-4 flex flex-col gap-3">
                  {reviewsPage.pros.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-body text-ink-muted"
                    >
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex h-full flex-col rounded-card border border-line bg-surface p-6">
                <h2 className="text-h3 text-ink">{reviewsPage.cons.heading}</h2>
                <ul className="mt-4 flex flex-col gap-3">
                  {reviewsPage.cons.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-body text-ink-muted"
                    >
                      <X className="mt-0.5 h-5 w-5 shrink-0 text-ink-faint" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Getting started */}
          <Reveal>
            <div className="flex flex-col gap-8">
              <div className="flex flex-col items-center gap-2 text-center">
                <h2 className="text-h2 text-ink">{reviewsPage.gettingStarted.heading}</h2>
                <p className="text-body text-ink-muted">{reviewsPage.gettingStarted.body}</p>
              </div>
              <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {steps.items.map((step, i) => (
                  <li
                    key={step.title}
                    className="flex flex-col gap-2 rounded-card border border-line bg-surface p-5"
                  >
                    <span className="text-small font-semibold text-brand">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-h3 text-ink">{step.title}</h3>
                    <p className="text-small text-ink-muted">{step.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          {/* FAQ */}
          <Reveal>
            <div className="mx-auto flex max-w-3xl flex-col gap-6">
              <h2 className="text-center text-h2 text-ink">{reviewsPage.faq.heading}</h2>
              <FaqAccordion items={faqPage.items} />
            </div>
          </Reveal>

          {/* Verdict */}
          <Reveal>
            <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 rounded-card border border-line bg-surface p-8 text-center md:p-10">
              <h2 className="text-h2 text-ink">{reviewsPage.verdict.heading}</h2>
              {reviewsPage.verdict.body.map((p) => (
                <p key={p} className="text-body text-ink-muted">
                  {p}
                </p>
              ))}
              <Button href={reviewsPage.verdict.cta.href} size="lg">
                {reviewsPage.verdict.cta.label}
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
