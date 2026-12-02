import { Reveal } from "@/components/Reveal";

export const SectionHeading = ({ eyebrow, title, sub }) => (
    <Reveal className="max-w-3xl">
        {eyebrow && (
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-blue-400 mb-4">
                {eyebrow}
            </p>
        )}
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
            {title}
        </h2>
        {sub && (
            <p className="mt-4 text-base text-zinc-400 leading-relaxed">{sub}</p>
        )}
    </Reveal>
);
