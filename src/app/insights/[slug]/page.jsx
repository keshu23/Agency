import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, BookOpen } from "lucide-react";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import WhatsAppButton from "@/components/site/WhatsAppButton";
import { insightPosts, SITE_URL } from "@/data/siteConfig";

export function generateStaticParams() {
  return insightPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = insightPosts.find((p) => p.slug === slug);
  if (!post) {
    return { title: "Insight Not Found" };
  }
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `${SITE_URL}/insights/${post.slug}` },
  };
}

export default async function InsightDetailPage({ params }) {
  const { slug } = await params;
  const post = insightPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="bg-[#07080B] text-zinc-200 min-h-screen overflow-x-clip">
      <Navbar />
      <main className="pt-32 pb-24 max-w-3xl mx-auto px-5 sm:px-8">
        <Link
          href="/#insights"
          className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-zinc-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Insights
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3 text-xs">
          <span className="font-mono uppercase tracking-[0.2em] text-blue-400">
            {post.category}
          </span>
          <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-zinc-300">
            {post.dateLabel}
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500">
            <BookOpen className="w-3.5 h-3.5 text-violet-400" />
            {post.readTime}
          </span>
        </div>

        <h1 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
          {post.title}
        </h1>
        <p className="mt-5 text-base sm:text-lg text-zinc-400 leading-relaxed">
          {post.excerpt}
        </p>

        <div className="mt-10 rounded-3xl border border-dashed border-white/15 bg-surface-deep/70 p-6 sm:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-400">
            Draft Article Scaffold — Full Post Coming Soon
          </p>
          <h2 className="mt-3 font-display text-xl font-semibold text-white">
            Planned Outline
          </h2>
          <ul className="mt-4 space-y-3 text-sm sm:text-base text-zinc-300 list-disc pl-5">
            {post.outline.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>

          <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-zinc-400">
              Want to discuss this topic for your business right now?
            </p>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-xs font-semibold text-white hover:from-blue-500 hover:to-violet-500 transition-all"
            >
              Talk to Our Founders
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
