import type { Metadata } from "next";
import { signPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import LeadForm from "@/components/sections/LeadForm";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = pageMetadata({
  path: "/sign",
  title: "Sign Up | Cevsterflax",
  description: signPage.subtitle,
});

export default function SignPage() {
  return (
    <section className="border-b border-line bg-base">
      <Container>
        <div className="flex flex-col items-center gap-10 py-16 md:py-20">
          <Reveal>
            <PageHeader
              eyebrow={signPage.eyebrow}
              title={signPage.title}
              description={signPage.subtitle}
            />
          </Reveal>
          <Reveal delay={0.1} className="w-full max-w-md">
            <LeadForm source="sign" />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
