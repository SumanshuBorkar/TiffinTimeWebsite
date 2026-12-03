import { Clock, MessageCircle, PhoneCall } from "lucide-react";
import { SITE_CONFIG, getWhatsAppUrl } from "@/data/siteConfig";

export default function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-20 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-3xl border border-gold-500/40 bg-navy-900 p-7 text-pearl-50 shadow-xl sm:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
                Quick Order &amp; Enquiry
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-white sm:text-4xl">
                Book Your Tiffin in Seconds
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-pearl-100/80 sm:text-base">
                Message us on WhatsApp to check today&apos;s sabzi or set up regular lunch and
                dinner deliveries for your hostel, PG, or office.
              </p>

              <div className="mt-6 flex flex-wrap gap-4 text-xs text-pearl-100/80 sm:text-sm">
                {SITE_CONFIG.deliverySlots.map((slot) => (
                  <div
                    key={slot.label}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-navy-800 px-3.5 py-2"
                  >
                    <Clock className="h-4 w-4 text-gold-400" />
                    <span>
                      <strong className="text-white">{slot.label}:</strong> {slot.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3.5 lg:col-span-5">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 rounded-xl bg-gold-500 px-6 py-4 text-base font-bold text-navy-950 transition hover:bg-gold-400"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Start WhatsApp Chat</span>
              </a>

              <a
                href={`tel:${SITE_CONFIG.phoneDial}`}
                className="flex items-center justify-center gap-3 rounded-xl border border-gold-500/40 bg-navy-800 px-6 py-4 text-base font-semibold text-white transition hover:border-gold-400"
              >
                <PhoneCall className="h-5 w-5 text-gold-400" />
                <span>Call {SITE_CONFIG.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}