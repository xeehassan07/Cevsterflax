import {
  ShieldCheck,
  Sparkles,
  Bot,
  Globe,
  Zap,
  LayoutGrid,
  type LucideIcon,
} from "lucide-react";
import { features } from "@/lib/content";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";

const ICONS: Record<string, LucideIcon> = {
  shield: ShieldCheck,
  signal: Sparkles,
  bot: Bot,
  globe: Globe,
  zap: Zap,
  layout: LayoutGrid,
};

export default function Features() {
  return (
    <section id="features" className="relative overflow-hidden border-y border-line bg-surface">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" aria-hidden />
      <Container className="relative">
        <div className="flex flex-col gap-12 py-16 md:py-24">
          <Reveal>
            <SectionHeader
              eyebrow={features.eyebrow}
              title={features.h2}
              description={features.body}
            />
          </Reveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {features.items.map((feature, i) => {
              const Icon = ICONS[feature.icon] ?? ShieldCheck;
              return (
                <Reveal key={feature.title} delay={i * 60}>
                  <Card hover className="flex h-full flex-col gap-4 p-6">
                    <span className="grid h-11 w-11 place-items-center rounded-control border border-brand/20 bg-brand/10 text-brand">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <h3 className="text-h3 text-ink">{feature.title}</h3>
                    <p className="text-body text-ink-muted">{feature.body}</p>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
