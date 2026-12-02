import { marqueeItems } from "@/data/siteConfig";

export default function Marquee() {
    const row = (hidden) => (
        <div aria-hidden={hidden || undefined} className="flex items-center shrink-0">
            {marqueeItems.map((item, i) => (
                <span key={i} className="flex items-center shrink-0">
                    <span className="font-mono text-xs uppercase tracking-[0.3em] text-zinc-500 px-6 whitespace-nowrap">
                        {item}
                    </span>
                    <span className="w-1.5 h-1.5 rotate-45 bg-violet-500/60 shrink-0" />
                </span>
            ))}
        </div>
    );

    return (
        <section
            aria-label="Our disciplines"
            className="relative border-y border-white/[0.06] bg-surface-deep/50 py-5 overflow-hidden"
        >
            <div className="flex w-max animate-marquee">
                {row(false)}
                {row(true)}
            </div>
            <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#07080B] to-transparent pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#07080B] to-transparent pointer-events-none" />
        </section>
    );
}
