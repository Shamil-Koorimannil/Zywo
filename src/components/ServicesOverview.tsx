"use client";

import React, { useState } from "react";
import {
  Sliders,
  BarChart3,
  Layers,
  Rocket,
  ArrowRight,
  Sparkles,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
} from "lucide-react";

interface Discipline {
  name: string;
  description: string;
  tags: string[];
}

interface StrategicEngineStep {
  step: string;
  label: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  disciplines: Discipline[];
}

const strategicEngineSteps: StrategicEngineStep[] = [
  {
    step: "01",
    label: "DATA & MARKET SIGNALS",
    title: "We Analyze The Data",
    description:
      "Deep audit of consumer behavior, search intent, competitive whitespace, and historical performance to eliminate guesswork.",
    icon: BarChart3,
    disciplines: [
      {
        name: "Market & Consumer Intelligence",
        description:
          "Diagnostics of search demand, competitor ad volume, customer reviews, and whitespace opportunities to eliminate speculative media spending.",
        tags: ["Search Intent Mapping", "Competitor Ad Audits", "Unit Economics"],
      },
      {
        name: "Defensive Brand Positioning",
        description:
          "Formulating defensible brand moats, category narratives, and pricing power that insulate your business from copycat competitors.",
        tags: ["Category Creation", "Brand Moats", "Value Architecture"],
      },
      {
        name: "Full-Funnel Campaign Architecture",
        description:
          "End-to-end campaign blueprints mapping cold prospect discovery, warm consideration nurture, and bottom-of-funnel conversion.",
        tags: ["Funnel Modeling", "Channel Allocation", "Budget Roadmaps"],
      },
      {
        name: "Conversion Rate Optimization (CRO)",
        description:
          "Behavioral heatmapping, landing page friction analysis, and multivariate testing to double website lead-capture efficiency.",
        tags: ["Landing Page CRO", "Behavioral Heatmaps", "A/B Testing"],
      },
    ],
  },
  {
    step: "02",
    label: "STRATEGIC BLUEPRINT",
    title: "We Build The Strategy",
    description:
      "Formulating full-funnel campaign architecture, distinctive brand positioning, and channel-specific media roadmaps.",
    icon: Layers,
    disciplines: [
      {
        name: "Cinematic Commercials & Video",
        description:
          "High-production commercial video ads crafted for digital, broadcast, and OTT that hook attention within the first 3 seconds.",
        tags: ["Broadcast Ad Spots", "Founder Documentaries", "Scriptwriting"],
      },
      {
        name: "3D Product Visualization & Motion",
        description:
          "Photorealistic 3D renders, CGI product animations, and interactive spatial assets that elevate perceived luxury and product value.",
        tags: ["3D CGI Animation", "Industrial Design Renders", "Motion Identity"],
      },
      {
        name: "Identity & Packaging Systems",
        description:
          "Complete brand identity systems, physical luxury packaging, typography suites, and cohesive multi-channel visual guidelines.",
        tags: ["Luxury Packaging", "Custom Typography", "Brand Guidelines"],
      },
      {
        name: "Direct-Response Performance Creative",
        description:
          "High-volume, iterative ad variations engineered specifically to maximize click-through and reduce blended customer acquisition cost (CAC).",
        tags: ["Meta Ad Creative", "Iterative Hooks", "ROAS Optimization"],
      },
    ],
  },
  {
    step: "03",
    label: "RELENTLESS EXECUTION",
    title: "We Execute & Scale",
    description:
      "Deploying high-impact creative, AI ad pipelines, paid media buying, and conversion platforms with continuous ROAS tracking.",
    icon: Rocket,
    disciplines: [
      {
        name: "Precision Paid Media Acquisition",
        description:
          "Algorithmic media buying across Meta Ads, Google Ads (Search/PMax), and YouTube, managed against strict contribution-margin KPIs.",
        tags: ["Meta Ads Scaling", "Google Performance Max", "Attribution Modeling"],
      },
      {
        name: "Custom Web & Digital Platforms",
        description:
          "Sub-second load times, bespoke Next.js web applications, and headless e-commerce platforms built for speed and seamless checkout.",
        tags: ["Next.js Architecture", "Headless Shopify", "Speed Optimization"],
      },
      {
        name: "Social Media Distribution Engines",
        description:
          "End-to-end social channel architecture, editorial calendars, creative production, and community engagement to drive organic authority.",
        tags: ["Editorial Calendars", "Organic Reach", "Community Growth"],
      },
      {
        name: "Lead Generation & CRM Automation",
        description:
          "High-intent lead capture funnels, automated qualification workflows, WhatsApp and email nurture sequences, and pipeline integrations.",
        tags: ["Automated Lead Nurture", "WhatsApp Automation", "CRM Pipelines"],
      },
    ],
  },
];

