import type { Metadata } from "next";
import { contactPage, site } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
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
    <section className="border-b border-line bg-base">
      <Container>
        <div className="flex flex-col gap-12 py-16 md:py-20">
          <Reveal>
            <PageHeader
              eyebrow={contactPage.eyebrow}
              title={contactPage.title}
              description={contactPage.subtitle}
            />
          </Reveal>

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
  );
}
