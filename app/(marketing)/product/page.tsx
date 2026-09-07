import type { Metadata } from "next";
import { productPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import {
  ArrowRight,
  Bot,
  BrainCircuit,
  CandlestickChart,
  GraduationCap,
  PieChart,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = pageMetadata({
  path: "/product",
  title: "AI Trading Platform for Crypto, Forex & Stocks | Cevsterflax",
  description: productPage.subtitle,
});

const ICONS = [
  CandlestickChart,
  BrainCircuit,
  Bot,
  ShieldCheck,
  PieChart,
  GraduationCap,
] as const;

export default function ProductPage() {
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
                {productPage.eyebrow}
              </span>
            </Reveal>
            <Reveal>
              <h1 className="max-w-3xl text-display text-white text-balance">
                {productPage.title}
              </h1>
            </Reveal>
            <Reveal>
              <p className="max-w-2xl text-body text-white/85">{productPage.subtitle}</p>
            </Reveal>
            <Reveal>
              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <Button href={productPage.cta.href} variant="secondary" size="lg">
                  {productPage.cta.label}
                </Button>
                <a
                  href="/blog"
                  className="inline-flex items-center gap-1.5 text-small font-medium text-white/85 transition-colors hover:text-white"
                >
                  Read the guides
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
            {/* Features */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {productPage.features.map((feature, i) => {
                const Icon = ICONS[i];
                return (
                  <Reveal key={feature.title} delay={(i % 3) * 0.05}>
                    <div className="flex h-full flex-col gap-3 rounded-card border border-line bg-surface p-6">
                      <span className="grid h-11 w-11 place-items-center rounded-control bg-brand/10 text-brand">
                        <Icon className="h-6 w-6" aria-hidden />
                      </span>
                      <h2 className="text-h3 text-ink">{feature.title}</h2>
                      <p className="text-body text-ink-muted">{feature.body}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            {/* Markets */}
            <Reveal>
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <h2 className="text-h2 text-ink">Markets You Can Trade</h2>
                  <p className="text-body text-ink-muted">
                    Diversify across four asset classes from a single account.
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {productPage.markets.map((market) => (
                    <div
                      key={market.title}
                      className="flex h-full flex-col gap-2 rounded-card border border-line bg-surface p-5"
                    >
                      <h3 className="text-h3 text-ink">{market.title}</h3>
                      <p className="text-small text-ink-muted">{market.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* CTA */}
            <Reveal className="flex justify-center">
              <Button href={productPage.cta.href} size="lg">
                {productPage.cta.label}
              </Button>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
