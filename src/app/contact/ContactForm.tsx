"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, CircleAlert, Plus, X } from "lucide-react";
import { Lockup } from "@/components/Logo";
import { contactEmail, enquiryServices, whatsapp } from "@/data/contact";
import { saveToSheet } from "@/lib/sheet";

const OTHER = "Other";
const chip = "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-medium leading-5 transition-colors duration-200 sm:px-4 sm:py-2.5 sm:text-[15px]";
/* Inputs written straight onto the paper: an underline instead of a box. */
const line = "block w-full border-0 border-b border-dashed border-indigo-40 bg-transparent px-0 py-2 text-base text-ink outline-none transition-colors placeholder:text-[#8a90b8] focus:border-solid focus:border-indigo aria-[invalid=true]:border-danger";
const label = "font-accent text-xs font-bold uppercase tracking-[0.14em] text-indigo-60";

function FieldError({ id, children }: { id: string; children: string }) {
  return <p id={id} className="mt-2 flex items-start gap-1.5 text-sm text-danger"><CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />{children}</p>;
}

/* There is no form backend, so the quote request opens in WhatsApp or email for the visitor to send. */
export default function ContactForm() {
  const [items, setItems] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [opened, setOpened] = useState("");
  const [date, setDate] = useState("");
  const otherRef = useRef<HTMLInputElement>(null);

  useEffect(() => setDate(new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })), []);

  const all = [...enquiryServices, OTHER];
  const available = all.filter((s) => !items.includes(s));
  const focusChip = (s?: string) => requestAnimationFrame(() => (s ? document.querySelector<HTMLElement>(`[data-add="${s}"]`) : null)?.focus());

  function add(s: string) {
    // The chip leaves the list, so move focus to its neighbour (or into the Other line).
    const i = available.indexOf(s);
    const next = available[i + 1] ?? available[i - 1];
    setItems([...items, s]);
    if (s === OTHER) requestAnimationFrame(() => otherRef.current?.focus());
    else focusChip(next);
  }

  function remove(s: string) {
    setItems(items.filter((x) => x !== s));
    focusChip(s);
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const found: Record<string, string> = {};
    if (!get("name")) found.name = "Please write your name so we know who to reply to.";
    if (!get("message")) found.message = "Please tell us a little about the project.";
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) { e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(); return; }

    const needs = items.map((s) => (s === OTHER ? (get("other") ? `Other: ${get("other")}` : "Something else") : s));
    const lines = [`Hi Zywo, I’d like a quote. I’m ${get("name")}.`];
    if (get("brand")) lines.push(`Business: ${get("brand")}`);
    if (needs.length) lines.push(`Services: ${needs.join(", ")}`);
    const text = encodeURIComponent([...lines, "", get("message")].join("\n"));
    const email = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "email";
    saveToSheet("Sales", { Name: get("name"), Business: get("brand"), Services: needs.join(", "), Notes: get("message"), "Sent by": email ? "Email" : "WhatsApp" });
    if (email) location.href = `mailto:${contactEmail}?subject=${encodeURIComponent("Quote request")}&body=${text}`;
    else window.open(`${whatsapp}?text=${text}`, "_blank", "noopener");
    setOpened(email ? "your email app" : "WhatsApp");
  }

  return (
    <form onSubmit={submit} onInput={(e) => { const n = (e.target as HTMLInputElement).name; if (errors[n] && (e.target as HTMLInputElement).value.trim()) setErrors(({ [n]: _, ...rest }) => rest); }} noValidate aria-label="Quote request">
      {/* The paper */}
      <div className="relative">
        <div className="relative rounded-t-sm bg-white px-5 pb-8 pt-7 shadow-[0_30px_60px_-24px_rgba(42,50,118,0.35),0_2px_6px_rgba(42,50,118,0.06)] md:px-10 md:pb-10 md:pt-9">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-indigo pb-5">
            <div>
              <Lockup className="h-6 w-auto text-indigo" />
              <p className="mt-3 font-head text-2xl font-semibold text-indigo md:text-3xl">Quote request</p>
            </div>
            <dl className="text-sm sm:text-right">
              <dt className={label}>Date</dt>
              <dd className="mt-1 min-h-5 text-ink">{date}</dd>
            </dl>
          </div>

          <p className={`${label} mt-7`}>Prepared for</p>
          <div className="mt-2 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            <div>
              <label htmlFor="q-name" className="text-sm text-muted">Your name</label>
              <input id="q-name" name="name" autoComplete="name" required aria-invalid={errors.name ? true : undefined} aria-describedby={errors.name ? "q-name-error" : undefined} className={line} />
              {errors.name && <FieldError id="q-name-error">{errors.name}</FieldError>}
            </div>
            <div>
              <label htmlFor="q-brand" className="text-sm text-muted">Business name</label>
              <input id="q-brand" name="brand" autoComplete="organization" placeholder="Your business or brand" className={line} />
            </div>
          </div>

          <div className="mt-8">
            <div className="flex items-end justify-between border-b border-indigo-40 pb-2">
              <p className={label}>Services</p>
              <p className={label} aria-hidden="true">Remove</p>
            </div>
            {items.length === 0 ? (
              <p className="border-b border-dashed border-hairline py-4 text-[15px] text-muted">Nothing here yet. Tap a service below to add it.</p>
            ) : (
              <ol aria-label="Services on your quote">
                {items.map((s, i) => (
                  <li key={s} className="paper-line flex items-center gap-4 border-b border-dashed border-hairline py-3">
                    <span aria-hidden="true" className="w-6 font-head text-sm font-semibold text-peri">{String(i + 1).padStart(2, "0")}</span>
                    {s === OTHER ? (
                      <span className="flex-1">
                        <label htmlFor="q-other" className="sr-only">What else do you need?</label>
                        <input ref={otherRef} id="q-other" name="other" placeholder="Something else: tell us what" className={`${line} py-1`} />
                      </span>
                    ) : (
                      <span className="flex-1 font-head text-lg font-medium text-indigo">{s}</span>
                    )}
                    <button type="button" onClick={() => remove(s)} aria-label={`Remove ${s === OTHER ? "other service" : s}`}
                      className="grid size-8 shrink-0 place-items-center rounded-full text-muted transition-colors duration-200 hover:bg-soft hover:text-indigo">
                      <X aria-hidden="true" className="size-4" strokeWidth={2} />
                    </button>
                  </li>
                ))}
              </ol>
            )}
            {available.length > 0 && (
              <div className="mt-5 rounded-lg bg-soft p-3 sm:p-4 md:p-5">
                <p id="add-services" className="mb-3 text-sm font-medium text-indigo">{items.length ? "Add another service" : "Tap to add a service"}</p>
                <div role="group" aria-labelledby="add-services" className="flex flex-wrap gap-2">
                  {available.map((s) => (
                    <button key={s} type="button" data-add={s} onClick={() => add(s)} aria-label={`Add ${s === OTHER ? "something else" : s}`}
                      className={`${chip} bg-white text-indigo hover:border-indigo hover:bg-indigo hover:text-white ${s === OTHER ? "border-dashed border-indigo-40" : "border-hairline"}`}>
                      <Plus aria-hidden="true" className="size-4" strokeWidth={2.25} />{s}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-8">
            <label htmlFor="q-message" className={label}>Notes</label>
            <p id="q-message-hint" className="mt-1 text-sm text-muted">What you sell, who it’s for, and when you want to launch.</p>
            <textarea id="q-message" name="message" rows={5} required aria-invalid={errors.message ? true : undefined} aria-describedby={errors.message ? "q-message-error q-message-hint" : "q-message-hint"}
              className="mt-2 block w-full resize-y border-0 bg-transparent p-0 text-base leading-8 text-ink outline-none [background-image:repeating-linear-gradient(to_bottom,transparent_0,transparent_31px,#c9cde6_31px,#c9cde6_32px)] [background-attachment:local] focus-visible:ring-2 focus-visible:ring-indigo/30 aria-[invalid=true]:[background-image:repeating-linear-gradient(to_bottom,transparent_0,transparent_31px,#C0344D_31px,#C0344D_32px)]" />
            {errors.message && <FieldError id="q-message-error">{errors.message}</FieldError>}
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t-2 border-indigo pt-6">
            <p className="text-sm text-muted">Your quote request opens ready to send.</p>
            <div className="flex flex-wrap gap-3">
              <button type="submit" value="whatsapp" className="btn btn-primary">Send on WhatsApp <ArrowRight aria-hidden="true" className="size-[18px]" strokeWidth={1.75} /></button>
              <button type="submit" value="email" className="btn btn-secondary">Send by email</button>
            </div>
          </div>
        </div>
        {/* Torn bottom edge */}
        <div aria-hidden="true" className="h-3 [background:radial-gradient(circle_at_8px_0,#fff_8px,transparent_8.5px)_0_0/16px_12px_repeat-x]" />
      </div>
      <p role="status" className="mt-4 min-h-6 text-sm text-muted">{opened && `Your quote request is ready in ${opened}. Press send there and we’ll take it from here.`}</p>
    </form>
  );
}
