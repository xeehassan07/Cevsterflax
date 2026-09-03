import type { Metadata } from "next";
import { productPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import Button from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import {
  Bot,
  BrainCircuit,
  CandlestickChart,
  GraduationCap,
  PieChart,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = pageMetadata({
  path: "/product",
  title: "Product | Cevsterflax",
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
    <section className="border-b border-line bg-base">
      <Container>
        <div className="flex flex-col gap-12 py-16 md:py-20">
          <Reveal>
            <PageHeader
              eyebrow={productPage.eyebrow}
              title={productPage.title}
              description={productPage.subtitle}
            />
          </Reveal>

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

          <Reveal className="flex justify-center">
            <Button href={productPage.cta.href} size="lg">
              {productPage.cta.label}
            </Button>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
