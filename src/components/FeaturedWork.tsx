import { featured } from "@/data/work";
import FeaturedScene from "./FeaturedScene";
import { ArrowLink, SectionHeader } from "./ui";

export default function FeaturedWork() {
  return (
    <section id="work" className="bg-milk pt-16 md:pt-24">
      <div className="shell">
        <SectionHeader eyebrow="Selected work" title="Ideas people" accent="keep talking about." aside={<ArrowLink href="/work" variant="link">See all work</ArrowLink>} />
      </div>
      <FeaturedScene projects={featured.map(({ slug, client, title, kind, summary, images }) => ({ slug, client, title, kind, summary, alts: images.slice(0, 3).map((i) => i.alt) }))} />
    </section>
  );
}
