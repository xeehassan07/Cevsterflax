import { Star } from "lucide-react";
import { finalCta, rating } from "@/lib/content";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export default function RatingBadge() {
  return (
    <section aria-label="Cevsterflax rating" className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-dots opacity-40"
        aria-hidden
      />
      <Container className="relative">
        <div className="py-16 md:py-24">
          <Reveal className="mx-auto w-full max-w-2xl">
            <div className="relative overflow-hidden rounded-card border border-brand/20 bg-surface px-8 py-9 shadow-glow">
              <div
                className="pointer-events-none absolute -top-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-brand/10 blur-3xl"
                aria-hidden
              />
              <div className="relative flex flex-col items-center gap-7">
                <div className="flex flex-col items-center gap-8 text-center sm:flex-row sm:justify-center sm:gap-12 sm:text-left">
                  {/* Score + stars */}
                  <div className="flex flex-col items-center gap-2 sm:items-start">
                    <span className="text-h2 leading-none font-semibold text-ink">
                      {rating.score}
                    </span>
                    <span
                      className="flex gap-0.5 text-brand"
                      role="img"
                      aria-label={`Rated ${rating.score} out of 5`}
                    >
                      {Array.from({ length: rating.stars }).map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-current" aria-hidden />
                      ))}
                    </span>
                  </div>

                  <span aria-hidden className="hidden h-16 w-px bg-line sm:block" />

                  {/* Title + review count */}
                  <div className="flex flex-col gap-2">
                    <p className="text-small font-semibold uppercase tracking-[0.22em] text-brand">
                      {rating.eyebrow}
                    </p>
                    <h3 className="text-h3 text-ink">{rating.h3}</h3>
                    <p className="text-small text-ink-muted">{rating.body}</p>
                  </div>
                </div>

                <Button href="#final-cta" size="md">
                  {finalCta.form.button}
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
