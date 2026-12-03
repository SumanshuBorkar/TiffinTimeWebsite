import { HeartHandshake, Sparkles, Wallet } from "lucide-react";

const PILLARS = [
  {
    icon: Sparkles,
    title: "Strict Kitchen Hygiene",
    description:
      "Vegetables are thoroughly washed, ingredients are sourced fresh daily, and every meal is packed in clean, food-grade containers.",
  },
  {
    icon: Wallet,
    title: "Student & Office Friendly",
    description:
      "At ₹100/- for a full meal of Dal, Rice, 4 Rotis, Sabzi, and Salad, daily healthy eating stays well within your monthly budget.",
  },
  {
    icon: HeartHandshake,
    title: "Authentic Home-Like Taste",
    description:
      "No heavy restaurant gravies or excess oil—just light, comforting ghar-jaisa khana you can eat comfortably every single day.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-navy-900/10 bg-navy-900 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-500">
            Our Philosophy
          </p>
          <h2 className="mt-2 font-roboto text-3xl font-bold text-gold-100 sm:text-4xl">
            Hygienic. Affordable. Truly Home-Like.
          </h2>
          <p className="mt-3 text-base text-gold-100">
            We started The Tiffin Time in Chinchbhuvan with one clear promise: deliver the warmth
            and safety of a home kitchen to students and professionals away from home.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-gold-400 bg-pearl-100 p-7 shadow-xs transition hover:border-gold-500/50"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-roboto text-xl font-bold text-navy-900">{pillar.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-navy-900/75">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}