"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";
import { MessageCircle } from "lucide-react";
import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import Marquee from "@/components/site/Marquee";
import Services from "@/components/site/Services";
import About from "@/components/site/About";
import Team from "@/components/site/Team";
import Process from "@/components/site/Process";
import Portfolio from "@/components/site/Portfolio";
import WhyChooseUs from "@/components/site/WhyChooseUs";
import Testimonials from "@/components/site/Testimonials";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import { scrollToSection } from "@/lib/scroll";
import { agency } from "@/data/siteConfig";

export default function Home() {
    const [selectedService, setSelectedService] = useState("");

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

    const handleDiscuss = (serviceTitle) => {
        setSelectedService(serviceTitle);
        scrollToSection("#contact");
    };

    return (
        <div className="bg-[#07080B] text-zinc-200 min-h-screen overflow-x-clip">
            <Navbar />
            <main>
                <Hero />
                <Marquee />
                <Services onDiscuss={handleDiscuss} />
                <About />
                <Team />
                <Process />
                <Portfolio />
                <WhyChooseUs />
                <Testimonials />
                <Contact selectedService={selectedService} />
            </main>
            <Footer />
            <button
                onClick={() =>
                    window.open(agency.whatsappLink, "_blank", "noopener")
                }
                aria-label={`Chat with ${agency.whatsappContactName} on WhatsApp`}
                title={`Chat with ${agency.whatsappContactName} (${agency.whatsappDisplay}) on WhatsApp`}
                className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white flex items-center justify-center shadow-[0_8px_30px_rgba(16,185,129,0.45)] transition-all duration-300 hover:scale-110"
            >
                <MessageCircle className="w-6 h-6" />
            </button>
        </div>
    );
}
