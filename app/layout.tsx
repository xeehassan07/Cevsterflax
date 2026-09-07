import type { Metadata, Viewport } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import "./globals.css";
import { meta, site, platform } from "@/lib/content";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: meta.title,
  description: meta.description,
  openGraph: {
    title: meta.ogTitle,
    description: meta.ogDescription,
    url: meta.canonical,
    siteName: site.name,
    type: "website",
    images: [
      {
        url: meta.ogImage,
        width: platform.image.width,
        height: platform.image.height,
        alt: platform.image.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: meta.ogTitle,
    description: meta.ogDescription,
    images: [meta.ogImage],
  },
  robots: { index: true, follow: true },
  verification: {
    google: "mBbXnheEOlew0i6_8P-NtPa5PqCrHwG6lDtHMHvU3rI",
  },
};

export const viewport: Viewport = {
  themeColor: "#013F9F",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-base font-sans antialiased`}
      >
        <a
          href="#main"
          className="sr-only z-[60] rounded-control bg-brand px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        {children}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-S0XN5N7HL6"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-S0XN5N7HL6');`}
        </Script>
      </body>
    </html>
  );
}
