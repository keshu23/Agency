import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Brand } from "@/components/Logo";
import { navLinks } from "@/data/siteConfig";
import { scrollToSection } from "@/lib/scroll";

export default function Navbar() {
    const [open, setOpen] = useState(false);

    const go = (e, href) => {
        e.preventDefault();
        setOpen(false);
        scrollToSection(href);
    };

    return (
        <header className="fixed top-0 inset-x-0 z-50 glass border-b border-white/10">
            <nav
                aria-label="Main navigation"
                className="max-w-7xl mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between"
            >
                <a
                    href="#home"
                    onClick={(e) => go(e, "#home")}
                    className="shrink-0"
                >
                    <Brand />
                </a>
                <div className="hidden lg:flex items-center gap-8">
                    {navLinks.map((l) => (
                        <a
                            key={l.href}
                            href={l.href}
                            onClick={(e) => go(e, l.href)}
                            className="text-sm text-zinc-400 hover:text-white transition-colors"
                        >
                            {l.label}
                        </a>
                    ))}
                </div>
                <div className="hidden lg:block">
                    <a
                        href="#contact"
                        onClick={(e) => go(e, "#contact")}
                        className="group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(59,130,246,0.35)] transition-all duration-300 hover:shadow-[0_8px_40px_rgba(139,92,246,0.5)] hover:scale-[1.03]"
                    >
                        Let&apos;s Talk
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                </div>
                <button
                    className="lg:hidden text-zinc-300 p-2"
                    onClick={() => setOpen(!open)}
                    aria-label="Toggle navigation menu"
                    aria-expanded={open}
                >
                    {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </nav>
            {open && (
                <div className="lg:hidden border-t border-white/10 bg-[#0B0D13]/95 backdrop-blur-xl px-5 py-4 flex flex-col gap-1">
                    {navLinks.map((l) => (
                        <a
                            key={l.href}
                            href={l.href}
                            onClick={(e) => go(e, l.href)}
                            className="px-3 py-3 rounded-lg text-sm text-zinc-300 hover:bg-white/5 hover:text-white transition-colors"
                        >
                            {l.label}
                        </a>
                    ))}
                    <a
                        href="#contact"
                        onClick={(e) => go(e, "#contact")}
                        className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white"
                    >
                        Let&apos;s Talk
                        <ArrowUpRight className="w-4 h-4" />
                    </a>
                </div>
            )}
        </header>
    );
}
