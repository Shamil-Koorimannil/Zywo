import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Footer from "@/components/Footer";
import { Beat } from "@/components/ui";
import { teamPortrait, teamProfiles } from "@/data/team";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => teamProfiles.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const m = teamProfiles.find((x) => x.slug === slug);
  return m ? { title: `${m.name}, ${m.role}`, description: m.bio } : {};
}

export default async function ProfilePage({ params }: Props) {
  const { slug } = await params;
  const i = teamProfiles.findIndex((x) => x.slug === slug);
  const m = teamProfiles[i];
  if (!m) notFound();
  const n = teamProfiles.length;
  const prev = teamProfiles[(i - 1 + n) % n], next = teamProfiles[(i + 1) % n];
  const social = [["Instagram", m.instagram], ["LinkedIn", m.linkedin]].filter((s): s is [string, string] => Boolean(s[1]));

  return (
    <>
      <main id="main" className="p-2 md:p-3">
        <div className="overflow-hidden rounded-xl bg-soft">
          <div className="shell grid min-h-[calc(100svh-24px)] gap-x-12 pt-28 md:grid-cols-[1.1fr_1fr]">
            <div className="self-center pb-10">
              <Link href="/#team" className="link mb-8"><ArrowLeft aria-hidden="true" className="size-[18px]" strokeWidth={1.75} /> All team</Link>
              <Beat as="h1" title={m.name} className="display-xl" />
              <p className="title-3 mt-4 font-head text-peri">{m.role}</p>
              <p className="lead mt-6 max-w-lg">{m.bio}</p>
              <p className="mt-6 text-muted"><span className="font-medium text-indigo">Focus:</span> {m.specialty}</p>
              {social.length > 0 && (
                <ul className="mt-8 flex flex-wrap gap-3">
                  {social.map(([label, href]) => <li key={label}><a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-outline">{label} <ArrowUpRight aria-hidden="true" className="size-[18px]" strokeWidth={1.75} /></a></li>)}
                </ul>
              )}
            </div>
            <img src={teamPortrait(m.photo)} alt={m.name} className="mx-auto h-[min(70svh,720px)] w-full self-end object-contain object-bottom" />
          </div>
        </div>
        <nav aria-label="Team profiles" className="shell flex justify-between gap-6 py-10">
          <Link href={`/${prev.slug}`} className="link"><ArrowLeft aria-hidden="true" className="size-[18px]" strokeWidth={1.75} /> {prev.name}</Link>
          <Link href={`/${next.slug}`} className="link">{next.name} <ArrowRight aria-hidden="true" className="size-[18px]" strokeWidth={1.75} /></Link>
        </nav>
      </main>
      <Footer cta={false} />
    </>
  );
}
