import type { LegalSection } from "@/lib/content";
import Container from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

type LegalPageProps = {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};

/** Shared layout for the Privacy Policy and Terms of Use pages. */
export default function LegalPage({
  title,
  updated,
  intro,
  sections,
}: LegalPageProps) {
  return (
    <section className="border-b border-line bg-base">
      <Container>
        <div className="flex flex-col gap-10 py-16 md:py-20">
          <Reveal>
            <div className="flex max-w-3xl flex-col gap-3">
              <h1 className="text-display text-ink text-balance">{title}</h1>
              <p className="text-small text-ink-faint">{updated}</p>
              <p className="text-body text-ink-muted">{intro}</p>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="flex max-w-3xl flex-col gap-8">
              {sections.map((section) => (
                <div key={section.heading} className="flex flex-col gap-2">
                  <h2 className="text-h3 text-ink">{section.heading}</h2>
                  {section.list ? (
                    <ul className="flex flex-col gap-2">
                      {section.list.map((item) => (
                        <li
                          key={item}
                          className="flex gap-2.5 text-body text-ink-muted"
                        >
                          <span aria-hidden className="text-brand">
                            •
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-body text-ink-muted">{section.body}</p>
                  )}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
