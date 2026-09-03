import { partners } from "@/lib/content";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

export default function Partners() {
  return (
    <section className="relative overflow-hidden border-y border-line bg-surface">
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-40" aria-hidden />
      <Container className="relative">
        <div className="flex flex-col gap-12 py-16 md:py-24">
          <Reveal>
            <SectionHeader eyebrow={partners.eyebrow} title={partners.h2} />
          </Reveal>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
            {partners.items.map((partner, i) => (
              <Reveal key={partner.src} delay={i * 60}>
                <div className="group flex h-20 items-center justify-center rounded-card border border-line bg-surface-2/50 px-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:bg-surface-2">
                  <img
                    src={partner.src}
                    alt={partner.alt}
                    width={132}
                    height={44}
                    loading="lazy"
                    decoding="async"
                    className="h-auto max-h-11 w-auto max-w-full opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
