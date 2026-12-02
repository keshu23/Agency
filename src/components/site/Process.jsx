import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { processSteps } from "@/data/siteConfig";

export default function Process() {
    return (
        <section
            id="process"
            className="relative py-24 lg:py-32 border-t border-white/[0.06]"
        >
            <div className="max-w-5xl mx-auto px-5 sm:px-8">
                <SectionHeading
                    eyebrow="Our Process"
                    title={
                        <>
                            From first call to launch —{" "}
                            <span className="text-gradient">five clear steps</span>
                        </>
                    }
                    sub="A simple, transparent workflow so you always know what happens next."
                />
                <div className="mt-14 relative">
                    <div className="absolute left-[27px] sm:left-[31px] top-3 bottom-3 w-px bg-gradient-to-b from-blue-500/50 via-violet-500/40 to-transparent" />
                    <div className="space-y-8">
                        {processSteps.map((step, i) => (
                            <Reveal key={step.step} delay={i * 0.06}>
                                <div className="relative flex gap-5 sm:gap-7">
                                    <div className="relative z-10 w-14 h-14 sm:w-16 sm:h-16 shrink-0 rounded-2xl bg-surface-card border border-white/10 flex items-center justify-center font-display text-lg font-bold text-gradient shadow-[0_0_25px_rgba(59,130,246,0.12)]">
                                        {step.step}
                                    </div>
                                    <div className="pt-1.5 pb-2">
                                        <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
                                            {step.title}
                                        </h3>
                                        <p className="mt-2 text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl">
                                            {step.detail}
                                        </p>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
