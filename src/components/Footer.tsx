import { Clock, ExternalLink, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";

export default function Footer() {
  return (
    <footer id="location" className="bg-[#0B132B]/95 text-pearl-100">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Business Details */}
          <div className="space-y-5 lg:col-span-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
                {SITE_CONFIG.tagline}
              </p>
              <h3 className="mt-1 font-serif text-2xl font-bold text-white">
                {SITE_CONFIG.businessName}
              </h3>
              <p className="mt-2 text-sm text-pearl-100/75">
                Fresh, hygienic &amp; affordable 100% vegetarian homestyle tiffin service in Nagpur.
              </p>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <div>
                  <p className="font-semibold text-white">{SITE_CONFIG.address}</p>
                  <p className="text-xs text-pearl-100/65">Serving: {SITE_CONFIG.serviceZones}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <div>
                  <p className="font-semibold text-white">Meal Delivery Hours</p>
                  <p className="text-xs text-pearl-100/75">
                    Lunch: 12:00 PM – 2:00 PM &bull; Dinner: 8:00 PM – 10:00 PM
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-gold-400" />
                <a
                  href={`tel:${SITE_CONFIG.phoneDial}`}
                  className="font-semibold text-white hover:text-gold-400"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
            </div>

            <a
              href={SITE_CONFIG.mapsDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-gold-500/40 bg-navy-900 px-4 py-2.5 text-xs font-semibold text-gold-400 transition hover:border-gold-400"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Embedded Google Map */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-navy-900">
              <iframe
                src={SITE_CONFIG.mapsEmbedUrl}
                title="The Tiffin Time Location on Google Maps"
                width="100%"
                height="280"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-pearl-100/55 sm:flex-row">
          <p>
            &copy; {SITE_CONFIG.copyrightYear} {SITE_CONFIG.businessName}. All rights reserved.
          </p>
          <p>100% Pure Vegetarian &bull; Chinchbhuvan, Nagpur</p>
        </div>
      </div>
    </footer>
  );
}