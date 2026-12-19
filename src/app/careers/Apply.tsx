"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check, CircleAlert, UserRound } from "lucide-react";
import { Lockup } from "@/components/Logo";
import { careersEmail } from "@/data/contact";
import { saveToSheet } from "@/lib/sheet";
import { crafts } from "@/data/people";

const OTHER = "Something else";
/* Inputs written straight onto the card: an underline instead of a box. */
const line = "block w-full border-0 border-b border-dashed border-indigo-40 bg-transparent px-0 py-2 text-base text-ink outline-none transition-colors placeholder:text-[#8a90b8] focus:border-solid focus:border-indigo aria-[invalid=true]:border-danger";
const label = "font-accent text-xs font-bold uppercase tracking-[0.14em] text-indigo-60";

function FieldError({ id, children }: { id: string; children: string }) {
  return <p id={id} className="mt-2 flex items-start gap-1.5 text-sm text-danger"><CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />{children}</p>;
}

const initials = (name: string) => name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? "").join("");

/** A badge the visitor fills in. No backend: it opens in their email app, where they can attach a CV. */
export default function Apply() {
  const [name, setName] = useState("");
  const [craft, setCraft] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [opened, setOpened] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const found: Record<string, string> = {};
    if (!get("name")) found.name = "Please write your name so we know who you are.";
    if (!craft) found.craft = "Please pick what you make.";
    if (!/^https?:\/\/\S+\.\S+/.test(get("portfolio"))) found.portfolio = "Please add the full link to your work, starting with https://";
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) { e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(); return; }
    const what = craft === OTHER ? get("other") || OTHER : craft;
    const body = `Hi Zywo, I’m ${get("name")}.\nI make: ${what}\nMy work: ${get("portfolio")}\n\n${get("message")}`;
    saveToSheet("HR", { Name: get("name"), "I make": what, Portfolio: get("portfolio"), "Proudest piece": get("message") });
    location.href = `mailto:${careersEmail}?subject=${encodeURIComponent(`Portfolio: ${what}`)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  const clear = (n: string) => { if (errors[n]) setErrors(({ [n]: _, ...rest }) => rest); };

  return (
    <form onSubmit={submit} noValidate aria-label="Send your work" className="mx-auto w-full max-w-xl">
      {/* Lanyard clip */}
      <div aria-hidden="true" className="mx-auto h-10 w-16 rounded-t-lg border-x-[6px] border-t-[6px] border-indigo-40" />
      <div className="relative -mt-1 overflow-hidden rounded-[20px] bg-white shadow-[0_30px_60px_-24px_rgba(42,50,118,0.35),0_2px_6px_rgba(42,50,118,0.06)]">
        <div aria-hidden="true" className="absolute left-1/2 top-3 h-2.5 w-14 -translate-x-1/2 rounded-full bg-white/25" />

        <div className="bg-indigo px-5 pb-5 pt-9 text-white md:px-9">
          <Lockup className="h-6 w-auto text-white" />
        </div>

        <div className="px-5 pb-8 pt-7 md:px-9">
          <div className="flex items-end gap-5">
            <div aria-hidden="true" className="grid size-20 shrink-0 place-items-center rounded-full bg-gradient-to-br from-peri-60 to-indigo-20 font-head text-2xl font-semibold text-indigo md:size-24 md:text-3xl">
              {initials(name) || <UserRound className="size-10 md:size-12" strokeWidth={1.5} />}
            </div>
            <div className="min-w-0 flex-1">
              <label htmlFor="a-name" className={label}>Name</label>
              <input id="a-name" name="name" autoComplete="name" value={name} onChange={(e) => { setName(e.target.value); if (e.target.value.trim()) clear("name"); }}
                aria-invalid={errors.name ? true : undefined} aria-describedby={errors.name ? "a-name-error" : undefined} className={`${line} font-head text-xl font-semibold text-indigo`} />
            </div>
          </div>
          {errors.name && <FieldError id="a-name-error">{errors.name}</FieldError>}

          <fieldset className="mt-8" aria-describedby={errors.craft ? "a-craft-error" : undefined}>
            <legend className={label}>I make</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {[...crafts, OTHER].map((c) => (
                <label key={c} className="cursor-pointer">
                  <input type="radio" name="craft" value={c} checked={craft === c} onChange={() => { setCraft(c); clear("craft"); }} className="peer sr-only" />
                  <span className={`inline-flex items-center gap-1.5 rounded-full border bg-white px-3.5 py-2 text-sm font-medium leading-5 text-indigo transition-colors duration-200 hover:border-indigo peer-checked:border-indigo peer-checked:bg-indigo peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-indigo/40 sm:text-[15px] ${c === OTHER ? "border-dashed border-indigo-40" : "border-hairline"}`}>
                    {craft === c && <Check aria-hidden="true" className="size-4" strokeWidth={2.25} />}{c}
                  </span>
                </label>
              ))}
            </div>
            {craft === OTHER && (
              <div className="paper-line mt-4">
                <label htmlFor="a-other" className="sr-only">What do you make?</label>
                <input id="a-other" name="other" placeholder="Tell us what you make" className={line} />
              </div>
            )}
            {errors.craft && <FieldError id="a-craft-error">{errors.craft}</FieldError>}
          </fieldset>

          <div className="mt-8">
            <label htmlFor="a-portfolio" className={label}>My work lives at</label>
            <input id="a-portfolio" name="portfolio" type="url" inputMode="url" placeholder="https://" onInput={() => clear("portfolio")}
              aria-invalid={errors.portfolio ? true : undefined} aria-describedby={errors.portfolio ? "a-portfolio-error" : undefined} className={line} />
            {errors.portfolio && <FieldError id="a-portfolio-error">{errors.portfolio}</FieldError>}
          </div>

          <div className="mt-8">
            <label htmlFor="a-message" className={label}>The piece I’m proudest of, and why</label>
            <textarea id="a-message" name="message" rows={4}
              className="mt-2 block w-full resize-y border-0 bg-transparent p-0 text-base leading-8 text-ink outline-none [background-image:repeating-linear-gradient(to_bottom,transparent_0,transparent_31px,#c9cde6_31px,#c9cde6_32px)] [background-attachment:local] focus-visible:ring-2 focus-visible:ring-indigo/30" />
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-end gap-5 border-t-2 border-dashed border-indigo-40 pt-6">
            <button type="submit" className="btn btn-primary">Send my work <ArrowRight aria-hidden="true" className="size-[18px]" strokeWidth={1.75} /></button>
          </div>
        </div>
      </div>
      <p role="status" className="mt-4 min-h-6 text-sm text-muted">{opened && `Your note is ready in your email app. If nothing opened, write to ${careersEmail}.`}</p>
    </form>
  );
}
