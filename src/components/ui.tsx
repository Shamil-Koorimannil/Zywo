import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight } from "lucide-react";

export const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** Headline in two beats, revealed line by line. */
export function Beat({ as: Tag = "h2", title, accent, className = "display-l", id }: { as?: "h1" | "h2"; title: string; accent?: string; className?: string; id?: string }) {
  return (
    <Tag id={id} data-lines className={`lines ${className}`}>
      <span className="line"><span>{title}</span></span>{" "}
      {accent && <span className="line" style={delay(90)}><span className="text-peri">{accent}</span></span>}
    </Tag>
  );
}

export function SectionHeader({ eyebrow, title, accent, aside, id }: { eyebrow: string; title: string; accent?: string; aside?: ReactNode; id?: string }) {
  return (
    <header className="mb-10 grid gap-6 md:mb-14 md:grid-cols-[1.6fr_1fr] md:items-end md:gap-12">
      <div>
        <p className="eyebrow mb-3" data-reveal>{eyebrow}</p>
        <Beat id={id} title={title} accent={accent} />
      </div>
      {aside && <div className="lead max-w-md md:justify-self-end" data-reveal>{aside}</div>}
    </header>
  );
}

export function PageHero({ eyebrow, title, accent, children, art }: { eyebrow: string; title: string; accent?: string; children?: ReactNode; art?: ReactNode }) {
  return (
    <div className="p-2 md:p-3">
      <header className="relative overflow-hidden rounded-xl bg-soft">
        <div className="shell relative grid min-h-[66svh] items-end gap-8 pb-12 pt-32 md:grid-cols-[1.35fr_1fr] md:pb-16">
          <div>
            <p className="eyebrow mb-4">{eyebrow}</p>
            <Beat as="h1" title={title} accent={accent} className="display-xl" />
            {children && <div className="lead mt-6 max-w-xl" data-reveal>{children}</div>}
          </div>
          {art && <div className="max-md:order-first max-md:-mb-4" data-reveal>{art}</div>}
        </div>
      </header>
    </div>
  );
}

export function ArrowLink({ href, children, variant = "btn btn-primary" }: { href: string; children: ReactNode; variant?: string }) {
  return (
    <Link href={href} className={variant}>
      {children} <ArrowRight aria-hidden="true" className="size-[18px]" strokeWidth={1.75} />
    </Link>
  );
}

/** Pre-sized 4:5 artwork, served as static files. */
export function Poster({ slug, n, alt, sizes, className = "", eager = false }: { slug: string; n: number; alt: string; sizes: string; className?: string; eager?: boolean }) {
  return (
    <img
      src={`/work/${slug}/${n}-640.webp`}
      srcSet={`/work/${slug}/${n}-640.webp 640w, /work/${slug}/${n}-1280.webp 1280w`}
      sizes={sizes} alt={alt} width={640} height={800}
      loading={eager ? "eager" : "lazy"} decoding="async"
      className={`block h-auto w-full bg-peri-40 object-cover ${className}`}
    />
  );
}
