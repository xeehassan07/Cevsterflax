"use client";

import { useEffect, useState } from "react";
import { stats, type Stat } from "@/lib/content";
import Container from "@/components/ui/Container";
import { useInViewOnce } from "@/components/ui/Reveal";

function CountUp({ stat }: { stat: Stat }) {
  const { ref, inView } = useInViewOnce<HTMLSpanElement>("-40px");
  // Render the real value on the server (and for no-JS) so the number is
  // never "0"; animate up from 0 only once the number scrolls into view.
  const [display, setDisplay] = useState(stat.value);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(stat.value);
      return;
    }
    setDisplay(0);
    const duration = 1400;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(stat.value * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, stat.value]);

  return (
    <span ref={ref} className="font-mono tabular-nums">
      {stat.prefix}
      {display.toLocaleString("en-US")}
      {stat.suffix}
    </span>
  );
}

export default function StatsBar() {
  return (
    <section
      aria-label="Platform statistics"
      className="border-y border-line bg-surface/60"
    >
      <Container>
        <dl className="grid grid-cols-2 gap-y-8 py-10 md:grid-cols-4 md:divide-x md:divide-line md:py-12">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-start gap-2.5 md:items-center md:px-6 md:first:pl-0"
            >
              <span aria-hidden className="h-0.5 w-8 rounded-full bg-brand/60" />
              <dd className="order-1 text-h3 text-ink md:text-[2rem]">
                <CountUp stat={stat} />
              </dd>
              <dt className="order-2 text-small text-ink-muted">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
