import { ArrowUpRight, Facebook, Instagram, Linkedin, MessageCircle } from "lucide-react";
import { socials } from "@/data/contact";

const icon = "size-[18px] transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110";
const icons: Record<(typeof socials)[number]["name"], React.ReactNode> = {
  Instagram: <Instagram aria-hidden="true" className={icon} strokeWidth={1.75} />,
  LinkedIn: <Linkedin aria-hidden="true" className={icon} strokeWidth={1.75} />,
  Behance: <span aria-hidden="true" className={`${icon} grid place-items-center font-head text-[13px] font-bold leading-none`}>Bē</span>,
  Facebook: <Facebook aria-hidden="true" className={icon} strokeWidth={1.75} />,
  WhatsApp: <MessageCircle aria-hidden="true" className={icon} strokeWidth={1.75} />,
};

const tones = {
  light: {
    chip: "border-hairline bg-white text-indigo hover:border-indigo hover:text-white focus-visible:border-indigo",
    fill: "bg-indigo",
    dot: "bg-soft text-indigo group-hover:bg-white group-hover:text-indigo",
  },
  dark: {
    chip: "border-white/20 bg-white/5 text-white hover:border-white hover:text-indigo focus-visible:border-white",
    fill: "bg-white",
    dot: "bg-white/10 text-white group-hover:bg-indigo group-hover:text-white",
  },
};

/* Each chip fills from below on hover, the icon tilts and an arrow slides in. */
export default function Socials({ tone = "light", className = "" }: { tone?: keyof typeof tones; className?: string }) {
  const t = tones[tone];
  return (
    <ul aria-label="Zywo on social media" className={`flex flex-wrap gap-2 ${className}`}>
      {socials.map((s) => (
        <li key={s.name}>
          <a href={s.href} target="_blank" rel="noopener noreferrer" title={s.handle}
            className={`group relative isolate inline-flex items-center gap-2.5 overflow-hidden rounded-full border py-1.5 pl-1.5 pr-4 text-sm font-medium transition-colors duration-300 ${t.chip}`}>
            <span aria-hidden="true" className={`absolute inset-0 -z-10 translate-y-full rounded-full transition-transform duration-300 ease-out group-hover:translate-y-0 ${t.fill}`} />
            <span className={`grid size-8 place-items-center rounded-full transition-colors duration-300 ${t.dot}`}>{icons[s.name]}</span>
            {s.name}
            <ArrowUpRight aria-hidden="true" className="-ml-1 size-0 opacity-0 transition-all duration-300 group-hover:ml-0 group-hover:size-4 group-hover:opacity-100" strokeWidth={2} />
            <span className="sr-only">: {s.handle} (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
