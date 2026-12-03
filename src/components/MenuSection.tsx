import { CheckCircle2, Leaf, MessageCircle } from "lucide-react";
import { SITE_CONFIG, getWhatsAppUrl } from "@/data/siteConfig";

export default function MenuSection() {
  const { tiffinPlan, sabziMenu } = SITE_CONFIG;

  return (
    <section id="menu" className="scroll-mt-20 border-b border-navy-900/10 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-500">
            Daily Tiffin &amp; Sabzi Rotation
          </p>
          <h2 className="mt-2 font-roboto text-3xl font-bold text-navy-800 sm:text-4xl">
            Simple Pricing. Fresh Homestyle Variety.
          </h2>
          <p className="mt-3 text-base text-navy-900/70">
            Every tiffin includes a balanced full meal paired with a freshly cooked seasonal sabzi
            from our rotating kitchen menu.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Tiffin Plan Card */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-gold-500/40 bg-navy-900 p-7 text-pearl-50 shadow-lg sm:p-8">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-gold-500/15 px-3 py-1 text-xs font-semibold text-gold-400">
                  <Leaf className="h-3.5 w-3.5" />
                  <span>100% Pure Vegetarian</span>
                </div>

                <h3 className="mt-4 font-roboto text-2xl font-bold text-white">
                  {tiffinPlan.name}
                </h3>

                <div className="mt-3 flex items-baseline gap-2 border-b border-white/10 pb-5">
                  <span className="text-4xl font-extrabold text-gold-400">
                    {tiffinPlan.price}/-
                  </span>
                  <span className="text-sm text-pearl-100/70">{tiffinPlan.unit}</span>
                </div>

                <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-gold-400">
                  Your Tiffin Includes
                </p>
                <ul className="mt-3 space-y-2.5">
                  {tiffinPlan.includes.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-white">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gold-500 px-5 py-3.5 text-sm font-bold text-navy-950 transition hover:bg-gold-400"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Ask Today&apos;s Sabzi on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* 13 Fresh Sabzi Grid */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-navy-900/10 bg-pearl-50 p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-navy-900/10 pb-4">
                <div>
                  <h3 className="font-roboto text-xl font-bold text-navy-900">Fresh Sabzi Menu</h3>
                  <p className="text-xs text-navy-900/65">
                    Prepared fresh daily with balanced spices &amp; minimal oil
                  </p>
                </div>
                <span className="rounded-full bg-navy-900 px-3 py-1 text-xs font-semibold text-gold-400">
                  13 Varieties
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {sabziMenu.map((sabzi) => (
                  <div
                    key={sabzi.id}
                    className="flex items-center justify-between rounded-xl border border-navy-900/8 bg-white px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-100 text-xs font-bold text-navy-900">
                        {sabzi.id}
                      </span>
                      <span className="text-sm font-semibold text-navy-900">{sabzi.name}</span>
                    </div>
                    <span className="text-[11px] font-medium text-navy-900/50">{sabzi.tag}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}