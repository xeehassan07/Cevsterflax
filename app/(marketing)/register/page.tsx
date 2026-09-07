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
        className="relative overflow-hidden"
        style={{
          backgroundImage:
            "radial-gradient(70% 90% at 18% 0%, rgba(255,255,255,0.12), transparent 60%), linear-gradient(135deg, #013F9F 0%, #0A4FC4 55%, #1D6BE0 100%)",
        }}
      >
        <Container className="relative">
          <div className="grid grid-cols-1 items-center gap-10 py-12 md:py-16 lg:grid-cols-2 lg:gap-16 lg:py-20">
            {/* Copy */}
            <Reveal>
              <div className="flex flex-col gap-5">
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-small font-semibold uppercase tracking-[0.18em] text-white">
                  {registerPage.eyebrow}
                </span>
                <h1 className="text-h2 text-white">{registerPage.title}</h1>
                <p className="max-w-xl text-body text-white/85">
                  {registerPage.subtitle}
                </p>
                <ul className="mt-2 flex flex-col gap-3">
                  {registerPage.perks.map((perk) => (
                    <li
                      key={perk}
                      className="flex items-center gap-3 text-body text-white"
                    >
                      <CheckCircle2
                        className="h-5 w-5 shrink-0 text-white/90"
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
