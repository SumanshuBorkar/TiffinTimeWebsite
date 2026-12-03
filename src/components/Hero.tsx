import Image from "next/image";
import { ArrowDownRight, Clock, MessageCircle, ShieldCheck } from "lucide-react";
import { SITE_CONFIG, getWhatsAppUrl } from "@/data/siteConfig";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-navy-900/10 b bg-[#0B132B]/95 py-14 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        {/* Left Copy */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-gold-100/70 px-3.5 py-1.5 text-xs font-semibold text-navy-900">
            <ShieldCheck className="h-4 w-4 text-gold-500" />
            <span>{SITE_CONFIG.badge}</span>
          </div>

          <h1 className="mt-5 text-4xl font-bold font-sans tracking-tight text-gold-100 sm:text-5xl lg:leading-[1.12]">
            Ghar Jaisa Khana, Delivered Fresh Every Day.
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-gold-100/75 sm:text-lg">
            Wholesome, hygienic vegetarian tiffins crafted for students and working professionals in{" "}
            <span className="font-semibold text-gold-100">Chinchbhuvan, Nagpur</span>. Complete meal
            with Dal, Rice, 4 Rotis, Fresh Sabzi &amp; Salad at just{" "}
            <span className="font-bold text-gold-100">₹100/-</span>.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-xl border border-gold-400 bg-navy-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-800"
            >
              <MessageCircle className="h-4 w-4 text-gold-400" />
              <span>Start WhatsApp Chat</span>
            </a>

            <a
              href="#menu"
              className="inline-flex items-center gap-2 rounded-xl border border-gold-400 bg-white px-6 py-3.5 text-sm font-semibold text-navy-900 transition hover:border-navy-900"
            >
              <span>Explore Menu</span>
              <ArrowDownRight className="h-4 w-4 text-gold-500" />
            </a>
          </div>

          {/* Delivery Timings Strip */}
          <div className="mt-9 grid grid-cols-1 gap-3 border-t border-gold-400 pt-6 sm:grid-cols-2">
            {SITE_CONFIG.deliverySlots.map((slot) => (
              <div key={slot.label} className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                <div>
                  <p className="text-xs font-roboto uppercase tracking-wider text-gold-400">
                    {slot.label}
                  </p>
                  <p className="text-sm font-bold text-gold-100">{slot.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Visual Showcase */}
        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-lg">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-gold-400 bg-navy-900 shadow-xl">
              <Image
                src="https://res.cloudinary.com/dmdupffi/image/upload/v1796299929/PackedMealtray.jpg"
                alt="The Tiffin Time complete homestyle vegetarian meal with Dal, Rice, 4 Roti, Sabzi and Salad"
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Floating Meal Summary Card */}
            <div className="mt-4 rounded-xl border border-gold-500/40 bg-[#0B132B] p-4 text-pearl-50 shadow-lg sm:-mt-8 sm:ml-6 sm:mr-6 sm:relative">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold-400">
                    Complete Daily Meal
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-white">
                    Dal + Rice + 4 Roti + Fresh Sabzi + Salad
                  </p>
                </div>
                <div className="shrink-0 rounded-lg bg-gold-500 px-3 py-1.5 text-right text-navy-950">
                  <span className="block text-lg font-extrabold leading-none">₹100</span>
                  <span className="text-[10px] font-bold uppercase">Per Tiffin</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}