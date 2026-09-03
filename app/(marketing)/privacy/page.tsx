import type { Metadata } from "next";
import { privacyPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import LegalPage from "@/components/sections/LegalPage";

export const metadata: Metadata = pageMetadata({
  path: "/privacy",
  title: "Privacy Policy | Cevsterflax",
  description: privacyPage.intro,
});

export default function PrivacyPage() {
  return (
    <LegalPage
      title={privacyPage.title}
      updated={privacyPage.updated}
      intro={privacyPage.intro}
      sections={privacyPage.sections}
    />
  );
}
