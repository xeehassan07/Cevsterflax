import type { Metadata } from "next";
import { contactPage, site } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { Clock, Mail } from "lucide-react";

export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: "Contact | Cevsterflax",
  description: contactPage.subtitle,
});

export default function ContactPage() {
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
          <div className="flex flex-col items-start gap-5 py-10 text-left md:py-14">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-small font-semibold uppercase tracking-[0.18em] text-white">
                {contactPage.eyebrow}
              </span>
            </Reveal>
            <Reveal>
              <h1 className="text-h2 text-white">{contactPage.title}</h1>
            </Reveal>
            <Reveal>
              <p className="max-w-2xl text-body text-white/85">{contactPage.subtitle}</p>
            </Reveal>
            <Reveal>
              <Button href={contactPage.cta.href} variant="secondary" size="lg">
                {contactPage.cta.label}
              </Button>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Body */}
      <section className="border-b border-line bg-base">
        <Container>
          <div className="flex flex-col gap-12 py-16 md:py-20">
            <div className="mx-auto grid w-full max-w-3xl grid-cols-1 gap-5 md:grid-cols-2">
              <Reveal>
                <Card className="flex h-full flex-col gap-3 p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-control bg-brand/10 text-brand">
                    <Mail className="h-6 w-6" aria-hidden />
                  </span>
                  <h2 className="text-h3 text-ink">{contactPage.email.label}</h2>
                  <p className="text-body text-ink-muted">{contactPage.email.body}</p>
                  <a
                    href={`mailto:${site.email}`}
                    className="text-body font-medium text-brand transition-colors hover:text-brand-hover"
                  >
                    {site.email}
                  </a>
                </Card>
              </Reveal>

              <Reveal delay={0.05}>
                <Card className="flex h-full flex-col gap-3 p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-control bg-brand/10 text-brand">
                    <Clock className="h-6 w-6" aria-hidden />
                  </span>
                  <h2 className="text-h3 text-ink">{contactPage.response.label}</h2>
                  <p className="text-body text-ink-muted">{contactPage.response.body}</p>
                </Card>
              </Reveal>
            </div>

            <Reveal className="mx-auto w-full max-w-3xl">
              <Card className="flex flex-col items-start gap-4 p-6 text-left sm:flex-row sm:items-center sm:justify-between md:p-8">
                <div className="flex flex-col gap-1.5">
                  <h2 className="text-h3 text-ink">{contactPage.cta.title}</h2>
                  <p className="text-body text-ink-muted">{contactPage.cta.body}</p>
                </div>
                <Button href={contactPage.cta.href} size="lg">
                  {contactPage.cta.label}
                </Button>
              </Card>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
