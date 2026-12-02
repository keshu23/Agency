import { Reveal } from "@/components/Reveal";
import { about } from "@/data/siteConfig";

export default function About() {
    return (
        <section
            id="about"
            className="relative py-24 lg:py-32 border-t border-white/[0.06]"
        >
            <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-14 lg:gap-20 items-start">
                <div>
                    <Reveal>
                        <p className="font-mono text-xs uppercase tracking-[0.25em] text-blue-400 mb-4">
                            About Us
                        </p>
                        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12] text-white">
                            Three Minds.{" "}
                            <span className="text-gradient">One Vision.</span>
                            <br /> Endless Possibilities.
                        </h2>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <p className="mt-6 text-base lg:text-lg text-zinc-400 leading-relaxed">
                            {about.p1}
                        </p>
                        <p className="mt-4 text-base text-zinc-400 leading-relaxed">
                            {about.p2}
                        </p>
                    </Reveal>
                    <Reveal delay={0.18}>
                        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
                            {about.stats.map((s) => (
                                <div
                                    key={s.label}
                                    className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 text-center"
                                >
                                    <p className="font-display text-2xl sm:text-3xl font-bold text-gradient">
                                        {s.value}
                                    </p>
                                    <p className="mt-1 text-[11px] sm:text-xs text-zinc-500 leading-snug">
                                        {s.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>
                <div className="grid sm:grid-cols-2 gap-4 lg:pt-14">
                    {about.values.map((v, i) => {
                        const Icon = v.icon;
                        return (
                            <Reveal key={v.title} delay={i * 0.08} className="h-full">
                                <div className="card-hover h-full rounded-2xl border border-white/[0.08] bg-surface-deep/70 p-6">
                                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600/20 to-violet-600/20 border border-white/10 flex items-center justify-center mb-4">
                                        <Icon className="w-4 h-4 text-violet-400" />
                                    </div>
                                    <h3 className="font-display text-base font-semibold text-white">
                                        {v.title}
                                    </h3>
                                    <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                                        {v.text}
                                    </p>
                                </div>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