export default function ServicesOverview() {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  const toggleStep = (idx: number) => {
    setActiveStep((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="services" className="relative py-20 md:py-28 bg-zywo-mist text-zywo-navy overflow-hidden">
      {/* Soft atmospheric ambient light glows */}
      <div className="absolute top-0 left-0 w-[550px] h-[550px] bg-zywo-indigoTint/60 rounded-full blur-[130px] pointer-events-none -translate-x-1/4 -translate-y-1/4" />
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-zywo-lilacTint/50 rounded-full blur-[140px] pointer-events-none translate-x-1/4 -translate-y-1/4" />

      {/* Decorative 3D Glass Ornament (Top Right) */}
      <div className="absolute -top-12 -right-8 w-64 sm:w-80 md:w-96 h-64 sm:h-80 md:h-96 pointer-events-none opacity-80 select-none z-0">
        <svg
          className="w-full h-full drop-shadow-[0_15px_30px_rgb(var(--color-periwinkle)_/_0.25)]"
          viewBox="0 0 320 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="servicesRing" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgb(var(--color-white))" stopOpacity="0.95" />
              <stop offset="25%" stopColor="rgb(var(--color-iceTint))" stopOpacity="0.75" />
              <stop offset="60%" stopColor="rgb(var(--color-indigoTint))" stopOpacity="0.65" />
              <stop offset="85%" stopColor="rgb(var(--color-orchidTint))" stopOpacity="0.8" />
              <stop offset="100%" stopColor="rgb(var(--color-powder))" stopOpacity="0.9" />
            </linearGradient>
            <radialGradient id="servicesHighlight" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="rgb(var(--color-white))" stopOpacity="0.9" />
              <stop offset="50%" stopColor="rgb(var(--color-ice))" stopOpacity="0.3" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>
          <path
            d="M 210,50 C 275,40 315,95 300,165 C 285,235 220,300 150,285 C 80,270 55,200 80,135 C 105,70 145,55 210,50 Z"
            stroke="url(#servicesRing)"
            strokeWidth="32"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 210,50 C 275,40 315,95 300,165 C 285,235 220,300 150,285 C 80,270 55,200 80,135 C 105,70 145,55 210,50 Z"
            stroke="url(#servicesHighlight)"
            strokeWidth="10"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 z-10">
        {/* Eyebrow Pill Badge */}
        <div className="mb-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zywo-white/80 backdrop-blur-md border border-zywo-mistLine text-xs font-semibold text-zywo-action shadow-[0_2px_8px_rgb(var(--color-action)_/_0.08)]">
            <Sliders className="w-3.5 h-3.5 text-zywo-action" />
            <span className="font-sans">Strategy-First Advertising Agency</span>
          </div>
        </div>

        {/* Section Header: Headline + Statement & Right Narrative */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8 mb-12 lg:mb-16">
          <div className="max-w-2xl">
            <h2 className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight text-zywo-navy">
              What We <span className="text-zywo-action">Do</span>
            </h2>

            <p className="mt-4 text-base sm:text-lg md:text-xl font-heading font-bold text-zywo-navy max-w-xl leading-snug">
              We position our agency as strategy first. We use data to build strategies and execute those strategies.
            </p>

            {/* Subtle soft gradient line accent */}
            <div className="w-20 h-1 rounded-full bg-gradient-to-r from-zywo-action to-zywo-violet mt-3 opacity-60" />
          </div>

          <div className="hidden lg:block pl-8 border-l border-zywo-slate300/80 max-w-md my-auto">
            <p className="font-body text-zywo-muted text-xs sm:text-sm leading-relaxed font-normal">
              We don’t rely on guesswork or generic niche formulas. Every campaign, brand move, and digital touchpoint is anchored in hard market data, distilled into a clear advertising strategy, and executed across creative and media.
            </p>
          </div>
        </div>

        {/* 3 Pillars / Engine Glass Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {strategicEngineSteps.map((item, idx) => {
            const Icon = item.icon;
            const isExpanded = activeStep === idx;

            return (
              <div
                key={item.step}
                onClick={() => toggleStep(idx)}
                className={`relative bg-zywo-white/85 backdrop-blur-xl rounded-[28px] sm:rounded-[32px] p-7 sm:p-9 border transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer group ${
                  isExpanded
                    ? "border-zywo-action shadow-[0_20px_50px_rgb(var(--color-action)_/_0.12)] scale-[1.01]"
                    : "border-zywo-white/90 shadow-[0_15px_40px_rgb(var(--color-action)_/_0.05),0_4px_16px_rgb(var(--color-navy)_/_0.02)] hover:shadow-[0_20px_50px_rgb(var(--color-action)_/_0.09)] hover:-translate-y-1"
                }`}
              >
                {/* Subtle soft corner ambient glows (matching Card 1 bottom-left and Card 3 top-right) */}
                {idx === 0 && (
                  <div className="absolute -bottom-10 -left-10 w-36 h-36 bg-zywo-powder/40 rounded-full blur-2xl pointer-events-none" />
                )}
                {idx === 2 && (
                  <div className="absolute -top-10 -right-10 w-36 h-36 bg-zywo-orchid/35 rounded-full blur-2xl pointer-events-none" />
                )}

                <div>
                  {/* Top: Icon Box + Category Label */}
                  <div className="flex items-center gap-3.5 mb-6">
                    <div className="w-11 h-11 rounded-2xl bg-zywo-skyTint border border-zywo-bluePale flex items-center justify-center text-zywo-action shadow-2xs group-hover:scale-105 transition-transform duration-300">
                      <Icon className="w-5 h-5 text-zywo-action" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-zywo-action font-sans">
                      {item.label}
                    </span>
                  </div>

                  {/* Step & Heading */}
                  <h3 className="font-heading font-bold text-xl sm:text-2xl text-zywo-navy mb-3 leading-tight">
                    <span className="text-zywo-action">{item.step} / </span>
                    {item.title}
                  </h3>

                  {/* Description Paragraph */}
                  <p className="font-body text-zywo-muted text-xs sm:text-sm leading-relaxed mb-6 font-normal">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Right Arrow Button */}
                <div className="flex items-center justify-between pt-2 mt-auto">
                  <span className="text-[11px] font-medium text-zywo-slate400 group-hover:text-zywo-action transition-colors font-sans">
                    {isExpanded ? "Hide disciplines" : "Explore disciplines"}
                  </span>
                  <div
                    aria-label={`View disciplines for ${item.title}`}
                    className={`w-9 h-9 rounded-full bg-zywo-white border shadow-sm flex items-center justify-center transition-all ${
                      isExpanded
                        ? "bg-zywo-action text-zywo-white border-zywo-action rotate-90"
                        : "border-zywo-slate200/90 text-zywo-body group-hover:text-zywo-action group-hover:border-zywo-action/40 group-hover:shadow-md"
                    }`}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Detailed Disciplines Accordion View when a card is selected */}
        {activeStep !== null && (
          <div className="mt-10 p-6 sm:p-10 rounded-[32px] bg-zywo-white/90 backdrop-blur-2xl border border-zywo-white/90 shadow-[0_20px_50px_rgb(var(--color-action)_/_0.08)] animate-in fade-in duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-zywo-soft">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-zywo-action font-sans block mb-1">
                  STAGE {strategicEngineSteps[activeStep].step} DISCIPLINES
                </span>
                <h4 className="font-heading font-bold text-2xl sm:text-3xl text-zywo-navy">
                  {strategicEngineSteps[activeStep].title}
                </h4>
              </div>

              <button
                onClick={() => setActiveStep(null)}
                className="self-start sm:self-auto px-4 py-2 rounded-full bg-zywo-frost border border-zywo-mistLine text-xs font-semibold text-zywo-action hover:bg-zywo-cloud transition-colors font-sans cursor-pointer"
              >
                Close View
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {strategicEngineSteps[activeStep].disciplines.map((disc) => (
                <div
                  key={disc.name}
                  className="p-6 rounded-2xl bg-zywo-light/80 border border-zywo-slate200/60 hover:border-zywo-action/40 shadow-xs transition-all flex flex-col justify-between"
                >
                  <div>
                    <h5 className="font-heading font-bold text-base sm:text-lg text-zywo-navy mb-2">
                      {disc.name}
                    </h5>
                    <p className="font-body text-xs sm:text-sm text-zywo-body leading-relaxed mb-4">
                      {disc.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-3 border-t border-zywo-slate200/50">
                    {disc.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-zywo-white border border-zywo-slate200/70 text-[11px] font-medium text-zywo-steel font-sans"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
