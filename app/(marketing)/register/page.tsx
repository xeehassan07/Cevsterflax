import type { Metadata } from "next";
import { registerPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import LeadForm from "@/components/sections/LeadForm";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = pageMetadata({
  path: "/register",
  title: "Register | Cevsterflax",
  description: registerPage.subtitle,
});

export default function RegisterPage() {
  return (
    <section className="border-b border-line bg-base">
      <Container>
        <div className="flex flex-col items-center gap-10 py-16 md:py-20">
          <Reveal>
            <PageHeader
              eyebrow={registerPage.eyebrow}
              title={registerPage.title}
              description={registerPage.subtitle}
            />
          </Reveal>
          <Reveal delay={0.1} className="w-full max-w-md">
            <LeadForm source="register" />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
