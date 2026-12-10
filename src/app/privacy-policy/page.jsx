import Link from "next/link";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import WhatsAppButton from "@/components/site/WhatsAppButton";
import { agency, SITE_URL } from "@/data/siteConfig";

export const metadata = {
  title: "Privacy Policy",
  description:
    "How Agency0101 collects, uses, and protects inquiry and website analytics data.",
  alternates: { canonical: `${SITE_URL}/privacy-policy` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#07080B] text-zinc-200 min-h-screen overflow-x-clip">
      <Navbar />
      <main className="pt-32 pb-24 max-w-4xl mx-auto px-5 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-blue-400">
          Legal
        </p>
        <h1 className="mt-3 font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-zinc-500 font-mono">
          Last updated: December 2026 · {agency.name}
        </p>

        <div className="mt-10 space-y-8 text-sm sm:text-base text-zinc-300 leading-relaxed">
          <section className="rounded-2xl border border-white/[0.08] bg-surface-deep/60 p-6 sm:p-7">
            <h2 className="font-display text-xl font-semibold text-white mb-3">
              1. Information We Collect
            </h2>
            <p className="text-zinc-400">
              When you submit a project inquiry or download our Free Website
              Audit Checklist on {agency.name}, we collect only the details you
              voluntarily provide — such as your name, email address, business
              name, phone/WhatsApp number, selected service, budget range, and
              project message.
            </p>
          </section>

          <section className="rounded-2xl border border-white/[0.08] bg-surface-deep/60 p-6 sm:p-7">
            <h2 className="font-display text-xl font-semibold text-white mb-3">
              2. How We Use Your Information
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-zinc-400">
              <li>
                To review your project requirements and respond directly via
                email or WhatsApp.
              </li>
              <li>
                To deliver requested resources (such as the Website Audit
                Checklist).
              </li>
              <li>
                To measure aggregate website performance and conversion events
                using Google Analytics 4 (when enabled).
              </li>
            </ul>
          </section>

          <section className="rounded-2xl border border-white/[0.08] bg-surface-deep/60 p-6 sm:p-7">
            <h2 className="font-display text-xl font-semibold text-white mb-3">
              3. Data Sharing &amp; Third-Party Services
            </h2>
            <p className="text-zinc-400">
              We never sell or rent your personal contact details. Form
              submissions may be routed through trusted email-delivery or form
              infrastructure providers (such as Resend or Formspree) solely to
              deliver your inquiry to our founding team.
            </p>
          </section>

          <section className="rounded-2xl border border-white/[0.08] bg-surface-deep/60 p-6 sm:p-7">
            <h2 className="font-display text-xl font-semibold text-white mb-3">
              4. Cookies &amp; Analytics
            </h2>
            <p className="text-zinc-400">
              We use Google Analytics 4 to understand anonymized page views and
              key actions (such as contact form submissions). You can disable
              cookies or block analytics scripts in your browser settings at any
              time without losing access to our site.
            </p>
          </section>

          <section className="rounded-2xl border border-white/[0.08] bg-surface-deep/60 p-6 sm:p-7">
            <h2 className="font-display text-xl font-semibold text-white mb-3">
              5. Your Rights &amp; Contact
            </h2>
            <p className="text-zinc-400">
              You may request access to, correction of, or deletion of any
              inquiry data we hold by emailing{" "}
              <a
                href={`mailto:${agency.email}`}
                className="text-blue-400 hover:text-blue-300 underline"
              >
                {agency.email}
              </a>
              .
            </p>
          </section>
        </div>

        <div className="mt-12">
          <Link
            href="/"
            className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-zinc-200 hover:text-white hover:border-blue-400/50 transition-colors"
          >
            &larr; Back to Home
          </Link>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
