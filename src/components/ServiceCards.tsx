import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { GlassArt } from "./Glass";
import { delay, SectionHeader } from "./ui";

export default function ServiceCards() {
  return (
    <section id="services" className="shell band">
      <SectionHeader eyebrow="Services" title="Creative solutions," accent="built to convert." aside="One team for the whole job, so the brand, the campaign and the website pull the same way." />
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {services.map((s, i) => (
          <div key={s.slug} data-reveal style={delay(i * 70)}>
            <Link href={`/services#${s.slug}`} className="lift relative flex h-[420px] flex-col overflow-hidden rounded-lg border border-hairline bg-diagonal p-6">
              <h3 className="title-3">{s.title}</h3>
              <p className="mt-2 max-w-[17rem] text-muted">{s.summary}</p>
              <GlassArt kind={s.glass} className="absolute -right-10 bottom-0 w-[112%] max-w-none" />
              <span className="relative mt-auto grid size-11 place-items-center rounded-full bg-indigo text-white"><ArrowRight aria-hidden="true" className="size-5" strokeWidth={1.75} /></span>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
