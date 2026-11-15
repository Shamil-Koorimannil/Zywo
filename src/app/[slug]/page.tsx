import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Instagram, Linkedin } from "lucide-react";
import { teamPortrait, teamProfiles } from "@/data/team";

type ProfileProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return teamProfiles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProfileProps): Promise<Metadata> {
  const { slug } = await params;
  const profile = teamProfiles.find((member) => member.slug === slug);
  if (!profile) return {};

  return {
    title: `${profile.name} | ${profile.role} at Zywo`,
    description: profile.bio,
  };
}

const number = (value: number) => String(value).padStart(2, "0");

export default async function TeamProfilePage({ params }: ProfileProps) {
  const { slug } = await params;
  const index = teamProfiles.findIndex((member) => member.slug === slug);
  const member = teamProfiles[index];
  if (!member) notFound();

  const previous = teamProfiles[(index - 1 + teamProfiles.length) % teamProfiles.length];
  const next = teamProfiles[(index + 1) % teamProfiles.length];
  const socialLinks = [
    { href: member.instagram, label: "Instagram", Icon: Instagram },
    { href: member.linkedin, label: "LinkedIn", Icon: Linkedin },
  ];

  return (
    <main className="relative isolate grid min-h-svh overflow-hidden bg-zywo-canvas text-zywo-navy lg:grid-cols-[44%_56%]">
      <div aria-hidden="true" className="absolute -right-36 -bottom-48 -z-10 size-[28rem] rounded-full bg-zywo-periwinkleLight lg:size-[38rem]" />

      <div className="relative isolate order-2 min-h-[min(110vw,32rem)] overflow-hidden lg:order-none lg:min-h-svh">
        <div aria-hidden="true" className="absolute bottom-0 right-0 -z-10 h-full w-[115%] rounded-tr-[85%] bg-zywo-periwinkleLight lg:top-0 lg:w-[125%]" />
        <Image
          src={teamPortrait(member.photo)}
          alt={member.name}
          fill
          priority
          sizes="(min-width: 1024px) 44vw, 100vw"
          className="object-contain object-bottom grayscale"
        />
      </div>

      <article className="relative flex flex-col justify-center px-6 pb-10 pt-9 sm:px-12 sm:pt-14 lg:px-12 lg:py-20 xl:px-16">
        <header className="flex items-center gap-3 sm:gap-5">
          <a href="/#team" className="inline-flex shrink-0 items-center gap-2 rounded-full border border-zywo-line bg-zywo-white px-3 py-2 text-xs font-semibold transition-colors hover:bg-zywo-blueTint sm:px-4 sm:text-sm">
            <ArrowLeft aria-hidden="true" className="size-4" /> Back to Zywo
          </a>
          <span aria-hidden="true" className="h-px w-full max-w-48 bg-zywo-muted/60" />
          <span className="ml-auto shrink-0 font-semibold tracking-wider tabular-nums" aria-label={`Profile ${index + 1} of ${teamProfiles.length}`}>
            {number(index + 1)} <span className="font-normal text-zywo-muted">/ {number(teamProfiles.length)}</span>
          </span>
        </header>

        <div className="mt-10 grid gap-7 lg:mt-16 xl:grid-cols-[minmax(0,1fr)_auto] xl:items-center">
          <div>
            <h1 className="max-w-2xl break-words font-body text-[clamp(2.65rem,5vw,5.5rem)] font-extrabold leading-[0.99] tracking-tighter">
              {member.name}
            </h1>
            <p className="mt-5 border-l-[5px] border-zywo-action pl-4 text-xl font-medium leading-tight text-zywo-slate sm:text-2xl">
              {member.role}
            </p>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-zywo-slate sm:text-lg lg:mt-10">
              {member.bio}
            </p>

            <dl className="mt-8 border-t border-zywo-line pt-5 lg:mt-10">
              <dt className="text-xs font-semibold uppercase tracking-widest text-zywo-muted">Focus</dt>
              <dd className="mt-2 text-lg font-bold sm:text-xl">{member.specialty}</dd>
            </dl>

            {socialLinks.some(({ href }) => href) && (
              <div className="mt-7 flex gap-3 lg:mt-9">
                {socialLinks.map(({ href, label, Icon }) => href && (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} on ${label}`} className="grid size-12 place-items-center rounded-xl border border-zywo-navy transition-colors hover:border-zywo-action hover:text-zywo-action">
                    <Icon aria-hidden="true" className="size-5" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <nav aria-label="Team profile navigation" className="flex gap-3 xl:flex-col">
            <Link href={`/${previous.slug}`} aria-label={`Previous profile, ${previous.name}`} className="grid size-12 place-items-center rounded-full border border-zywo-slate transition-colors hover:border-zywo-action hover:text-zywo-action sm:size-14">
              <ArrowLeft aria-hidden="true" className="size-6" />
            </Link>
            <Link href={`/${next.slug}`} aria-label={`Next profile, ${next.name}`} className="grid size-12 place-items-center rounded-full bg-zywo-navy text-zywo-white transition-colors hover:bg-zywo-action sm:size-14">
              <ArrowRight aria-hidden="true" className="size-6" />
            </Link>
          </nav>
        </div>
      </article>
    </main>
  );
}
