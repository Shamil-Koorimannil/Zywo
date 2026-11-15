import Link from "next/link";
import { ArrowUpRight, Check, Layers3, Orbit, PenTool } from "lucide-react";

export const servicePackages = [
  {
    name: "Social Media + Design Support",
    slug: "social-media-design-support",
    description: "Keep your channels active with one team for content, posting, shoots, and design.",
    icon: PenTool,
    accent: "bg-zywo-blueTint text-zywo-action",
    surface: "bg-zywo-white border-zywo-line",
    features: [
      ["Social media handling & posting", "Content calendars, account management, and regular publishing."],
      ["Content creation", "Ideas, captions, and creative assets planned around your audience and brand."],
      ["Content shoots", "Original photos and videos planned around your content calendar."],
      ["Design support", "Turnaround of 1–3 days for up to three active requests at a time."],
    ],
    note: "Additional concurrent design requests can extend turnaround.",
  },
  {
    name: "Complete Digital Partnership",
    slug: "complete-digital-partnership",
    description: "Bring your ads, website, search visibility, and day-to-day marketing together.",
    icon: Layers3,
    accent: "bg-zywo-violetTint text-zywo-navy",
    surface: "bg-zywo-white border-zywo-line",
    features: [
      ["Performance marketing", "Meta and Google ad management, tracking, and monthly optimization."],
      ["SEO", "Build organic search visibility over time."],
      ["Social media management", "Content creation, channel management, and regular posting."],
      ["Design services", "In-house design for ads, social posts, and brand visuals."],
      ["E-commerce website", "An online store built to work with your ads and SEO."],
      ["Dedicated staff", "One dedicated team member and a clear point of contact."],
      ["One complimentary shoot", "Fresh visuals for your website, ads, and social channels."],
    ],
    note: "Ad spend is billed directly to the client. Additional shoots are billed separately.",
  },
  {
    name: "360° Partnership",
    slug: "360-partnership",
    description: "Build on Complete Digital with quarterly campaigns, deeper analysis, and ongoing media support.",
    icon: Orbit,
    accent: "bg-zywo-blueTint text-zywo-action",
    surface: "bg-zywo-blueTint/55 border-zywo-action/30",
    features: [
      ["Complete Digital services", "Performance marketing, SEO, social media, design, and an e-commerce website."],
      ["Four campaigns a year", "One campaign each quarter, with strategy, creative, and rollout handled by Zywo."],
      ["Data analysis", "Sales and marketing data guide campaign decisions and budget allocation."],
      ["Media support", "Shoots and fresh visuals for campaigns as needed."],
      ["Two dedicated team members", "Two people assigned to your account for ongoing coordination and delivery."],
    ],
    note: "Ad spend, campaign channel costs such as outdoor media, anchor fees, and additional shoot costs are billed separately.",
  },
];

export function PackageFeatures({ features }: { features: string[][] }) {
  return (
    <ul className="space-y-3.5">
      {features.map(([title, detail]) => (
        <li key={title} className="flex items-start gap-2.5">
          <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-zywo-action" />
          <div className="text-sm leading-snug">
            <p className="font-semibold">{title}</p>
            <p className="mt-0.5 leading-relaxed text-zywo-body">{detail}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function ServicePackages({ overview = false }: { overview?: boolean }) {
  return (
    <section id={overview ? "services" : "packages"} aria-labelledby="packages-title" className="rounded-[2rem] border border-zywo-line bg-zywo-white p-5 shadow-sm sm:p-8 lg:p-10">
      <header className="mb-7 flex flex-wrap items-end justify-between gap-5 sm:mb-9">
        <h2 id="packages-title" className="text-4xl leading-tight tracking-tight sm:text-5xl">Service packages</h2>
        <Link href={overview ? "/services#packages" : "/contact"} className="inline-flex items-center gap-2 rounded-full bg-zywo-navy px-5 py-2.5 text-sm font-semibold text-zywo-white transition-colors hover:bg-zywo-navyLight">
          {overview ? "Compare packages" : "Talk to us"} <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      </header>

      <div className="grid gap-4 lg:grid-cols-3 xl:gap-5">
        {servicePackages.map(({ slug, name, description, icon: Icon, accent, surface, features, note }) => (
          <article key={slug} className={`motion-surface flex flex-col rounded-3xl border p-5 sm:p-6 ${surface}`}>
            <div className={`mb-5 grid size-12 place-items-center rounded-2xl ${accent}`}>
              <Icon aria-hidden="true" className="size-6" />
            </div>
            <h3 className="text-2xl leading-tight tracking-tight">{name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-zywo-body">{description}</p>

            {!overview && (
              <>
                <div className="my-5 border-t border-zywo-line pt-5">
                  <PackageFeatures features={features} />
                </div>
                <p className="mt-auto border-t border-zywo-line pt-4 text-xs leading-relaxed text-zywo-body">{note}</p>
              </>
            )}

            <div className={overview ? "mt-auto pt-6" : "mt-5"}>
              <Link
                href={`/services/${slug}`}
                aria-label={`View ${name} details`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-zywo-navy underline-offset-4 hover:underline"
              >
                View package <ArrowUpRight aria-hidden="true" className="size-4 text-zywo-action" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
