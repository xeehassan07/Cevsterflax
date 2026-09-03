"use client";

import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { faq } from "@/lib/content";
import { cn } from "@/lib/cn";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const buttonsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const count = faq.items.length;

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    let next: number | null = null;
    if (e.key === "ArrowDown") next = (index + 1) % count;
    else if (e.key === "ArrowUp") next = (index - 1 + count) % count;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = count - 1;

    if (next !== null) {
      e.preventDefault();
      buttonsRef.current[next]?.focus();
    }
  };

  return (
    <section id="faq" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-25" aria-hidden />
      <Container className="relative">
        <div className="flex flex-col gap-12 py-16 md:py-24">
          <Reveal>
            <SectionHeader eyebrow={faq.eyebrow} title={faq.h2} />
          </Reveal>

          <Reveal delay={0.1} className="mx-auto w-full max-w-3xl">
            <div className="overflow-hidden rounded-card border border-line bg-surface">
              {faq.items.map((item, i) => {
                const open = openIndex === i;
                const buttonId = `faq-button-${i}`;
                const panelId = `faq-panel-${i}`;
                return (
                  <div
                    key={item.question}
                    className={cn(
                      "border-b border-line last:border-0",
                      open && "bg-surface-2",
                    )}
                  >
                    <button
                      ref={(el) => {
                        buttonsRef.current[i] = el;
                      }}
                      id={buttonId}
                      type="button"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(open ? null : i)}
                      onKeyDown={(e) => onKeyDown(e, i)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-body font-medium text-ink transition-colors hover:text-brand md:px-6"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={cn(
                          "h-5 w-5 shrink-0 text-ink-muted transition-transform duration-300",
                          open && "rotate-180 text-brand",
                        )}
                        aria-hidden
                      />
                    </button>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      aria-hidden={!open}
                      className={cn(
                        "grid transition-all duration-300 ease-out",
                        open
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-5 text-body text-ink-muted md:px-6">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
