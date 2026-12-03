import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import {
  Mail,
  MessageCircle,
  Clock,
  Send,
  Loader2,
  CheckCircle2,
  Instagram,
  Facebook,
  Linkedin,
  Twitter,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Reveal } from "@/components/Reveal";
import { agency, serviceOptions, budgetOptions } from "@/data/siteConfig";

const socialIcons = { Instagram, Facebook, Linkedin, Twitter };

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  business_name: z.string().min(2, "Please enter your business name"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().max(40).optional().or(z.literal("")),
  service: z.string().min(1, "Please select a service"),
  budget: z.string().optional().or(z.literal("")),
  details: z.string().min(10, "Tell us a little more (at least 10 characters)"),
});

const field =
  "w-full h-11 rounded-xl bg-white/[0.04] border border-white/10 px-4 text-sm text-white placeholder:text-zinc-600 focus:border-blue-500/60 focus:outline-none transition-colors";

export default function Contact({ selectedService }) {
  const {
    register,
    handleSubmit,
    control,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      business_name: "",
      email: "",
      phone: "",
      service: "",
      budget: "",
      details: "",
    },
  });

  const [flash, setFlash] = useState(false);
  const [submitted, setSubmitted] = useState(null);

  useEffect(() => {
    if (selectedService) {
      setValue("service", selectedService, { shouldValidate: true });
      setSubmitted(null);
      setFlash(true);
      const t = setTimeout(() => setFlash(false), 1800);
      return () => clearTimeout(t);
    }
  }, [selectedService, setValue]);

  const onSubmit = async (values) => {
    await new Promise((r) => setTimeout(r, 400));
    setSubmitted(values);
    toast.success(
      "Inquiry received! One of our founders will reach out within 24 hours."
    );
    reset();
  };

  const buildMailto = (values) => {
    const subject = encodeURIComponent(
      `Project Inquiry (${values.service}) — ${values.business_name}`
    );
    const body = encodeURIComponent(
      `Name: ${values.name}\nBusiness: ${values.business_name}\nEmail: ${values.email}\nPhone: ${values.phone || "N/A"}\nService: ${values.service}\nBudget: ${values.budget || "Not specified"}\n\nProject Details:\n${values.details}`
    );
    return `mailto:${agency.email}?subject=${subject}&body=${body}`;
  };

  const Err = ({ name }) =>
    errors[name] ? (
      <p className="text-xs text-red-400 mt-1.5">{errors[name].message}</p>
    ) : null;

  return (
    <section
      id="contact"
      className="relative py-24 lg:py-32 border-t border-white/[0.06]"
    >
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-violet-600/10 blur-[150px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-[0.85fr_1.15fr] gap-14 relative">
        <div>
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-blue-400 mb-4">
              Contact
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12] text-white">
              Have a Project in Mind?{" "}
              <span className="text-gradient">Let&apos;s Build It Together.</span>
            </h2>
            <p className="mt-6 text-base text-zinc-400 leading-relaxed max-w-lg">
              Tell us where you want to take your business. The founders
              personally review and reply to every inquiry — usually within 24
              hours.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="mt-9 space-y-4">
              <a
                href={`mailto:${agency.email}`}
                className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 hover:border-blue-500/40 transition-colors group"
              >
                <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600/20 to-violet-600/20 border border-white/10 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-blue-400" />
                </span>
                <span>
                  <span className="block text-xs text-zinc-500">Email us</span>
                  <span className="block text-sm font-medium text-zinc-200 group-hover:text-white">
                    {agency.email}
                  </span>
                </span>
              </a>
              <button
                onClick={() =>
                  window.open(agency.whatsappLink, "_blank", "noopener")
                }
                className="w-full flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 hover:border-emerald-500/40 transition-colors group text-left"
              >
                <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600/20 to-emerald-500/10 border border-white/10 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                </span>
                <span>
                  <span className="block text-xs text-zinc-500">
                    WhatsApp · {agency.whatsappContactName}
                  </span>
                  <span className="block text-sm font-medium text-zinc-200 group-hover:text-white">
                    {agency.whatsappDisplay} — chat with us
                  </span>
                </span>
              </button>
              <div className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
                <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600/20 to-violet-500/10 border border-white/10 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4 text-violet-400" />
                </span>
                <span>
                  <span className="block text-xs text-zinc-500">
                    Response time
                  </span>
                  <span className="block text-sm font-medium text-zinc-200">
                    Within 24 hours, every day
                  </span>
                </span>
              </div>
            </div>
            <div className="mt-7 flex items-center gap-3">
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
                    className="w-10 h-10 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-zinc-400 hover:text-white hover:border-blue-500/50 transition-all duration-300"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          {submitted ? (
            <div className="rounded-3xl border border-white/10 bg-surface-deep/80 p-8 sm:p-10 text-center shadow-[0_30px_80px_-40px_rgba(59,130,246,0.3)]">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mb-5">
                <CheckCircle2 className="w-7 h-7 text-emerald-400" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white">
                Thanks, {submitted.name}!
              </h3>
              <p className="mt-3 text-sm text-zinc-400 max-w-md mx-auto leading-relaxed">
                Your inquiry for{" "}
                <span className="text-zinc-200 font-medium">
                  {submitted.service}
                </span>{" "}
                has been noted. You can also send it directly via your email app
                if you&apos;d like an instant thread.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={buildMailto(submitted)}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-2.5 text-sm font-semibold text-white"
                >
                  <Mail className="w-4 h-4" />
                  Open in Email App
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.03] px-6 py-2.5 text-sm font-medium text-zinc-300 hover:text-white transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="rounded-3xl border border-white/10 bg-surface-deep/80 p-6 sm:p-9 shadow-[0_30px_80px_-40px_rgba(59,130,246,0.3)]"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="cf-name"
                    className="block text-xs font-medium text-zinc-400 mb-1.5"
                  >
                    Name *
                  </label>
                  <input
                    id="cf-name"
                    {...register("name")}
                    placeholder="Jane Doe"
                    className={field}
                  />
                  <Err name="name" />
                </div>
                <div>
                  <label
                    htmlFor="cf-business"
                    className="block text-xs font-medium text-zinc-400 mb-1.5"
                  >
                    Business Name *
                  </label>
                  <input
                    id="cf-business"
                    {...register("business_name")}
                    placeholder="Acme Ventures"
                    className={field}
                  />
                  <Err name="business_name" />
                </div>
                <div>
                  <label
                    htmlFor="cf-email"
                    className="block text-xs font-medium text-zinc-400 mb-1.5"
                  >
                    Email *
                  </label>
                  <input
                    id="cf-email"
                    type="email"
                    {...register("email")}
                    placeholder="jane@example.com"
                    className={field}
                  />
                  <Err name="email" />
                </div>
                <div>
                  <label
                    htmlFor="cf-phone"
                    className="block text-xs font-medium text-zinc-400 mb-1.5"
                  >
                    Phone / WhatsApp
                  </label>
                  <input
                    id="cf-phone"
                    type="tel"
                    {...register("phone")}
                    placeholder="+91 98765 43210"
                    className={field}
                  />
                  <Err name="phone" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                    Service Required *
                  </label>
                  <Controller
                    name="service"
                    control={control}
                    render={({ field: f }) => (
                      <Select onValueChange={f.onChange} value={f.value}>
                        <SelectTrigger
                          className={`h-11 rounded-xl bg-white/[0.04] text-sm data-[placeholder]:text-zinc-600 transition-all ${
                            flash
                              ? "border-blue-400 ring-2 ring-blue-500/40"
                              : "border-white/10"
                          }`}
                        >
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          {serviceOptions.map((o) => (
                            <SelectItem key={o} value={o}>
                              {o}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                  <Err name="service" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                    Estimated Budget (optional)
                  </label>
                  <Controller
                    name="budget"
                    control={control}
                    render={({ field: f }) => (
                      <Select onValueChange={f.onChange} value={f.value}>
                        <SelectTrigger className="h-11 rounded-xl bg-white/[0.04] border-white/10 text-sm data-[placeholder]:text-zinc-600">
                          <SelectValue placeholder="Select a range" />
                        </SelectTrigger>
                        <SelectContent>
                          {budgetOptions.map((o) => (
                            <SelectItem key={o} value={o}>
                              {o}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor="cf-details"
                    className="block text-xs font-medium text-zinc-400 mb-1.5"
                  >
                    Project Details *
                  </label>
                  <textarea
                    id="cf-details"
                    rows={5}
                    {...register("details")}
                    placeholder="Tell us about your project, goals and timeline..."
                    className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-blue-500/60 focus:outline-none transition-colors resize-none"
                  />
                  <Err name="details" />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="sm:col-span-2 h-12 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-60 shadow-[0_10px_40px_rgba(59,130,246,0.35)]"
                >
                  {isSubmitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  {isSubmitting ? "Sending..." : "Send Project Inquiry"}
                </button>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
