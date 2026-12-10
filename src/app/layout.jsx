import Script from "next/script";
import { Toaster } from "@/components/ui/sonner";
import { SITE_URL } from "@/data/siteConfig";
import { GA_MEASUREMENT_ID } from "@/lib/analytics";
import "./globals.css";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Agency0101 — Web, Mobile, Social & Creative Studio",
    template: "%s | Agency0101",
  },
  description:
    "Founder-led digital agency offering website development, Android & iOS mobile apps, social media management, customer support, video editing, and graphic design.",
  keywords: [
    "Agency0101",
    "digital agency India",
    "website development",
    "Flutter mobile app development",
    "social media management",
    "video editing",
    "graphic design",
    "customer support outsourcing",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Agency0101",
    title: "Agency0101 — Digital Experiences That Grow Businesses",
    description:
      "Three founding partners delivering websites, mobile apps, social media, customer support, video editing, and brand design under one roof.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Agency0101 — Web, Mobile, Social & Creative Studio",
    description:
      "Founder-led digital agency for websites, mobile apps, social media, customer support, video & graphic design.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Outfit:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <Toaster />
        {GA_MEASUREMENT_ID ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                window.gtag = gtag;
                gtag('js', new Date());
                gtag('config', '${GA_MEASUREMENT_ID}');
              `}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
