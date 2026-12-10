import { MessageCircle } from "lucide-react";
import { agency } from "@/data/siteConfig";

export default function WhatsAppButton() {
  return (
    <a
      href={agency.whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${agency.whatsappContactName} on WhatsApp`}
      title={`Chat with ${agency.whatsappContactName} (${agency.whatsappDisplay}) on WhatsApp`}
      className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white flex items-center justify-center shadow-[0_8px_30px_rgba(16,185,129,0.45)] transition-all duration-300 hover:scale-110"
    >
      <MessageCircle className="w-6 h-6" />
    </a>
  );
}
