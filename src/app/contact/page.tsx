import type { Metadata } from "next";
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Footer from "@/components/Footer";
import { Beat } from "@/components/ui";
import { contactEmail, hours, hubLocation, phone, phoneHref, whatsapp } from "@/data/contact";
import ContactForm from "./ContactForm";

export const metadata: Metadata = { title: "Contact", description: "Start a project with Zywo. Message us on WhatsApp, by email or by phone." };

const channels = [
  { label: "WhatsApp", note: "The quickest way", value: phone, href: whatsapp, Icon: MessageCircle, external: true },
  { label: "Call us", note: "During working hours", value: phone, href: phoneHref, Icon: Phone, external: false },
  { label: "Email", note: "For briefs and files", value: contactEmail, href: `mailto:${contactEmail}`, Icon: Mail, external: false },
];

const next = ["You send us the brief", "We talk it through with you", "You get a plan and a quote"];

export default function ContactPage() {
  return (
    <>
      <main id="main" className="p-2 md:p-3">
        <div className="rounded-xl bg-soft">
          <div className="shell pb-12 pt-32 lg:pb-16 lg:pt-40">
            <p className="eyebrow mb-4">Contact</p>
            <Beat as="h1" title="Tell us what" accent="you’re building." className="display-xl" />
            <p className="lead mt-6 max-w-xl" data-reveal>Build your quote: add the services you need, fill in a few details and send it. Or skip it and message us directly.</p>
          </div>

          <div className="shell grid gap-4 pb-4 md:pb-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-5 lg:pb-16">
            <div className="order-2 lg:order-2" data-reveal>
              <ContactForm />
            </div>

            <aside aria-labelledby="talk-title" className="order-3 flex flex-col rounded-xl bg-indigo p-6 text-white md:p-9 lg:sticky lg:top-28 lg:order-1 lg:self-start">
              <h2 id="talk-title" className="title-3 font-head font-semibold text-white">Rather just talk?</h2>
              <ul className="mt-6 grid gap-2.5">
                {channels.map(({ label, note, value, href, Icon, external }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-center gap-4 rounded-lg bg-white/[0.07] p-4 ring-1 ring-white/10 transition-colors duration-200 hover:bg-white hover:text-indigo"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10 text-white transition-colors duration-200 group-hover:bg-indigo">
                        <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm text-peri-60 transition-colors duration-200 group-hover:text-muted">{label} · {note}</span>
                        <span className="block truncate font-head text-lg font-semibold">{value}</span>
                      </span>
                      <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.75} />
                      {external && <span className="sr-only">(opens in a new tab)</span>}
                    </a>
                  </li>
                ))}
              </ul>

              <dl className="mt-7 grid gap-3 text-sm text-peri-60">
                <div className="flex gap-3"><dt><MapPin aria-hidden="true" className="size-[18px]" strokeWidth={1.75} /><span className="sr-only">Studio</span></dt><dd>{hubLocation}</dd></div>
                <div className="flex gap-3"><dt><Clock aria-hidden="true" className="size-[18px]" strokeWidth={1.75} /><span className="sr-only">Hours</span></dt><dd>{hours}</dd></div>
              </dl>

              <div className="mt-8 border-t border-white/15 pt-7">
                <h3 className="font-accent text-sm font-bold uppercase tracking-[0.12em] text-peri-60">What happens next</h3>
                <ol className="mt-5 grid gap-4">
                  {next.map((s, i) => (
                    <li key={s} className="flex items-center gap-4">
                      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white font-head text-sm font-semibold text-indigo">{i + 1}</span>
                      <span className="text-white">{s}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer cta={false} />
    </>
  );
}
