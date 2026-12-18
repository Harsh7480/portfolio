"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Copy, Check } from "lucide-react";
import { RetroGrid, Spotlight } from "../backgrounds/ShadcnBackgrounds";

const EMAIL = "jaiswalharsh351@gmail.com";

const ContactCta = () => {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      // Fallback for browsers without the Clipboard API
      const ta = document.createElement("textarea");
      ta.value = EMAIL;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="px-6 pb-14 pt-2">
      <div className="max-w-6xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 shadow-sm p-6 sm:p-8 lg:px-10 lg:py-9">
          <Spotlight />
          <RetroGrid />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] gap-6 lg:gap-10 items-center">
            {/* ---------- Left ---------- */}
            <div className="text-center lg:text-left">
              <p className="font-mono text-sm text-indigo-600 dark:text-indigo-400">{"// lets_talk"}</p>

              <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight leading-[1.1] text-zinc-950 dark:text-white">
                Let’s build something{" "}
                <span className="box-decoration-clone px-1 bg-[linear-gradient(transparent_62%,rgba(129,140,248,0.4)_62%)]">
                  meaningful
                </span>{" "}
                together.
              </h2>

              <p className="mt-3 max-w-xl mx-auto lg:mx-0 text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                Open to full-time software engineering roles, freelance builds, and collaborations.
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-xl bg-indigo-600 text-white dark:bg-indigo-400 dark:text-zinc-950 font-semibold px-5 py-3 text-sm hover:bg-indigo-500 dark:hover:bg-indigo-300 transition-colors shadow-sm"
                >
                  Get in Touch
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 text-zinc-900 dark:text-zinc-100 font-semibold px-4 py-3 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  {copied ? "Copied!" : "Copy email"}
                </button>

                {/* Announces the copy result to screen readers */}
                <span role="status" aria-live="polite" className="sr-only">
                  {copied ? "Email copied to clipboard" : ""}
                </span>
              </div>
            </div>

            {/* ---------- Right: compact terminal ---------- */}
            <div className="w-full max-w-md mx-auto lg:max-w-none overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-xl shadow-black/20">
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-zinc-800 bg-zinc-900/70">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <span className="font-mono text-xs text-zinc-400">contact.sh</span>
              </div>

              <div className="px-4 py-3.5 font-mono text-[13px] leading-6 text-zinc-300 break-words">
                <p>
                  <span className="text-emerald-400">$</span> whoami
                </p>
                <p className="text-zinc-400">harsh.jaiswal · Full Stack Developer</p>

                <p>
                  <span className="text-emerald-400">$</span> cat status.json
                </p>
                <p>{"{"}</p>
                <p className="pl-4">
                  <span className="text-zinc-400">available:</span> <span className="text-cyan-400">true</span>,
                </p>
                <p className="pl-4">
                  <span className="text-zinc-400">open_to:</span>{" "}
                  <span className="text-emerald-400">[&quot;full-time&quot;, &quot;freelance&quot;, &quot;collab&quot;]</span>,
                </p>
                <p>{"}"}</p>

                <p className="flex items-center gap-2">
                  <span className="text-emerald-400">$</span> ./get-in-touch.sh
                  <span className="inline-block w-2 h-4 align-middle bg-indigo-400 animate-blink motion-reduce:animate-none" />
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCta;