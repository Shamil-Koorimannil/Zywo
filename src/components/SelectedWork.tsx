"use client";

import React, { useState } from "react";
import {
  LayoutGrid,
  Sparkles,
  Layers,
  Package,
  Megaphone,
  Play,
  User,
  MapPin,
  ArrowLeft,
  ArrowRight,
  Shield,
  Camera,
  Globe,
} from "lucide-react";

interface ProjectTag {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface ProjectItem {
  id: string;
  client: string;
  title: string;
  subtitle: string;
  categoryIcon: string;
  category: string;
  description: string;
  tags: ProjectTag[];
  imageSrc: string;
  location: string;
  bgColor: string;
}

const projects: ProjectItem[] = [
  {
    id: "coolcane",
    client: "Coolcane Beverages",
    title: "Coolcane — “Irumb Karimbaakum”",
    subtitle: "Brand Strategy, Bottle Packaging & 3D Motion",
    categoryIcon: "🍍",
    category: "BRAND STRATEGY & CAMPAIGN DIRECTION",
    description:
      "Elevating local street sugarcane juice into a hygienic, premium bottled lifestyle beverage. We crafted the viral 'Irumb Karimbaakum' narrative showing arch-enemies united by natural sweetness, paired with custom bottle aesthetics and 3D digital motion.",
    tags: [
      { name: "Brand Positioning", icon: Layers },
      { name: "Packaging Direction", icon: Package },
      { name: "Social Campaign", icon: Megaphone },
      { name: "3D Motion", icon: Play },
    ],
    imageSrc: "/images/projects/coolcane-campaign.webp",
    location: "Kerala, India",
    bgColor: "rgb(var(--color-forest))",
  },
  {
    id: "mouzy",
    client: "Mouzy Avil Milk",
    title: "Mouzy — “Manjayellam Mouzy Alla”",
    subtitle: "Identity Preservation & Anti-Counterfeit Campaign",
    categoryIcon: "🥛",
    category: "IDENTITY PRESERVATION & BRAND PROTECTION",
    description:
      "Defending an iconic Kerala dessert brand operating across India and the GCC. When copycat shops threatened market share, Zywo developed a bold, humorous positioning campaign reinforcing the authentic yellow brand identity and protecting customer trust.",
    tags: [
      { name: "Visual Identity", icon: Sparkles },
      { name: "Brand Protection", icon: Shield },
      { name: "Outdoor & Print", icon: Megaphone },
      { name: "Digital Rollout", icon: Globe },
    ],
    imageSrc: "/images/projects/mouzy-campaign.webp",
    location: "Pan-India & GCC",
    bgColor: "rgb(var(--color-olive))",
  },
  {
    id: "lamar",
    client: "Lamar Tiles & Sanitary",
    title: "Lamar — “Lamarkk Ponnoli”",
    subtitle: "Luxury Retail & Architectural Showcase",
    categoryIcon: "🏛️",
    category: "LUXURY RETAIL & BRAND POSITIONING",
    description:
      "Positioning a premier tiles and sanitary showroom as the destination for modern home luxury. We built a sophisticated visual campaign centered on pristine architectural photography, product showcases, and high-trust storytelling.",
    tags: [
      { name: "Retail Strategy", icon: Layers },
      { name: "Architectural Photography", icon: Camera },
      { name: "Social Advertising", icon: Megaphone },
      { name: "Brand Systems", icon: Sparkles },
    ],
    imageSrc: "/images/projects/lamar-bathtub.webp",
    location: "Kerala, India",
    bgColor: "rgb(var(--color-midnight))",
  },
];

export default function SelectedWork() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
  };

  const current = projects[currentIndex];

  return (
    <section id="work" className="relative py-20 md:py-28 bg-zywo-mist text-zywo-navy overflow-hidden">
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
            <linearGradient id="iridescentRing" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgb(var(--color-white))" stopOpacity="0.95" />
              <stop offset="25%" stopColor="rgb(var(--color-iceTint))" stopOpacity="0.75" />
              <stop offset="60%" stopColor="rgb(var(--color-indigoTint))" stopOpacity="0.65" />
              <stop offset="85%" stopColor="rgb(var(--color-orchidTint))" stopOpacity="0.8" />
              <stop offset="100%" stopColor="rgb(var(--color-powder))" stopOpacity="0.9" />
            </linearGradient>
            <radialGradient id="ringHighlight" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="rgb(var(--color-white))" stopOpacity="0.9" />
              <stop offset="50%" stopColor="rgb(var(--color-ice))" stopOpacity="0.3" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>
          <path
            d="M 210,50 C 275,40 315,95 300,165 C 285,235 220,300 150,285 C 80,270 55,200 80,135 C 105,70 145,55 210,50 Z"
            stroke="url(#iridescentRing)"
            strokeWidth="32"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 210,50 C 275,40 315,95 300,165 C 285,235 220,300 150,285 C 80,270 55,200 80,135 C 105,70 145,55 210,50 Z"
            stroke="url(#ringHighlight)"
            strokeWidth="10"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 z-10">
        {/* Curated Portfolio Pill Badge */}
        <div className="mb-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zywo-white/80 backdrop-blur-md border border-zywo-mistLine text-xs font-semibold text-zywo-action shadow-[0_2px_8px_rgb(var(--color-action)_/_0.08)]">
            <LayoutGrid className="w-3.5 h-3.5 text-zywo-action" />
            <span className="font-sans">Curated Portfolio</span>
          </div>
        </div>

        {/* Section Header with Vertical Divider */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 md:mb-12">
          <div>
            <h2 className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight text-zywo-navy">
              Selected <span className="text-zywo-action">Work</span>
            </h2>
          </div>

          <div className="hidden md:block pl-8 border-l border-zywo-slate300/80 max-w-md">
            <p className="font-body text-zywo-muted text-xs sm:text-sm leading-relaxed font-normal">
              Real brands, verified campaigns, and measurable business transformations crafted by Zywo across India and the GCC.
            </p>
          </div>
        </div>

        {/* The Showcase Glass Card */}
        <div className="relative bg-zywo-white/85 backdrop-blur-xl rounded-[28px] sm:rounded-[36px] p-6 sm:p-8 lg:p-10 border border-zywo-white/90 shadow-[0_20px_50px_rgb(var(--color-action)_/_0.06),0_4px_16px_rgb(var(--color-navy)_/_0.02)] transition-all duration-500">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Visual Showcase */}
            <div className="lg:col-span-7">
              <div
                className="relative rounded-2xl sm:rounded-[24px] overflow-hidden aspect-[16/10] flex items-center justify-center shadow-inner group transition-colors duration-500"
                style={{ backgroundColor: current.bgColor }}
              >
                <img
                  src={current.imageSrc}
                  alt={current.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />

                {/* Floating "Featured Case Study" pill badge */}
                <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-zywo-white/95 backdrop-blur-md text-xs font-semibold text-zywo-navy shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 text-zywo-action" />
                  <span className="font-sans">Featured Case Study</span>
                </div>
              </div>
            </div>

            {/* Right Column: Project Details */}
            <div className="lg:col-span-5 flex flex-col justify-between h-full">
              <div>
                {/* Category with icon */}
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-zywo-action mb-3">
                  <span className="text-sm select-none">{current.categoryIcon}</span>
                  <span className="font-sans">{current.category}</span>
                </div>

                {/* Main Heading */}
                <h3 className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl text-zywo-navy leading-tight mb-4">
                  {current.title}
                </h3>

                {/* Description Paragraph */}
                <p className="font-body text-zywo-body text-sm sm:text-[15px] leading-relaxed mb-6 font-normal">
                  {current.description}
                </p>

                {/* Tags with Icons */}
                <div className="flex flex-wrap gap-2.5 mb-8">
                  {current.tags.map((tag) => {
                    const IconComp = tag.icon;
                    return (
                      <span
                        key={tag.name}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-zywo-frost border border-zywo-mistLine text-xs font-medium text-zywo-steel transition-colors hover:bg-zywo-white"
                      >
                        <IconComp className="w-3.5 h-3.5 text-zywo-action" />
                        <span className="font-sans">{tag.name}</span>
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Meta Information Bar */}
              <div className="pt-6 border-t border-zywo-soft flex items-center justify-between text-xs font-medium text-zywo-muted font-sans">
                <div className="flex items-center gap-2">
                  <User className="w-3.5 h-3.5 text-zywo-slate400" />
                  <span>
                    Client: <strong className="text-zywo-slate font-semibold">{current.client}</strong>
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-zywo-slate400" />
                  <span>{current.location}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Slider Navigation Controls */}
        <div className="flex items-center justify-center gap-4 mt-8">
          {/* Left Arrow Button */}
          <button
            onClick={handlePrev}
            aria-label="Previous project"
            className="w-10 h-10 rounded-full bg-zywo-white border border-zywo-slate200/90 shadow-sm flex items-center justify-center text-zywo-slate hover:text-zywo-action hover:border-zywo-action/40 hover:shadow-md transition-all active:scale-95 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          {/* Dots Indicator */}
          <div className="flex items-center gap-2 px-2">
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                aria-label={`Go to project ${index + 1}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  index === currentIndex
                    ? "w-6 bg-zywo-action"
                    : "w-2 bg-zywo-slate300 hover:bg-zywo-slate400"
                }`}
              />
            ))}
          </div>

          {/* Right Arrow Button */}
          <button
            onClick={handleNext}
            aria-label="Next project"
            className="w-10 h-10 rounded-full bg-zywo-white border border-zywo-slate200/90 shadow-sm flex items-center justify-center text-zywo-slate hover:text-zywo-action hover:border-zywo-action/40 hover:shadow-md transition-all active:scale-95 cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
