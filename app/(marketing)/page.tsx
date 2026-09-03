import type { Metadata } from "next";
import { faq, site, meta } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import Hero from "@/components/sections/Hero";
import StatsBar from "@/components/sections/StatsBar";
import Platform from "@/components/sections/Platform";
import Features from "@/components/sections/Features";
import LiveMarkets from "@/components/sections/LiveMarkets";
import GettingStarted from "@/components/sections/GettingStarted";
import Funding from "@/components/sections/Funding";
import Partners from "@/components/sections/Partners";
import Reviews from "@/components/sections/Reviews";
import Faq from "@/components/sections/Faq";
import Specs from "@/components/sections/Specs";
import RatingBadge from "@/components/sections/RatingBadge";
import FinalCta from "@/components/sections/FinalCta";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: meta.title,
  description: meta.description,
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}#organization`,
      name: site.name,
      url: site.url,
      logo: { "@type": "ImageObject", url: `${site.url}static/img/logo.svg` },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}#website`,
      name: site.name,
      url: site.url,
      publisher: { "@id": `${site.url}#organization` },
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <StatsBar />
      <Platform />
      <Features />
      <LiveMarkets />
      <GettingStarted />
      <Funding />
      <Partners />
      <Reviews />
      <RatingBadge />
      <Specs />
      <Faq />
      <FinalCta />
    </>
  );
}
