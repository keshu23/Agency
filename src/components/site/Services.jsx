import {
    Code2,
    Smartphone,
    Share2,
    Headphones,
    Video,
    Palette,
    Check,
    ArrowUpRight,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { services } from "@/data/siteConfig";

const icons = { Code2, Smartphone, Share2, Headphones, Video, Palette };

export default function Services({ onDiscuss }) {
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
                    sub="Everything your business needs to grow online — planned, built and managed by the same people you talk to."
                />
                <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {services.map((s, i) => {
                        const Icon = icons[s.icon];
                        return (
                            <Reveal key={s.title} delay={i * 0.07} className="h-full">
                                <article className="card-hover h-full rounded-2xl border border-white/[0.08] bg-gradient-to-b from-surface-card/80 to-surface-deep/60 p-7 flex flex-col">
                                    <div className="flex items-start justify-between mb-5">
                                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600/20 to-violet-600/20 border border-white/10 flex items-center justify-center">
                                            <Icon className="w-5 h-5 text-blue-400" />
                                        </div>
                                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600 border border-white/[0.08] rounded-full px-3 py-1">
                                            {s.tag}
                                        </span>
                                    </div>
                                    <h3 className="font-display text-xl font-semibold text-white">
                                        {s.title}
                                    </h3>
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
                                    <button
                                        onClick={() => onDiscuss(s.title)}
                                        className="group mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                                    >
                                        Discuss This Service
                                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                    </button>
                                </article>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
