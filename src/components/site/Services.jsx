"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  Smartphone,
  Share2,
  Headphones,
  Video,
  Palette,
  Check,
  ArrowUpRight,
  ChevronDown,
  Clock,
  Cpu,
  FolderKanban,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { projects, services } from "@/data/siteConfig";

const icons = { Code2, Smartphone, Share2, Headphones, Video, Palette };

export default function Services({ onDiscuss, onInspectProject }) {
  const [expandedId, setExpandedId] = useState(services[0]?.id || null);

  const toggleDeepDive = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const activeService = services.find((s) => s.id === expandedId) || null;
  const relatedProject = activeService
    ? projects.find((p) => p.id === activeService.relatedProjectId)
    : null;

  return (
    <section id="services" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="What We Do"
          title={
            <>
              Six services.{" "}
              <span className="text-gradient">One dedicated team.</span>
            </>
          }
          sub="Everything your business needs to grow online — select any service to inspect its full deliverables, typical timeline, tech stack, and related case study."
        />

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => {
            const Icon = icons[s.icon];
            const isOpen = expandedId === s.id;
            return (
              <Reveal key={s.id} delay={i * 0.06} className="h-full">
                <article
                  className={`card-hover h-full rounded-2xl border bg-gradient-to-b from-surface-card/80 to-surface-deep/60 p-7 flex flex-col transition-colors ${
                    isOpen
                      ? "border-blue-500/50 shadow-[0_0_0_1px_rgba(59,130,246,0.2)]"
                      : "border-white/[0.08]"
                  }`}
                >
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600/20 to-violet-600/20 border border-white/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-blue-400" />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400 border border-white/[0.08] rounded-full px-3 py-1">
                      {s.tag}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white">
                    {s.title}
                  </h3>
                  <p className="mt-1.5 font-mono text-[11px] text-violet-400">
                    {s.timeline} · {s.startingAt}
                  </p>
                  <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">
                    {s.description}
                  </p>
                  <ul className="mt-5 space-y-2.5 flex-1">
                    {s.deliverables.map((d) => (
                      <li
                        key={d}
                        className="flex items-start gap-2.5 text-sm text-zinc-300"
                      >
                        <Check className="w-4 h-4 text-violet-400 mt-0.5 shrink-0" />
                        {d}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 pt-5 border-t border-white/[0.07] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => toggleDeepDive(s.id)}
                      aria-expanded={isOpen}
                      aria-controls="service-deep-dive-panel"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-300 hover:text-white transition-colors"
                    >
                      {isOpen ? "Hide Deep Dive" : "Service Deep Dive"}
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-blue-400" : ""
                        }`}
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDiscuss(s.title)}
                      className="group inline-flex items-center gap-1 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      Discuss
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {activeService && (
            <motion.div
              id="service-deep-dive-panel"
              key={activeService.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mt-8 rounded-3xl border border-blue-500/30 bg-surface-deep/90 p-6 sm:p-8 shadow-[0_24px_70px_-30px_rgba(59,130,246,0.3)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-blue-400">
                    Service Deep Dive · {activeService.tag}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white">
                    {activeService.title}
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs text-zinc-200">
                    <Clock className="w-3.5 h-3.5 text-blue-400" />
                    Typical Timeline: {activeService.timeline}
                  </span>
                  <button
                    type="button"
                    onClick={() => onDiscuss(activeService.title)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2 text-xs font-semibold text-white hover:from-blue-500 hover:to-violet-500 transition-all"
                  >
                    Request Scope for {activeService.title}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="mt-6 grid lg:grid-cols-3 gap-6">
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400 mb-3">
                    Full Deliverables Checklist
                  </h4>
                  <ul className="space-y-2.5">
                    {activeService.deepDiveDeliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-zinc-300"
                      >
                        <Check className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 flex flex-col justify-between">
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400 mb-3 flex items-center gap-2">
                      <Cpu className="w-3.5 h-3.5 text-violet-400" />
                      Tech Stack &amp; Tooling
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {activeService.techStack.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-zinc-200"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-white/[0.06]">
                    <p className="text-xs text-zinc-500">Indicative Investment</p>
                    <p className="mt-1 font-display text-lg font-semibold text-white">
                      {activeService.startingAt}
                    </p>
                  </div>
                </div>

                {relatedProject && (
                  <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 flex flex-col justify-between">
                    <div>
                      <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400 mb-3 flex items-center gap-2">
                        <FolderKanban className="w-3.5 h-3.5 text-blue-400" />
                        Related Case Study
                      </h4>
                      <p className="font-display text-base font-semibold text-white">
                        {relatedProject.title}
                      </p>
                      <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                        {relatedProject.problem}
                      </p>
                      <p className="mt-2 text-xs text-zinc-300 leading-relaxed">
                        <span className="text-emerald-400 font-medium">
                          Outcome:{" "}
                        </span>
                        {relatedProject.outcome}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onInspectProject && onInspectProject(relatedProject.id)
                      }
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      Open Case Study Details
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
