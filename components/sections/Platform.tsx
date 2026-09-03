import { CheckCircle2 } from "lucide-react";
import { platform } from "@/lib/content";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import PlatformMockup from "@/components/ui/PlatformMockup";
import { Reveal } from "@/components/ui/Reveal";

export default function Platform() {
  return (
    <section id="platform" className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-dots opacity-70"
        aria-hidden
      />
      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-12 py-16 md:py-24 lg:grid-cols-2 lg:gap-16">
          {/* Device frame + screenshot */}
          <Reveal className="order-2 lg:order-1">
            <div className="relative mx-auto flex max-w-[300px] justify-center">
              <div
                className="pointer-events-none absolute -inset-10 rounded-full bg-brand/10 blur-3xl"
                aria-hidden
              />
              <div className="relative rounded-[2.75rem] border border-line-strong bg-surface-2 p-2.5 shadow-card-lg">
                <div className="relative overflow-hidden rounded-[2.25rem] bg-base">
                  <div
                    className="absolute left-1/2 top-2 z-10 h-4 w-24 -translate-x-1/2 rounded-full bg-black"
                    aria-hidden
                  />
                  <PlatformMockup alt={platform.image.alt} />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Copy */}
          <Reveal delay={0.1} className="order-1 lg:order-2">
            <div className="flex flex-col gap-5">
              <p className="text-small font-semibold uppercase tracking-[0.22em] text-brand">
                {platform.eyebrow}
              </p>
              <h2 className="text-h2 text-ink">
                {platform.h2[0]}
                <br />
                {platform.h2[1]}
              </h2>
              <p className="max-w-xl text-body text-ink-muted">{platform.body}</p>
              <ul className="flex flex-col gap-3">
                {platform.list.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-body text-ink">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-brand" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div>
                <Button href={platform.cta.href} size="lg">
                  {platform.cta.label}
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
