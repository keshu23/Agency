import { Github, Linkedin } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { founders } from "@/data/siteConfig";

export default function Team() {
  return (
    <section
      id="team"
      className="relative py-24 lg:py-32 border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our Team"
          title={
            <>
              The three friends{" "}
              <span className="text-gradient">behind the agency</span>
            </>
          }
          sub="No account managers, no hand-offs — you work directly with the founders on every project."
        />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {founders.map((f, i) => (
            <Reveal key={f.name} delay={i * 0.1} className="h-full">
              <article className="group card-hover h-full rounded-3xl border border-white/[0.08] bg-surface-deep/70 overflow-hidden flex flex-col">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={f.photo}
                    alt={`${f.name}, ${f.badge} portrait`}
                    width={800}
                    height={1000}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 scale-[1.02] group-hover:scale-105 transition-all duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D13] via-transparent to-transparent opacity-80 pointer-events-none" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(59,130,246,0.14),transparent_55%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                  <span className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-[0.2em] text-blue-300 bg-[#07080B]/70 backdrop-blur border border-white/10 rounded-full px-3 py-1.5">
                    {f.badge}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-display text-xl font-semibold text-white">
                    {f.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-violet-400">
                    {f.role}
                  </p>
                  <p className="mt-3 text-sm text-zinc-400 leading-relaxed flex-1">
                    {f.bio}
                  </p>
                  <div className="mt-5 pt-4 border-t border-white/[0.07] flex items-center gap-2.5">
                    <a
                      href={f.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${f.name} on LinkedIn`}
                      title={
                        f.linksArePlaceholder
                          ? `${f.name} LinkedIn (Placeholder — update URL)`
                          : `${f.name} on LinkedIn`
                      }
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-zinc-300 hover:text-white hover:border-blue-500/50 transition-colors"
                    >
                      <Linkedin className="w-3.5 h-3.5 text-blue-400" />
                      LinkedIn
                    </a>
                    <a
                      href={f.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${f.name} on GitHub`}
                      title={
                        f.linksArePlaceholder
                          ? `${f.name} GitHub (Placeholder — update URL)`
                          : `${f.name} on GitHub`
                      }
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-zinc-300 hover:text-white hover:border-violet-500/50 transition-colors"
                    >
                      <Github className="w-3.5 h-3.5 text-violet-400" />
                      GitHub
                    </a>
                  </div>
                </div>
                <div className="h-1 w-full bg-gradient-to-r from-blue-600 via-violet-600 to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
