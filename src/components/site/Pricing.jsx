import { ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import {
  pricingFeatureRows,
  pricingTiers,
  services,
} from "@/data/siteConfig";

export default function Pricing({ onSelectTier }) {
  return (
    <section
      id="pricing"
      className="relative py-24 lg:py-32 border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Pricing & Engagement"
          title={
            <>
              Transparent starting points,{" "}
              <span className="text-gradient">scoped to your goals</span>
            </>
          }
          sub="Indicative ₹ starting guidance across tiers and individual services. Every engagement begins with a free discovery call and fixed milestone quote."
        />

        {/* 3 Tier Cards */}
        <div className="mt-14 grid lg:grid-cols-3 gap-6">
          {pricingTiers.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 0.08} className="h-full">
              <div
                className={`h-full rounded-3xl border p-7 flex flex-col transition-all ${
                  tier.highlighted
                    ? "border-blue-500/50 bg-gradient-to-b from-blue-600/15 via-surface-card/90 to-surface-deep/90 shadow-[0_24px_70px_-30px_rgba(59,130,246,0.4)]"
                    : "border-white/[0.08] bg-surface-deep/70"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-2xl font-bold text-white">
                    {tier.name}
                  </h3>
                  <span
                    className={`font-mono text-[10px] uppercase tracking-[0.2em] rounded-full px-3 py-1 border ${
                      tier.highlighted
                        ? "border-blue-400/40 bg-blue-500/15 text-blue-300"
                        : "border-white/10 bg-white/[0.03] text-zinc-400"
                    }`}
                  >
                    {tier.badge}
                  </span>
                </div>

                <div className="mt-5">
                  <p className="font-display text-3xl font-bold text-gradient">
                    {tier.price}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-zinc-500">
                    {tier.usdHint}
                  </p>
                </div>

                <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
                  {tier.description}
                </p>

                <ul className="mt-6 pt-6 border-t border-white/[0.07] space-y-3 flex-1">
                  {pricingFeatureRows.map((row) => (
                    <li key={row} className="flex items-start gap-2.5 text-sm">
                      <Check className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                      <span>
                        <span className="text-zinc-500">{row}: </span>
                        <span className="text-zinc-200">
                          {tier.features[row]}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() =>
                    onSelectTier(tier.serviceDefault, tier.budgetDefault)
                  }
                  className={`mt-7 w-full h-11 rounded-full text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-all ${
                    tier.highlighted
                      ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white hover:from-blue-500 hover:to-violet-500 shadow-[0_10px_30px_rgba(59,130,246,0.35)]"
                      : "border border-white/15 bg-white/[0.03] text-zinc-200 hover:text-white hover:border-blue-400/50"
                  }`}
                >
                  {tier.ctaLabel}
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Clean Comparison Table (Desktop & Scrollable Mobile) */}
        <Reveal delay={0.15}>
          <div className="mt-12 rounded-3xl border border-white/[0.08] bg-surface-deep/60 overflow-hidden">
            <div className="px-6 py-4 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-base font-semibold text-white">
                Tier Comparison Matrix
              </h3>
              <span className="font-mono text-[11px] text-zinc-500">
                Indicative ranges — finalized after discovery
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-white/[0.08] text-xs font-mono uppercase tracking-wider text-zinc-400">
                    <th className="py-3.5 px-6">Feature</th>
                    {pricingTiers.map((tier) => (
                      <th key={tier.name} className="py-3.5 px-6 text-white">
                        {tier.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-sm">
                  {pricingFeatureRows.map((row) => (
                    <tr key={row} className="hover:bg-white/[0.02]">
                      <td className="py-3.5 px-6 font-medium text-zinc-400">
                        {row}
                      </td>
                      {pricingTiers.map((tier) => (
                        <td
                          key={`${tier.name}-${row}`}
                          className="py-3.5 px-6 text-zinc-200"
                        >
                          {tier.features[row]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>

        {/* Per-Service Starting at ₹X Guidance */}
        <Reveal delay={0.2}>
          <div className="mt-8 rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <h3 className="font-display text-base font-semibold text-white">
                Per-Service Starting Guidance
              </h3>
              <span className="font-mono text-[11px] text-zinc-500">
                Click any service to inquire
              </span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {services.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onSelectTier(s.title, "")}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-surface-deep/70 px-4 py-3 text-left hover:border-blue-500/40 transition-colors group"
                >
                  <span className="text-sm font-medium text-zinc-200 group-hover:text-white">
                    {s.title}
                  </span>
                  <span className="font-mono text-xs text-blue-400 shrink-0">
                    {s.startingAt}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
