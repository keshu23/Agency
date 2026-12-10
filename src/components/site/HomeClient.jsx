"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";
import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import TrustedBy from "@/components/site/TrustedBy";
import Marquee from "@/components/site/Marquee";
import Services from "@/components/site/Services";
import Pricing from "@/components/site/Pricing";
import About from "@/components/site/About";
import Team from "@/components/site/Team";
import Process from "@/components/site/Process";
import Portfolio from "@/components/site/Portfolio";
import WhyChooseUs from "@/components/site/WhyChooseUs";
import Testimonials from "@/components/site/Testimonials";
import FAQ from "@/components/site/FAQ";
import Insights from "@/components/site/Insights";
import LeadMagnet from "@/components/site/LeadMagnet";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import WhatsAppButton from "@/components/site/WhatsAppButton";
import { scrollToSection } from "@/lib/scroll";

export default function HomeClient() {
  const [selectedService, setSelectedService] = useState("");
  const [selectedBudget, setSelectedBudget] = useState("");
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    window.__lenis = lenis;
    let raf;
    const loop = (t) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);

  const handleDiscuss = (serviceTitle, budgetRange = "") => {
    setSelectedService(serviceTitle);
    if (budgetRange) {
      setSelectedBudget(budgetRange);
    }
    scrollToSection("#contact");
  };

  const handleInspectProject = (projectId) => {
    setSelectedProjectId(projectId);
    scrollToSection("#portfolio");
  };

  return (
    <div className="bg-[#07080B] text-zinc-200 min-h-screen overflow-x-clip">
      <Navbar />
      <main>
        <Hero />
        <TrustedBy />
        <Marquee />
        <Services
          onDiscuss={handleDiscuss}
          onInspectProject={handleInspectProject}
        />
        <Pricing onSelectTier={handleDiscuss} />
        <About />
        <Team />
        <Process />
        <Portfolio
          selectedProjectId={selectedProjectId}
          onClearSelectedProject={() => setSelectedProjectId(null)}
          onDiscuss={handleDiscuss}
        />
        <WhyChooseUs />
        <Testimonials />
        <FAQ />
        <Insights />
        <LeadMagnet />
        <Contact
          selectedService={selectedService}
          selectedBudget={selectedBudget}
        />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
