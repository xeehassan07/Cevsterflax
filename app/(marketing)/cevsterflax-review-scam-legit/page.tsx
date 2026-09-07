import type { Metadata } from "next";
import { reviewsPage, steps, faqPage, specs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import FaqAccordion from "@/components/sections/FaqAccordion";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight, Check, ShieldCheck, X } from "lucide-react";

export const metadata: Metadata = pageMetadata({
  path: "/cevsterflax-review-scam-legit",
  title: "Cevsterflax Review 2026: Scam or Legit? | Cevsterflax",
  description:
    "Is Cevsterflax a scam or legit? Our 2026 review covers how the AI trading platform works, security, fees, pros & cons, and how to open an account.",
});

const proseLink =
  "font-medium text-brand underline underline-offset-2 transition-colors hover:text-brand-hover";

export default function ReviewsPage() {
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
          <div className="flex flex-col items-center gap-6 py-16 text-center md:py-24">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-small font-semibold uppercase tracking-[0.18em] text-white">
                Platform Review
              </span>
            </Reveal>
            <Reveal>
              <h1 className="max-w-3xl text-display text-white text-balance">
                {reviewsPage.title}
              </h1>
            </Reveal>
            <Reveal>
              <p className="max-w-2xl text-body text-white/85">{reviewsPage.subtitle}</p>
            </Reveal>
            <Reveal>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {reviewsPage.badges.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-small font-medium text-white"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </Reveal>
            <Reveal>
              <div className="flex flex-col items-center gap-4 sm:flex-row">
                <Button href={reviewsPage.verdict.cta.href} variant="secondary" size="lg">
                  {reviewsPage.verdict.cta.label}
                </Button>
                <a
                  href="/product"
                  className="inline-flex items-center gap-1.5 text-small font-medium text-white/85 transition-colors hover:text-white"
                >
                  See the platform
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Body */}
      <section className="border-b border-line bg-base">
        <Container>
          <div className="flex flex-col gap-14 py-16 md:py-20">
            {/* Overview */}
            <Reveal>
              <div className="mx-auto flex max-w-3xl flex-col gap-4">
                <h2 className="text-h2 text-ink">{reviewsPage.overview.heading}</h2>
                {reviewsPage.overview.body.map((p) => (
                  <p key={p} className="text-body text-ink-muted">
                    {p}
                  </p>
                ))}
                <p className="text-body">
                  <a href="/register" className={proseLink}>
                    Open a free account
                  </a>{" "}
                  to explore the platform yourself.
                </p>
              </div>
            </Reveal>

            {/* Trust / legitimacy */}
            <Reveal>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="flex flex-col gap-4">
                  <h2 className="text-h2 text-ink">{reviewsPage.trust.heading}</h2>
                  {reviewsPage.trust.body.map((p) => (
                    <p key={p} className="text-body text-ink-muted">
                      {p}
                    </p>
                  ))}
                  <p className="text-small text-ink-muted">
                    Read our{" "}
                    <a href="/terms" className={proseLink}>
                      Terms of Use
                    </a>{" "}
                    and{" "}
                    <a href="/privacy" className={proseLink}>
                      Privacy Policy
                    </a>
                    , or{" "}
                    <a href="/contact" className={proseLink}>
                      contact support
                    </a>
                    .
                  </p>
                </div>
                <div className="flex h-full flex-col justify-center rounded-card border border-line bg-surface p-6">
                  <ul className="flex flex-col gap-4">
                    {reviewsPage.trust.points.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-body text-ink-muted">
                        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            {/* Key facts */}
            <Reveal>
              <div className="flex flex-col gap-6">
                <div className="flex flex-col items-center gap-2 text-center">
                  <h2 className="text-h2 text-ink">{reviewsPage.keyFacts.heading}</h2>
                  <p className="text-body text-ink-muted">{reviewsPage.keyFacts.body}</p>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {specs.rows.map((row) => (
                    <div
                      key={row.item}
                      className="flex items-start justify-between gap-4 rounded-card border border-line bg-surface p-5"
                    >
                      <span className="text-small font-semibold text-ink">{row.item}</span>
                      <span className="text-right text-small text-ink-muted">{row.detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Pros & Cons */}
            <Reveal>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="flex h-full flex-col rounded-card border border-line bg-surface p-6">
                  <h2 className="text-h3 text-ink">{reviewsPage.pros.heading}</h2>
                  <ul className="mt-4 flex flex-col gap-3">
                    {reviewsPage.pros.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-body text-ink-muted">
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
                      <li key={item} className="flex items-start gap-3 text-body text-ink-muted">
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
                <div className="flex justify-center">
                  <Button href={reviewsPage.verdict.cta.href}>Get Started</Button>
                </div>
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
    </>
  );
}
