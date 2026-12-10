"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Lock,
  Sparkles,
  Wrench,
  Target,
  X,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { projects } from "@/data/siteConfig";

export default function Portfolio({
  selectedProjectId,
  onClearSelectedProject,
  onDiscuss,
}) {
  const [filter, setFilter] = useState("All");
  const [activeProject, setActiveProject] = useState(null);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    []
  );

  const visible =
    filter === "All"
      ? projects
      : projects.filter((p) => p.category === filter);

  useEffect(() => {
    if (selectedProjectId) {
      const found = projects.find((p) => p.id === selectedProjectId);
      if (found) {
        setFilter("All");
        setActiveProject(found);
      }
    }
  }, [selectedProjectId]);

  const closeModal = () => {
    setActiveProject(null);
    if (onClearSelectedProject) onClearSelectedProject();
  };

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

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
          sub="Click any project to inspect the problem statement, what we built, stack details, and outcome."
        />

        <Reveal delay={0.12}>
          <div className="mt-10 flex flex-wrap gap-2.5">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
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
                className="group card-hover rounded-3xl border border-white/[0.08] bg-surface-deep/70 overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setActiveProject(p)}
                  className="text-left flex flex-col h-full focus:outline-none"
                  aria-label={`Inspect case study: ${p.title}`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={p.image_url}
                      alt={`${p.title} mockup preview`}
                      width={800}
                      height={600}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D13] via-transparent to-transparent pointer-events-none" />
                    <div className="absolute top-3.5 right-3.5">
                      {p.liveUrl ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 backdrop-blur border border-emerald-400/30 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                          <ExternalLink className="w-3 h-3" />
                          Live
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#07080B]/80 backdrop-blur border border-white/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-300">
                          <Lock className="w-3 h-3 text-violet-400" />
                          NDA
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-blue-400">
                        {p.category}
                      </p>
                      <span className="font-mono text-[10px] text-zinc-500">
                        Case Study
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-semibold text-white leading-snug group-hover:text-blue-300 transition-colors">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                      {p.description}
                    </p>
                    <div className="mt-4 pt-4 border-t border-white/[0.06] space-y-2 text-xs">
                      <p className="text-zinc-400 line-clamp-2">
                        <span className="font-mono uppercase tracking-wider text-zinc-500 mr-1.5">
                          Problem:
                        </span>
                        {p.problem}
                      </p>
                      <p className="text-zinc-300 line-clamp-2">
                        <span className="font-mono uppercase tracking-wider text-violet-400 mr-1.5">
                          Outcome:
                        </span>
                        {p.outcome}
                      </p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 group-hover:text-blue-300">
                      View Case Study
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-3xl border border-white/15 bg-[#0B0D13] overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.85)] my-auto"
            >
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#07080B]/85 border border-white/15 flex items-center justify-center text-zinc-300 hover:text-white hover:border-white/30 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08]">
                <img
                  src={activeProject.image_url}
                  alt={`${activeProject.title} full mockup`}
                  width={1200}
                  height={675}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D13] via-transparent to-transparent pointer-events-none" />
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-400">
                      {activeProject.category}
                    </p>
                    <h3
                      id="project-modal-title"
                      className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white"
                    >
                      {activeProject.title}
                    </h3>
                  </div>
                  {activeProject.liveUrl ? (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-4 py-1.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/25 transition-colors"
                    >
                      Visit Live Project
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] border border-white/15 px-4 py-1.5 font-mono text-xs uppercase tracking-wider text-zinc-300">
                      <Lock className="w-3.5 h-3.5 text-violet-400" />
                      Client NDA · Concept Case Study
                    </span>
                  )}
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-400 mb-2">
                      <Target className="w-3.5 h-3.5" />
                      Problem
                    </div>
                    <p className="text-sm text-zinc-300 leading-relaxed">
                      {activeProject.problem}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-violet-400 mb-2">
                      <Wrench className="w-3.5 h-3.5" />
                      What Was Built
                    </div>
                    <p className="text-sm text-zinc-300 leading-relaxed">
                      {activeProject.built}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400 mb-2">
                      <Sparkles className="w-3.5 h-3.5" />
                      Outcome
                    </div>
                    <p className="text-sm text-zinc-300 leading-relaxed">
                      {activeProject.outcome}
                    </p>
                  </div>
                </div>

                {activeProject.techStack?.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 mr-1">
                      Stack:
                    </span>
                    {activeProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08]">
                  <p className="text-xs text-zinc-500">
                    Want something similar for your business?
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      const svc = activeProject.serviceTitle;
                      closeModal();
                      if (onDiscuss) onDiscuss(svc);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:from-blue-500 hover:to-violet-500 transition-all"
                  >
                    Start a Similar Project
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
