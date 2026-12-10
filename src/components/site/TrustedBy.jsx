import { trustedBy } from "@/data/siteConfig";

export default function TrustedBy() {
  return (
    <section
      aria-label="Trusted by client partners"
      className="relative border-t border-white/[0.06] bg-[#07080B] py-10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="shrink-0">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-500">
            Trusted By Teams
          </p>
          <p className="text-xs text-zinc-600 mt-1">
            Client logo slots (placeholders)
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 flex-1 max-w-4xl">
          {trustedBy.map((item, idx) => (
            <div
              key={item.id}
              className="flex items-center gap-3 rounded-2xl border border-dashed border-white/[0.1] bg-white/[0.02] px-4 py-3 text-zinc-400"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="w-6 h-6 shrink-0 text-zinc-500"
              >
                <rect
                  x="3"
                  y="3"
                  width="18"
                  height="18"
                  rx="5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <circle
                  cx={9 + (idx % 2) * 6}
                  cy="12"
                  r="2.5"
                  fill="currentColor"
                  opacity="0.7"
                />
              </svg>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-zinc-300 truncate">
                  {item.name}
                </p>
                <p className="font-mono text-[10px] text-zinc-500 truncate">
                  {item.sector}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
