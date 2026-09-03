import Header from "@/components/sections/Header";
import Footer from "@/components/sections/Footer";
import MobileCtaBar from "@/components/sections/MobileCtaBar";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <MobileCtaBar />
    </>
  );
}
