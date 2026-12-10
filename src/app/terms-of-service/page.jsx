import Link from "next/link";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import WhatsAppButton from "@/components/site/WhatsAppButton";
import { agency, SITE_URL } from "@/data/siteConfig";

export const metadata = {
  title: "Terms of Service",
  description:
    "Terms governing website use, project scoping, milestone payments, intellectual property, and revisions with Agency0101.",
  alternates: { canonical: `${SITE_URL}/terms-of-service` },
};

export default function TermsOfServicePage() {
  return (
    <div className="bg-[#07080B] text-zinc-200 min-h-screen overflow-x-clip">
      <Navbar />
      <main className="pt-32 pb-24 max-w-4xl mx-auto px-5 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-blue-400">
          Legal
        </p>
        <h1 className="mt-3 font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Terms of Service
        </h1>
        <p className="mt-3 text-sm text-zinc-500 font-mono">
          Last updated: December 2026 · {agency.name}
        </p>

        <div className="mt-10 space-y-8 text-sm sm:text-base text-zinc-300 leading-relaxed">
          <section className="rounded-2xl border border-white/[0.08] bg-surface-deep/60 p-6 sm:p-7">
            <h2 className="font-display text-xl font-semibold text-white mb-3">
              1. Scope &amp; Proposals
            </h2>
            <p className="text-zinc-400">
              Pricing ranges and timelines shown on {agency.name} are indicative
              starting points. Every client engagement is governed by a written
              scope of work, milestone schedule, and agreed fee confirmed prior
              to project kickoff.
            </p>
          </section>

          <section className="rounded-2xl border border-white/[0.08] bg-surface-deep/60 p-6 sm:p-7">
            <h2 className="font-display text-xl font-semibold text-white mb-3">
              2. Payments &amp; Milestones
            </h2>
            <p className="text-zinc-400">
              Fixed-scope engagements are typically billed in milestones (for
              example: 40% upfront, 30% upon design/staging approval, and 30% on
              launch handover). Monthly retainers for social media, customer
              support, or maintenance are billed at the start of each cycle.
            </p>
          </section>

          <section className="rounded-2xl border border-white/[0.08] bg-surface-deep/60 p-6 sm:p-7">
            <h2 className="font-display text-xl font-semibold text-white mb-3">
              3. Intellectual Property &amp; Ownership
            </h2>
            <p className="text-zinc-400">
              Upon receipt of full milestone payment, all custom code, design
              files, and final creative deliverables produced for the client
              transfer exclusively to the client. Third-party open-source
              libraries and licensed fonts remain subject to their respective
              licenses.
            </p>
          </section>

          <section className="rounded-2xl border border-white/[0.08] bg-surface-deep/60 p-6 sm:p-7">
            <h2 className="font-display text-xl font-semibold text-white mb-3">
              4. Revisions &amp; Cancellations
            </h2>
            <p className="text-zinc-400">
              Each project phase includes the agreed revision rounds specified in
              your proposal. If a project is paused or cancelled mid-engagement,
              completed milestones remain billable and any unused advance for
              unstarted phases is refunded pro-rata.
            </p>
          </section>

          <section className="rounded-2xl border border-white/[0.08] bg-surface-deep/60 p-6 sm:p-7">
            <h2 className="font-display text-xl font-semibold text-white mb-3">
              5. Contact
            </h2>
            <p className="text-zinc-400">
              Questions about these terms? Reach our founding team at{" "}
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
