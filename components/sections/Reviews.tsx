import { BadgeCheck, Star } from "lucide-react";
import { reviews } from "@/lib/content";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";

/* Distinct per-reviewer avatar hues so the cards read as real people, not
   one repeated placeholder. Deterministic by index — stable across renders. */
const AVATAR_GRADIENTS = [
  ["#2563EB", "#1D4ED8"], // blue
  ["#059669", "#047857"], // emerald
  ["#D97706", "#B45309"], // amber
  ["#7C3AED", "#6D28D9"], // violet
] as const;

function Stars({ count }: { count: number }) {
  return (
    <div
      className="flex gap-0.5 text-amber-400"
      role="img"
      aria-label={`Rated ${count} out of 5 stars`}
    >
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-current" aria-hidden />
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-grid opacity-40"
        aria-hidden
      />
      <Container className="relative">
        <div className="flex flex-col gap-12 py-16 md:py-24">
          <Reveal>
            <SectionHeader eyebrow={reviews.eyebrow} title={reviews.h2} />
          </Reveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {reviews.items.map((review, i) => {
              const [from, to] = AVATAR_GRADIENTS[i % AVATAR_GRADIENTS.length];
              return (
                <Reveal key={review.name} delay={i * 60}>
                  <Card hover className="flex h-full flex-col gap-5 p-6">
                    <div className="flex items-center gap-3">
                      <span
                        className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-sm font-semibold text-white shadow-sm"
                        style={{
                          backgroundImage: `linear-gradient(135deg, ${from}, ${to})`,
                        }}
                      >
                        {review.initials}
                      </span>
                      <div className="min-w-0 flex-1 leading-tight">
                        <p className="text-small font-semibold text-ink">
                          {review.name}
                        </p>
                        <p className="text-small text-ink-faint">{review.role}</p>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <Stars count={review.stars} />
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-ink-faint">
                          <BadgeCheck
                            className="h-3.5 w-3.5 text-brand"
                            aria-hidden
                          />
                          Verified
                        </span>
                      </div>
                    </div>

                    <blockquote className="flex-1 text-body text-ink">
                      “{review.quote}”
                    </blockquote>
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
