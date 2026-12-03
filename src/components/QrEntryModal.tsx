"use client";

import { useEffect, useState } from "react";
import { MapPin, MessageCircle, X, Utensils } from "lucide-react";
import { SITE_CONFIG, getWhatsAppUrl } from "@/data/siteConfig";

const STORAGE_KEY = "ttt_qr_modal_dismissed";

export default function QrEntryModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [campaignSource, setCampaignSource] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const src = params.get("src") || params.get("utm_source") || params.get("qr");
    const alreadyDismissed = sessionStorage.getItem(STORAGE_KEY);

    // Opens immediately when scanned via QR parameter (e.g., ?src=poster, ?src=campus, ?src=corporate)
    // Also supports ?previewModal=1 so you can test the popup anytime
    if ((src && !alreadyDismissed) || params.get("previewModal") === "1") {
      setCampaignSource(src);
      setIsOpen(true);
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleClose = () => {
    sessionStorage.setItem(STORAGE_KEY, "true");
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/75 p-4 backdrop-blur-sm"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
    >
      <div
        className="relative w-full max-w-md overflow-hidden rounded-2xl border border-gold-500/40 bg-navy-900 p-6 text-pearl-50 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close popup and browse website"
          className="absolute right-4 top-4 rounded-full border border-white/15 p-2 text-pearl-100/80 transition hover:border-gold-400 hover:text-gold-400"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-gold-500/40 bg-navy-800 text-gold-400">
            <Utensils className="h-6 w-6" />
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
            {SITE_CONFIG.tagline}
          </p>
          <h2 id="qr-modal-title" className="mt-1 font-serif text-2xl font-bold text-white">
            {SITE_CONFIG.businessName}
          </h2>
          <p className="mt-2 text-sm text-pearl-100/80">
            Fresh, hygienic & homestyle veg tiffin at{" "}
            <span className="font-semibold text-gold-400">₹100/-</span>. Choose how you want to connect:
          </p>
        </div>

        <div className="space-y-3">
          {/* Option 1: Business Location */}
          <a
            href={SITE_CONFIG.mapsDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-between rounded-xl border border-gold-500/40 bg-navy-800 px-5 py-4 text-left transition hover:border-gold-400 hover:bg-navy-800/80"
          >
            <div className="flex items-center gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold-500/15 text-gold-400">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="font-semibold text-white">1. Location of the Business</p>
                <p className="text-xs text-pearl-100/70">Open Chinchbhuvan, Nagpur on Google Maps</p>
              </div>
            </div>
            <span className="text-sm font-medium text-gold-400">Open →</span>
          </a>

          {/* Option 2: Direct WhatsApp Chat */}
          <a
            href={getWhatsAppUrl(campaignSource)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-between rounded-xl bg-gold-500 px-5 py-4 text-left text-navy-950 transition hover:bg-gold-400"
          >
            <div className="flex items-center gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-950/15 text-navy-950">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div>
                <p className="font-bold text-navy-950">2. Start WhatsApp Chat</p>
                <p className="text-xs font-medium text-navy-950/80">
                  Instant tiffin enquiry & today&apos;s sabzi
                </p>
              </div>
            </div>
            <span className="text-sm font-bold text-navy-950">Chat →</span>
          </a>
        </div>

        <button
          type="button"
          onClick={handleClose}
          className="mt-5 w-full text-center text-xs font-medium text-pearl-100/65 underline-offset-4 transition hover:text-gold-400 hover:underline"
        >
          Close & explore full menu on website
        </button>
      </div>
    </div>
  );
}