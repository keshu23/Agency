"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Instagram,
  Facebook,
  Linkedin,
  Twitter,
  Mail,
  Phone,
  MapPin,
  ArrowUp,
} from "lucide-react";
import { Brand } from "@/components/Logo";
import { agency, navLinks, services } from "@/data/siteConfig";
import { scrollToSection } from "@/lib/scroll";

const socialIcons = { Instagram, Facebook, Linkedin, Twitter };

export default function Footer() {
  const pathname = usePathname();
  const router = useRouter();

  const handleHashLink = (e, hash) => {
    e.preventDefault();
    if (pathname === "/") {
      scrollToSection(hash);
    } else {
      router.push(`/${hash}`);
    }
  };

  return (
    <footer className="relative border-t border-white/[0.06] bg-surface-deep/40">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.8fr_1fr_1.2fr]">
          <div>
            <Brand />
            <p className="mt-5 text-sm text-zinc-400 leading-relaxed max-w-xs">
              A digital agency founded by three friends — helping businesses
              grow through technology, creativity and digital strategy.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {agency.socials.map((s) => {
                const Icon = socialIcons[s.icon];
                return (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    title={s.label}
                    className="w-9 h-9 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-zinc-500 hover:text-white hover:border-blue-500/50 transition-all duration-300"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <nav aria-label="Footer">
            <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-500 mb-5">
              Explore
            </h3>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={pathname === "/" ? l.href : `/${l.href}`}
                    onClick={(e) => handleHashLink(e, l.href)}
                    className="text-sm text-zinc-400 hover:text-white transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-500 mb-5">
              Services
            </h3>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s.title}>
                  <a
                    href={pathname === "/" ? "#services" : "/#services"}
                    onClick={(e) => handleHashLink(e, "#services")}
                    className="text-sm text-zinc-400 hover:text-white transition-colors"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-500 mb-5">
              Get in Touch
            </h3>
            <ul className="space-y-4 text-sm text-zinc-400">
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                <a
                  href={`mailto:${agency.email}`}
                  className="hover:text-white transition-colors"
                >
                  {agency.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                <a
                  href={agency.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {agency.whatsappDisplay} (WhatsApp ·{" "}
                  {agency.whatsappContactName})
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                <span>{agency.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-7 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-zinc-500">
            <p>
              &copy; {new Date().getFullYear()} {agency.name}. All rights
              reserved.
            </p>
            <div className="flex items-center gap-4">
              <Link
                href="/privacy-policy"
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-of-service"
                className="hover:text-white transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
          <button
            type="button"
            onClick={() =>
              window.__lenis
                ? window.__lenis.scrollTo(0, { duration: 1.2 })
                : window.scrollTo({ top: 0, behavior: "smooth" })
            }
            className="inline-flex items-center gap-2 text-xs text-zinc-500 hover:text-white transition-colors"
            aria-label="Back to top"
          >
            Back to top
            <span className="w-8 h-8 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center">
              <ArrowUp className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
