import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { SITE_CONFIG, getWhatsAppUrl } from "@/data/siteConfig";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#D4AF37]/20 bg-[#0B132B]/95 text-[#FDFBF7] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-2 py-3.5 sm:px-6">
        <a href="#" className="flex items-center gap-3">
          <div className="relative h-20 w-20 overflow-hidden bg-#0B132B-900">
            <Image
              src="https://res.cloudinary.com/dmdupffi/image/upload/v1796297721/TiffinTimeLogoBackGroundSolo.png"
              alt="The Tiffin Time Logo"
              fill
              className="object-contain p-1"
              priority
            />
          </div>
          <div>
            <span className="block font-Roboto text-lg font-bold uppercase leading-none text-gold-500  hover:text-gold-100">
              {SITE_CONFIG.businessName}
            </span>
            <span className="mt-0.5 block text-[11px] font-semibold tracking-widest text-gold-500  hover:text-gold-100">
              {SITE_CONFIG.tagline}
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium text-navy-900/80 md:flex">
          <a href="#menu" className="transition font-montserrat text-gold-500 hover:text-gold-100">
            Menu & Plan
          </a>
          <a href="#about" className="transition font-montserrat text-gold-500 hover:text-gold-100">
            Philosophy
          </a>
          <a href="#contact" className="transition font-montserrat text-gold-500 hover:text-gold-100">
            Contact
          </a>
          <a href="#location" className="transition font-montserrat text-gold-500 hover:text-gold-100">
            Location
          </a>
        </nav>

        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-gold-400 bg-navy-900 px-4 py-2 text-xs font-semibold text-gold-400 transition hover:bg-navy-800 sm:text-sm"
        >
          <MessageCircle className="h-4 w-4" />
          <span className="transition font-montserrat text-gold-500 hover:text-gold-100">Order on WhatsApp</span>
        </a>
      </div>
    </header>
  );
}