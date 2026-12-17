import Link from "next/link";
import { contactEmail, hours, hubLocation, phone, phoneHref, whatsapp } from "@/data/contact";
import { Lockup } from "./Logo";
import { Orb } from "./Glass";
import { ArrowLink, Beat } from "./ui";

const links = [["/work", "Work"], ["/services", "Services"], ["/approach", "Approach"], ["/about", "About"], ["/careers", "Careers"], ["/contact", "Contact"]];

export default function Footer({ cta = true }: { cta?: boolean }) {
  return (
    <footer className="p-2 md:p-3">
      <div className="overflow-hidden rounded-xl bg-soft">
        {cta && (
          <div className="shell grid items-center gap-6 pb-8 pt-20 md:grid-cols-[1.3fr_1fr] md:pt-28">
            <div>
              <Beat title="Let’s make" accent="an impression." className="display-xl" />
              <p className="lead mt-6 max-w-md" data-reveal>Tell us what you’re building. We’ll tell you what we’d change, and why.</p>
              <div className="mt-8" data-reveal><ArrowLink href="/contact">Start a project</ArrowLink></div>
            </div>
            <Orb className="w-full max-md:max-w-sm" />
          </div>
        )}
        <div className="shell pb-8 pt-14">
          <div className="grid gap-10 border-t border-peri-60 pt-10 md:grid-cols-[1.4fr_1fr_1.2fr]">
            <div>
              <Link href="/" aria-label="Zywo home" className="inline-block text-indigo"><Lockup className="h-10 w-auto" /></Link>
              <p className="mt-4 text-sm text-muted">{hubLocation}</p>
              <p className="mt-1 text-sm text-muted">{hours}</p>
            </div>
            <nav aria-label="Footer">
              <ul className="-my-2 grid grid-cols-2 gap-x-6">
                {links.map(([href, label]) => <li key={href}><Link href={href} className="inline-block py-2 text-[15px] font-medium text-indigo hover:text-indigo-60">{label}</Link></li>)}
              </ul>
            </nav>
            <ul className="-my-2 grid content-start text-[15px] font-medium text-indigo md:justify-self-end">
              <li><a href={`mailto:${contactEmail}`} className="inline-block py-2 hover:text-indigo-60">{contactEmail}</a></li>
              <li><a href={phoneHref} className="inline-block py-2 hover:text-indigo-60">{phone}</a></li>
              <li><a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-block py-2 hover:text-indigo-60">WhatsApp</a></li>
            </ul>
          </div>
          <p className="mt-12 text-xs text-muted">© {new Date().getFullYear()} Zywo. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
