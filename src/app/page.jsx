import HomeClient from "@/components/site/HomeClient";
import { SITE_URL } from "@/data/siteConfig";

export const metadata = {
  title: "Agency0101 — Web, Mobile, Social & Creative Studio",
  description:
    "A 3-founder digital agency building websites, Android & iOS mobile apps, social media systems, customer support, video edits, and brand design.",
  alternates: { canonical: SITE_URL },
};

export default function HomePage() {
  return <HomeClient />;
}
