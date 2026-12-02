import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { projects } from "@/data/siteConfig";

export default function Portfolio() {
  const [filter, setFilter] = useState("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    []
  );

  const visible =
    filter === "All"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <section
      id="portfolio"
      className="relative py-24 lg:py-32 border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our Work"
          title={
            <>
              Selected projects,{" "}
              <span className="text-gradient">built to perform</span>
            </>
          }
          sub="A look at the products, brands and campaigns we craft across web, mobile and creative."
        />

        <Reveal delay={0.12}>
          <div className="mt-10 flex flex-wrap gap-2.5">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`rounded-full px-5 py-2 text-xs font-medium border transition-all duration-300 ${
                  filter === c
                    ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white border-transparent shadow-[0_6px_24px_rgba(59,130,246,0.35)]"
                    : "border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white hover:border-white/25"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div
          layout
          className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <motion.article
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35 }}
                className="group card-hover rounded-3xl border border-white/[0.08] bg-surface-deep/70 overflow-hidden"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={p.image_url}
                    alt={p.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D13] via-transparent to-transparent pointer-events-none" />
                </div>
                <div className="p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-blue-400">
                    {p.category}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-white leading-snug">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                    {p.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
