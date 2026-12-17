"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import Field from "@/components/Field";
import { contactEmail } from "@/data/contact";
import { crafts } from "@/data/people";

/** No backend: the note opens in the visitor's email app, where they can attach a CV. */
export default function Apply() {
  const [craft, setCraft] = useState(crafts[0]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [opened, setOpened] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const found: Record<string, string> = {};
    if (!get("name")) found.name = "Enter your full name.";
    if (!/^https?:\/\/\S+\.\S+/.test(get("portfolio"))) found.portfolio = "Enter the full link to your portfolio, starting with https://";
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) { e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(); return; }
    const body = `Name: ${get("name")}\nWhat I do: ${craft}\nPortfolio: ${get("portfolio")}\n\n${get("message")}`;
    location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(`Portfolio: ${craft}`)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-6 rounded-xl border border-hairline bg-white p-6 md:p-10">
      <Field label="Full name" error={errors.name}>{(p) => <input {...p} name="name" autoComplete="name" className="field" />}</Field>
      <Field label="What you do">{(p) => <select {...p} value={craft} onChange={(e) => setCraft(e.target.value)} className="field">{[...crafts, "Something else"].map((c) => <option key={c}>{c}</option>)}</select>}</Field>
      <Field label="Portfolio link" error={errors.portfolio}>{(p) => <input {...p} name="portfolio" type="url" inputMode="url" placeholder="Link to your portfolio" className="field" />}</Field>
      <Field label="The piece you’re proudest of, and why">{(p) => <textarea {...p} name="message" rows={4} className="field resize-y" />}</Field>
      <button type="submit" className="btn btn-primary justify-self-start">Open in email <ArrowRight aria-hidden="true" className="size-[18px]" strokeWidth={1.75} /></button>
      <p role="status" className="min-h-6 text-sm text-muted">{opened && `Your note is ready in your email app. If nothing opened, write to ${contactEmail}.`}</p>
    </form>
  );
}
