import type { Metadata } from "next";
import { termsPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import LegalPage from "@/components/sections/LegalPage";

export const metadata: Metadata = pageMetadata({
  path: "/terms",
  title: "Terms of Use | Cevsterflax",
  description: termsPage.intro,
});

export default function TermsPage() {
  return (
    <LegalPage
      title={termsPage.title}
      updated={termsPage.updated}
      intro={termsPage.intro}
      sections={termsPage.sections}
    />
  );
}
