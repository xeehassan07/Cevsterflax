import type { Metadata } from "next";
import { aboutPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = pageMetadata({
  path: "/about",
  title: "About Cevsterflax | Cevsterflax",
  description: aboutPage.subtitle,
});

export default function AboutPage() {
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
                {aboutPage.eyebrow}
              </span>
            </Reveal>
            <Reveal>
              <h1 className="text-h2 text-white">{aboutPage.title}</h1>
            </Reveal>
            <Reveal>
              <p className="max-w-2xl text-body text-white/85">{aboutPage.subtitle}</p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Body */}
      <section className="border-b border-line bg-base">
        <Container>
          <div className="flex flex-col gap-16 py-16 md:py-20">
            {/* Mission */}
            <Reveal>
              <div className="mx-auto flex max-w-3xl flex-col gap-4">
                <h2 className="text-h2 text-ink">{aboutPage.mission.heading}</h2>
                {aboutPage.mission.body.map((p) => (
                  <p key={p} className="text-body text-ink-muted">
                    {p}
                  </p>
                ))}
              </div>
            </Reveal>

            {/* Pillars */}
            <Reveal>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {aboutPage.pillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="flex h-full flex-col gap-2 rounded-card border border-line bg-surface p-6"
                  >
                    <h3 className="text-h3 text-ink">{pillar.title}</h3>
                    <p className="text-body text-ink-muted">{pillar.body}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* CTA */}
            <Reveal>
              <div className="rounded-card bg-gradient-to-br from-brand to-brand-hover p-8 text-center text-white md:p-12">
                <h2 className="text-h2 text-white">{aboutPage.cta.title}</h2>
                <p className="mx-auto mt-3 max-w-xl text-body text-white/85">
                  {aboutPage.cta.body}
                </p>
                <div className="mt-6 flex justify-center">
                  <Button href={aboutPage.cta.href} variant="secondary" size="lg">
                    {aboutPage.cta.label}
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
