import Link from "next/link";
import { ArrowUpRight, Quote } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ZywoApproach from "@/components/ZywoApproach";

export default function ApproachPage() {
  const testimonials = [
    {
      quote:
        "Zywo transformed our local street product into a national beverage brand with the Irumb Karimbaakum campaign. Our retail velocity exceeded forecasts by 180%.",
      client: "Coolcane Beverages",
      role: "Managing Director",
      avatar: "C",
    },
    {
      quote:
        "When copycat stores tried diluting our brand across Kerala, Zywo built an anti-counterfeit campaign that defended our yellow identity and expanded customer loyalty.",
      client: "Mouzy Avil Milk",
      role: "Brand Director",
      avatar: "M",
    },
    {
      quote:
        "Their blend of architectural visual luxury and modern digital platforms brought high-net-worth homeowners directly into our showroom.",
      client: "Lamar Tiles & Sanitary",
      role: "Head of Marketing",
      avatar: "L",
    },
  ];

  return (
    <main className="relative min-h-screen glass-page-bg text-zywo-ink selection:bg-zywo-violetTint selection:text-zywo-ink">
      <Navbar />

      <ZywoApproach standalone />

      <div className="page-shell space-y-12 py-16 sm:space-y-16">
        <section className="space-y-6">
          <div>
            <span className="text-[11px] font-semibold tracking-wider uppercase text-zywo-blue block mb-1">
              TESTIMONIALS
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-zywo-ink">
              What Our Partners Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="glass-card-sm p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <Quote className="w-6 h-6 text-zywo-violet/50" />
                  <p className="text-xs text-zywo-copy leading-relaxed italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-zywo-line/60 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-zywo-blue to-zywo-violet text-zywo-white font-bold text-xs flex items-center justify-center">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-zywo-ink">{t.client}</div>
                    <div className="text-[10px] text-zywo-subtle">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Consultation CTA */}
        <section className="glass-card-lg p-6 sm:p-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h3 className="font-display font-extrabold text-xl sm:text-2xl text-zywo-ink">
                Have a project in mind?
              </h3>
              <p className="text-xs sm:text-sm text-zywo-copy leading-relaxed">
                Tell us what you’re working on and we’ll help you decide where to start.
              </p>
            </div>

            <div className="shrink-0">
              <Link
                href="/contact"
                className="px-6 py-2.5 rounded-full bg-zywo-ink hover:bg-zywo-inkHover text-zywo-white text-xs font-semibold shadow-sm transition-all inline-flex items-center gap-2"
              >
                <span>Talk to us</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
