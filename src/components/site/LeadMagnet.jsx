"use client";

import { useState } from "react";
import { toast } from "sonner";
import { CheckCircle2, Download, FileCheck2, Loader2 } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { trackEvent } from "@/lib/analytics";

export default function LeadMagnet() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [downloadData, setDownloadData] = useState(null);

  const handleCapture = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/lead-magnet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          name: name.trim(),
          company_website: honeypot,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        const msg = json.error || "Unable to unlock checklist right now.";
        setError(msg);
        toast.error(msg);
        return;
      }

      setDownloadData({
        url: json.downloadUrl,
        fileName: json.fileName,
      });
      trackEvent("lead_magnet_download", {
        resource_name: "Free Website Audit Checklist",
      });
      toast.success("Checklist unlocked! Your download is ready.");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="audit-checklist"
      className="relative py-20 lg:py-24 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-blue-500/25 bg-gradient-to-br from-blue-600/12 via-surface-deep to-violet-600/12 p-7 sm:p-11">
            <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-blue-300">
                  <FileCheck2 className="w-3.5 h-3.5" />
                  Free Resource
                </span>
                <h2 className="mt-4 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
                  Get Our Free{" "}
                  <span className="text-gradient">Website Audit Checklist</span>
                </h2>
                <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed max-w-xl">
                  A practical 30-point checklist covering speed, Core Web Vitals,
                  SEO, mobile UX, and lead-conversion leaks — the exact list our
                  founders run before every launch.
                </p>
              </div>

              <div>
                {downloadData ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center"
                  >
                    <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-3" />
                    <h3 className="font-display text-lg font-semibold text-white">
                      Your Checklist Is Ready
                    </h3>
                    <p className="mt-1.5 text-xs text-zinc-300">
                      Click below to download or open the printable 30-point
                      audit checklist.
                    </p>
                    <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={downloadData.url}
                        download={downloadData.fileName}
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:from-blue-500 hover:to-violet-500 transition-all"
                      >
                        <Download className="w-4 h-4" />
                        Download Checklist
                      </a>
                      <a
                        href={downloadData.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-zinc-200 hover:text-white transition-colors"
                      >
                        View in Browser
                      </a>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleCapture}
                    noValidate
                    className="rounded-2xl border border-white/10 bg-[#07080B]/70 p-5 sm:p-6 space-y-3.5"
                  >
                    <div
                      aria-hidden="true"
                      className="absolute -left-[9999px] w-px h-px overflow-hidden"
                    >
                      <label htmlFor="lm-company-website">Company Website</label>
                      <input
                        id="lm-company-website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="lm-name"
                        className="block text-xs font-medium text-zinc-400 mb-1"
                      >
                        Your Name (optional)
                      </label>
                      <input
                        id="lm-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Rivera"
                        className="w-full h-11 rounded-xl bg-white/[0.04] border border-white/10 px-4 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500/60 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="lm-email"
                        className="block text-xs font-medium text-zinc-400 mb-1"
                      >
                        Work Email *
                      </label>
                      <input
                        id="lm-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full h-11 rounded-xl bg-white/[0.04] border border-white/10 px-4 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500/60 focus:outline-none"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="text-xs text-red-400">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full h-11 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-all disabled:opacity-60"
                    >
                      {loading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Download className="w-4 h-4" />
                      )}
                      {loading
                        ? "Unlocking..."
                        : "Download Free Audit Checklist"}
                    </button>
                    <p className="text-[11px] text-zinc-500 text-center">
                      Instant download · Zero spam.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
