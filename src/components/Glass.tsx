import { useId } from "react";
import type { Glass } from "@/data/services";

type Props = { className?: string };
const useIds = () => useId().replace(/[^a-z0-9]/gi, "");

export function Orb({ className = "" }: Props) {
  const id = useIds();
  return (
    <svg viewBox="0 0 320 240" aria-hidden="true" className={className}>
      <defs>
        <radialGradient id={`${id}o`} cx="34%" cy="26%" r="80%">
          <stop offset="0" stopColor="#fff" /><stop offset=".35" stopColor="#E6F4FF" /><stop offset=".68" stopColor="#BBBDFF" /><stop offset="1" stopColor="#8C90DE" />
        </radialGradient>
      </defs>
      {[46, 82, 118, 150].map((r, i) => (
        <ellipse key={r} className="ring" style={{ animationDelay: `${i * -2}s` }} cx="160" cy="176" rx="150" ry="40" fill="none" stroke="#8C90DE" strokeWidth="1.5" />
      ))}
      <ellipse cx="160" cy="178" rx="44" ry="9" fill="#5F65AF" opacity=".28" />
      <circle className="drift" cx="160" cy="112" r="58" fill={`url(#${id}o)`} />
    </svg>
  );
}

export function Panes({ className = "" }: Props) {
  const id = useIds();
  return (
    <svg viewBox="0 0 320 240" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${id}p`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#EFFCFF" /><stop offset="1" stopColor="#A6B4EE" /></linearGradient>
      </defs>
      <g className="drift">
        {Array.from({ length: 7 }, (_, i) => (
          <rect key={i} x="106" y="46" width="98" height="136" rx="12" fill={`url(#${id}p)`} fillOpacity={0.42 + i * 0.07} stroke="#fff" strokeWidth="1.2" transform={`rotate(${-24 + i * 7} 160 250) translate(${i * 3} 0)`} />
        ))}
      </g>
    </svg>
  );
}

export function Ribbon({ className = "" }: Props) {
  const id = useIds();
  const tones = ["#E6F4FF", "#CAD7FF", "#A6B4EE", "#8C90DE", "#5F65AF"];
  return (
    <svg viewBox="0 0 320 240" aria-hidden="true" className={className}>
      <defs>
        {tones.map((t, i) => (
          <linearGradient key={t} id={`${id}r${i}`}><stop stopColor="#fff" /><stop offset=".35" stopColor={t} /><stop offset=".6" stopColor={tones[Math.max(0, i - 1)]} /><stop offset="1" stopColor={t} /></linearGradient>
        ))}
      </defs>
      <g className="drift">
        {tones.map((t, i) => (
          <path key={t} d={`M-10 ${150 + i * 12}C50 ${82 + i * 15} 96 ${104 + i * 13} 150 ${138 + i * 7}S250 ${150 + i * 2} 330 ${52 + i * 13}`} fill="none" stroke={`url(#${id}r${i})`} strokeWidth="17" />
        ))}
      </g>
    </svg>
  );
}

export function Layers({ className = "" }: Props) {
  const id = useIds();
  return (
    <svg viewBox="0 0 320 240" aria-hidden="true" className={className}>
      <defs>
        {[["#CAD7FF", "#8C90DE"], ["#EFFCFF", "#BBBDFF"]].map(([a, b], i) => (
          <linearGradient key={a} id={`${id}l${i}`} x1="0" y1="0" x2="1" y2="1"><stop stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
        ))}
      </defs>
      <ellipse cx="160" cy="206" rx="78" ry="14" fill="#5F65AF" opacity=".16" />
      {[4, 3, 2, 1, 0].map((i) => (
        <g key={i} className="drift" style={{ animationDelay: `${i * -0.7}s` }}><path d="M152 43q8-4 16 0l66 35q8 5 0 10l-66 35q-8 4-16 0l-66-35q-8-5 0-10z" transform={`translate(0 ${i * 24})`} fill={`url(#${id}l${i ? 1 : 0})`} fillOpacity=".92" stroke="#fff" strokeWidth="1" /></g>
      ))}
    </svg>
  );
}

export function GlassArt({ kind, className }: Props & { kind: Glass }) {
  const Art = { orb: Orb, panes: Panes, ribbon: Ribbon, layers: Layers }[kind];
  return <Art className={className} />;
}
