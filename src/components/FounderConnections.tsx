"use client";

import { useId, useRef } from "react";
import { ArrowUpRight, AtSign, Facebook, Github, Globe, Instagram, Linkedin, Mail, X } from "lucide-react";

const platforms = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/rayan-hany-a-66320929b/", icon: Linkedin, color: "text-[color:rgb(var(--color-linkedin))]" },
  { name: "Instagram", href: "https://www.instagram.com/rayan_hany_a/", icon: Instagram, color: "text-[color:rgb(var(--color-instagram))]" },
  { name: "Threads", href: "https://www.threads.net/@rayan_hany_a", icon: AtSign },
  { name: "Facebook", href: "https://www.facebook.com/rayan.hany.71", icon: Facebook, color: "text-zywo-action" },
  { name: "Behance", href: "https://www.behance.net/rayanhany", icon: null, color: "text-zywo-action" },
  { name: "GitHub", href: "https://github.com/RayanHany", icon: Github },
  { name: "Email", href: "mailto:rayanhanya@gmail.com", icon: Mail },
  { name: "Website", href: "https://rayanhany.com/", icon: Globe },
];

export default function FounderConnections() {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  return (
    <>
      <button
        type="button"
        aria-label="Connect with Rayan Hany"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className="grid size-11 shrink-0 place-items-center rounded-xl bg-zywo-white text-zywo-navy transition-colors hover:bg-zywo-powder focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zywo-white"
      >
        <ArrowUpRight aria-hidden="true" className="size-5" />
      </button>

      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="founder-connections fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-[2rem] border border-zywo-white/70 bg-zywo-white p-0 text-zywo-navy shadow-2xl backdrop:bg-zywo-navy/65"
      >
        <div className="relative overflow-hidden bg-gradient-to-br from-zywo-white via-zywo-white to-zywo-periwinkleLight p-6 sm:p-9">
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 size-64 rounded-full bg-zywo-periwinkle/20" />
          <form method="dialog" className="absolute right-4 top-4 z-10 sm:right-6 sm:top-6">
            <button type="submit" aria-label="Close connections" className="grid size-10 place-items-center rounded-full bg-zywo-white transition-colors hover:bg-zywo-powder">
              <X aria-hidden="true" className="size-5" />
            </button>
          </form>

          <div className="relative pr-10">
            <div aria-hidden="true" className="mb-4 h-0.5 w-11 rounded-full bg-zywo-action" />
            <h2 id={titleId} className="font-body text-3xl font-extrabold tracking-tight sm:text-4xl">
              Connect through…
            </h2>
            <p id={descriptionId} className="mt-2 max-w-sm leading-relaxed text-zywo-slate">
              Follow, collaborate, or get in touch across platforms.
            </p>
          </div>

          <ul className="relative mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:grid-cols-4">
            {platforms.map(({ name, href, icon: Icon, color }) => (
              <li key={name}>
                <a
                  href={href}
                  target={href.startsWith("https:") ? "_blank" : undefined}
                  rel={href.startsWith("https:") ? "noopener noreferrer" : undefined}
                  className="flex min-h-20 flex-col items-center justify-center gap-2 rounded-2xl border border-zywo-line bg-zywo-white/50 px-2 py-3 text-sm font-semibold transition-colors hover:border-zywo-action hover:bg-zywo-blueTint focus-visible:outline focus-visible:outline-2 focus-visible:outline-zywo-action sm:min-h-24"
                >
                  {Icon ? (
                    <Icon aria-hidden="true" className={`size-7 ${color ?? ""}`} />
                  ) : (
                    <span aria-hidden="true" className={`text-2xl font-extrabold leading-7 ${color}`}>Bē</span>
                  )}
                  <span className="flex items-center gap-1">
                    {name}
                    <ArrowUpRight aria-hidden="true" className="size-3" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </>
  );
}
