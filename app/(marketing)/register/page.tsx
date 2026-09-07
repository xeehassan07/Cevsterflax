import type { Metadata } from "next";
import { registerPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import Container from "@/components/ui/Container";
import LeadForm from "@/components/sections/LeadForm";
import { Reveal } from "@/components/ui/Reveal";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = pageMetadata({
  path: "/register",
  title: "Register | Cevsterflax",
  description: registerPage.subtitle,
});

export default function RegisterPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative overflow-hidden border-b border-line"
        style={{
          backgroundImage:
            "radial-gradient(60% 60% at 85% 10%, rgba(1,63,159,0.06), transparent 60%), linear-gradient(180deg, #FFFFFF 0%, #F7F8FA 100%)",
        }}
      >
        <Container className="relative">
          <div className="grid grid-cols-1 items-center gap-10 py-12 md:py-16 lg:grid-cols-2 lg:gap-16 lg:py-20">
            {/* Copy */}
            <Reveal>
              <div className="flex flex-col gap-5">
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-brand/20 bg-brand/10 px-4 py-1.5 text-small font-semibold uppercase tracking-[0.18em] text-brand">
                  {registerPage.eyebrow}
                </span>
                <h1 className="text-h2 text-ink">{registerPage.title}</h1>
                <p className="max-w-xl text-body text-ink-muted">
                  {registerPage.subtitle}
                </p>
                <ul className="mt-2 flex flex-col gap-3">
                  {registerPage.perks.map((perk) => (
                    <li
                      key={perk}
                      className="flex items-center gap-3 text-body text-ink"
                    >
                      <CheckCircle2
                        className="h-5 w-5 shrink-0 text-brand"
                        aria-hidden
                      />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Form */}
            <Reveal delay={0.1}>
              <LeadForm source="register" />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
