import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Compass, Sparkles, ChevronDown } from "lucide-react";
import { scrollToSection } from "@/lib/scroll";
import { hero } from "@/data/siteConfig";

export default function Hero() {
    const ref = useRef(null);
    const mx = useMotionValue(0);
    const my = useMotionValue(0);
    const sx = useSpring(mx, { stiffness: 55, damping: 16 });
    const sy = useSpring(my, { stiffness: 55, damping: 16 });
    const rotateX = useTransform(sy, [-0.5, 0.5], [7, -7]);
    const rotateY = useTransform(sx, [-0.5, 0.5], [-9, 9]);

    const onMove = (e) => {
        if (!ref.current) return;
        const r = ref.current.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
    };

    return (
        <section
            id="home"
            ref={ref}
            onMouseMove={onMove}
            className="relative min-h-screen flex items-center overflow-hidden pt-32 pb-24 lg:pt-28"
        >
            <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,black,transparent)] pointer-events-none" />
            <div className="absolute -top-40 -left-40 w-[560px] h-[560px] rounded-full bg-blue-600/20 blur-[140px] pointer-events-none" />
            <div className="absolute top-1/3 -right-48 w-[620px] h-[620px] rounded-full bg-violet-600/20 blur-[150px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-[1.05fr_0.95fr] gap-14 lg:gap-12 items-center w-full relative">
                <div>
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 mb-7"
                    >
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse-dot" />
                        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400">
                            Digital Agency · Founded by Three Friends
                        </span>
                    </motion.div>

                    <h1 className="font-display font-extrabold tracking-tight leading-[1.07] text-4xl sm:text-5xl lg:text-6xl text-white">
                        {hero.lines.map((line, i) => (
                            <span key={i} className="block overflow-hidden pb-1.5 -mb-1.5">
                                <motion.span
                                    className={`block ${line.gradient ? "text-gradient" : ""}`}
                                    initial={{ y: "112%" }}
                                    animate={{ y: "0%" }}
                                    transition={{
                                        duration: 0.9,
                                        delay: 0.12 + i * 0.13,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                >
                                    {line.text}
                                </motion.span>
                            </span>
                        ))}
                    </h1>

                    <motion.p
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.55 }}
                        className="mt-6 max-w-xl text-base sm:text-lg text-zinc-400 leading-relaxed"
                    >
                        {hero.sub}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.7 }}
                        className="mt-9 flex flex-wrap items-center gap-4"
                    >
                        <button
                            onClick={() => scrollToSection("#contact")}
                            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_40px_rgba(59,130,246,0.4)] transition-all duration-300 hover:shadow-[0_10px_50px_rgba(139,92,246,0.55)] hover:scale-[1.03]"
                        >
                            Start Your Project
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </button>
                        <button
                            onClick={() => scrollToSection("#services")}
                            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-zinc-200 transition-all duration-300 hover:border-blue-400/50 hover:text-white hover:bg-white/[0.06]"
                        >
                            <Compass className="w-4 h-4 text-blue-400" />
                            Explore Our Services
                        </button>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.95, duration: 0.8 }}
                        className="mt-9 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.22em] text-zinc-500"
                    >
                        <Sparkles className="w-3.5 h-3.5 text-violet-400" />
                        {hero.trustLine}
                    </motion.p>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.94, y: 24 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="relative [perspective:1200px]"
                >
                    <motion.div
                        style={{ rotateX, rotateY }}
                        className="relative"
                    >
                        <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-blue-600/25 via-transparent to-violet-600/25 blur-2xl pointer-events-none" />
                        <div className="relative rounded-[1.75rem] overflow-hidden border border-white/10 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.85)]">
                            <img
                                src={hero.image}
                                alt="Abstract 3D chrome sculpture with blue and violet glow representing Agency0101 digital craft"
                                width={1200}
                                height={900}
                                fetchPriority="high"
                                decoding="async"
                                className="w-full aspect-[4/3] object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#07080B]/70 via-transparent to-transparent pointer-events-none" />
                        </div>
                        <div className="absolute -bottom-5 -left-3 sm:-left-8 glass border border-white/10 rounded-2xl px-4 py-3 shadow-xl animate-float">
                            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-blue-400">
                                Core Services
                            </p>
                            <p className="text-sm font-semibold text-white mt-0.5">
                                Web · App · Social · Video
                            </p>
                        </div>
                        <div
                            className="absolute -top-4 -right-2 sm:-right-6 glass border border-white/10 rounded-2xl px-4 py-3 shadow-xl animate-float"
                            style={{ animationDelay: "1.4s" }}
                        >
                            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-violet-400">
                                The Team
                            </p>
                            <p className="text-sm font-semibold text-white mt-0.5">
                                3 Founders · 1 Vision
                            </p>
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            <button
                onClick={() => scrollToSection("#services")}
                aria-label="Scroll to services"
                className="hidden lg:flex absolute bottom-7 left-1/2 -translate-x-1/2 flex-col items-center gap-1.5 text-zinc-600 hover:text-zinc-400 transition-colors"
            >
                <span className="font-mono text-[10px] uppercase tracking-[0.3em]">
                    Scroll
                </span>
                <ChevronDown className="w-4 h-4 animate-bounce" />
            </button>
        </section>
    );
}
