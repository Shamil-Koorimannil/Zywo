import Link from "next/link";
import { teamMembers, teamPortrait } from "@/data/team";
import { SectionHeader } from "./ui";

export default function Team() {
  const unseen = teamMembers.filter((m) => !m.photo).map((m) => m.name);
  return (
    <section id="team" className="shell band">
      <SectionHeader eyebrow="Team" title="The people" accent="behind the work." aside="Strategists, designers, filmmakers and engineers on one team. You talk to the people doing the work." />
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
        {teamMembers.filter((m) => m.photo && m.slug).map((m) => (
          <li key={m.slug} data-reveal>
            <Link href={`/${m.slug}`} className="lift group block h-full overflow-hidden rounded-lg border border-hairline bg-white">
              <span className="relative block aspect-[4/5] overflow-hidden bg-soft">
                <img src={teamPortrait(m.photo!)} alt="" loading="lazy" decoding="async" className="absolute inset-x-0 bottom-0 mx-auto h-[88%] w-full origin-bottom object-contain object-bottom transition-transform duration-500 ease-out group-hover:scale-[1.04]" />
              </span>
              <span className="block p-4 md:p-5">
                <span className="title-4 block font-head text-indigo">{m.name}</span>
                <span className="mt-1 block text-sm text-muted">{m.role}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {unseen.length > 0 && <p className="mt-6 text-muted">Also on the team: {unseen.join(", ")}.</p>}
    </section>
  );
}
