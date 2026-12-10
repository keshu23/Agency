import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { insightPosts } from "@/data/siteConfig";

export default function Insights() {
  return (
    <section
      id="insights"
      className="relative py-24 lg:py-32 border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Insights & Notes"
          title={
            <>
              Playbooks from{" "}
              <span className="text-gradient">our engineering &amp; creative desk</span>
            </>
          }
          sub="Upcoming guides and founder notes on scoping MVPs, conversion UX, and scaling digital operations."
        />

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {insightPosts.map((post, idx) => (
            <Reveal key={post.slug} delay={idx * 0.08} className="h-full">
              <article className="card-hover h-full rounded-3xl border border-white/[0.08] bg-surface-deep/70 p-7 flex flex-col">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono uppercase tracking-[0.18em] text-blue-400">
                    {post.category}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-zinc-400">
                    {post.dateLabel}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-semibold text-white leading-snug">
                  {post.title}
                </h3>

                <p className="mt-3 text-sm text-zinc-400 leading-relaxed flex-1">
                  {post.excerpt}
                </p>

                <div className="mt-6 pt-5 border-t border-white/[0.07] flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500">
                    <BookOpen className="w-3.5 h-3.5 text-violet-400" />
                    {post.readTime}
                  </span>
                  <Link
                    href={`/insights/${post.slug}`}
                    className="group inline-flex items-center gap-1 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    Read Preview
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
