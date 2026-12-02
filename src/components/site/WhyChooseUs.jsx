import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { whyChooseUs } from "@/data/siteConfig";

export default function WhyChooseUs() {
    return (
        <section className="relative py-24 lg:py-32 border-t border-white/[0.06]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
                <SectionHeading
                    eyebrow="Why Choose Us"
                    title={
                        <>
                            Built for trust,{" "}
                            <span className="text-gradient">designed for growth</span>
                        </>
                    }
                    sub="Six reasons businesses choose to grow with us."
                />
                <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {whyChooseUs.map((w, i) => {
                        const Icon = w.icon;
                        return (
                            <Reveal key={w.title} delay={i * 0.06} className="h-full">
                                <div className="card-hover h-full rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-11 h-11 shrink-0 rounded-xl bg-gradient-to-br from-blue-600/20 to-violet-600/20 border border-white/10 flex items-center justify-center">
                                            <Icon className="w-5 h-5 text-blue-400" />
                                        </div>
                                        <span className="font-mono text-xs text-zinc-600">
                                            {String(i + 1).padStart(2, "0")}
                                        </span>
                                    </div>
                                    <h3 className="font-display text-lg font-semibold text-white">
                                        {w.title}
                                    </h3>
                                    <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">
                                        {w.text}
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
