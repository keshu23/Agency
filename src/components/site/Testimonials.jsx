import { Quote, Star } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { testimonials } from "@/data/siteConfig";

export default function Testimonials() {
  // Do not render an empty or placeholder-invented testimonials section.
  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  return (
    <section
      id="testimonials"
      className="relative py-24 lg:py-32 border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title={
            <>
              What working with us{" "}
              <span className="text-gradient">feels like</span>
            </>
          }
          sub="Feedback from teams we've partnered with across web, mobile and creative."
        />

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <Reveal key={t.author} delay={i * 0.1} className="h-full">
              <figure className="card-hover h-full rounded-3xl border border-white/[0.08] bg-surface-deep/70 p-7 flex flex-col">
                <Quote className="w-7 h-7 text-violet-500/70" />
                {t.rating && (
                  <div className="flex gap-1 mt-4">
                    {Array.from({ length: t.rating }).map((_, s) => (
                      <Star
                        key={s}
                        className="w-3.5 h-3.5 text-amber-400 fill-amber-400"
                      />
                    ))}
                  </div>
                )}
                <blockquote className="mt-4 text-sm text-zinc-300 leading-relaxed flex-1">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 pt-5 border-t border-white/[0.07] flex items-center gap-3">
                  {t.photo && (
                    <img
                      src={t.photo}
                      alt={`${t.author} portrait`}
                      width={44}
                      height={44}
                      loading="lazy"
                      decoding="async"
                      className="w-11 h-11 rounded-full object-cover border border-white/10 shrink-0"
                    />
                  )}
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {t.author}
                    </p>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      {t.role}
                      {t.company ? ` · ${t.company}` : ""}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
