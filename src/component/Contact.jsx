"use client";

import React, { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import {
  ArrowUpRight,
  CheckCircle,
  Clock,
  Github,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Terminal,
} from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";
import { AnimatedGridPattern, Spotlight } from "./backgrounds/ShadcnBackgrounds";

const EMAIL = "jaiswalharsh351@gmail.com";
const ACCESS_KEY = "dabedbbf-de7c-4dc9-8973-978a18ff7d49";

const initialFormData = {
  name: "",
  number: "",
  email: "",
  worktype: "",
  message: "",
};

const toastStyle = {
  background: "#e11d48",
  color: "#fff",
  fontWeight: "500",
  borderRadius: "12px",
  padding: "12px 16px",
};

const fieldClass = (hasError) =>
  `peer w-full rounded-xl border bg-zinc-50/70 px-4 pb-2 pt-5 text-sm text-zinc-900 outline-none transition placeholder:text-transparent focus:ring-2 dark:bg-zinc-950/60 dark:text-zinc-100 ${
    hasError
      ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/25 dark:border-rose-500"
      : "border-zinc-200 focus:border-indigo-400 focus:ring-indigo-500/25 dark:border-zinc-800 dark:focus:border-indigo-400"
  }`;

const labelClass = (hasError) =>
  `pointer-events-none absolute left-4 top-1.5 text-[11px] transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-placeholder-shown:text-zinc-400 peer-focus:top-1.5 peer-focus:text-[11px] peer-focus:text-indigo-600 dark:peer-focus:text-indigo-300 ${
    hasError ? "text-rose-500" : "text-zinc-500 dark:text-zinc-400"
  }`;

const textareaLabelClass = (hasError) =>
  `pointer-events-none absolute left-4 top-1.5 text-[11px] transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-zinc-400 peer-focus:top-1.5 peer-focus:text-[11px] peer-focus:text-indigo-600 dark:peer-focus:text-indigo-300 ${
    hasError ? "text-rose-500" : "text-zinc-500 dark:text-zinc-400"
  }`;

const InfoRow = ({ icon: Icon, label, children, accent }) => (
  <div className="flex items-start gap-3 rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-3.5">
    <span
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${accent}`}
    >
      <Icon className="h-4 w-4" />
    </span>
    <div className="min-w-0">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">{label}</p>
      <div className="mt-1 text-sm text-zinc-200 [overflow-wrap:anywhere]">{children}</div>
    </div>
  </div>
);

const SocialLink = ({ href, label, icon: Icon }) => (
  <a
    href={href}
    target={href.startsWith("mailto:") ? undefined : "_blank"}
    rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
    aria-label={label}
    className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-600 transition-colors hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-indigo-400/40 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-300"
  >
    <Icon className="h-4 w-4" />
  </a>
);

const StepLabel = ({ number, label }) => (
  <div className="mb-4 mt-7 flex items-center gap-3 first:mt-0">
    <span className="font-mono text-[10px] text-indigo-600 dark:text-indigo-400">{number}</span>
    <span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400">{label}</span>
  </div>
);

const Contact = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = "Name is required";
    if (!formData.email.trim()) {
      nextErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = "Invalid email format";
    }
    if (!formData.message.trim()) nextErrors.message = "Message is required";
    return nextErrors;
  };

  const handleInputChange = (event) => {
    const { id, value } = event.target;
    setFormData((previous) => ({ ...previous, [id]: value }));
    setErrors((previous) => ({ ...previous, [id]: "" }));
  };

  const showError = (message) => {
    toast.error(message, {
      duration: 4000,
      position: "top-center",
      style: toastStyle,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ access_key: ACCESS_KEY, ...formData }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error("Submission failed");
      }
      setFormData(initialFormData);
      setIsSubmitted(true);
    } catch {
      showError("Couldn’t send the message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Header />
      <section
        id="contact"
        className="relative isolate min-h-screen overflow-hidden bg-zinc-50 py-20 pt-32 text-zinc-950 dark:bg-zinc-950 dark:text-white"
      >
        <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-white via-indigo-50/50 to-zinc-50 dark:from-zinc-950 dark:via-indigo-950/20 dark:to-black" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_0%,rgba(99,102,241,0.18),transparent_34%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_30%,rgba(129,140,248,0.12),transparent_32%)] dark:bg-[radial-gradient(circle_at_90%_30%,rgba(99,102,241,0.14),transparent_32%)]" />
          <AnimatedGridPattern />
          <span
            className="absolute -bottom-16 left-[-2rem] select-none text-[20vw] font-black leading-none tracking-[-0.08em] text-transparent"
            style={{ WebkitTextStroke: "1px rgba(99, 102, 241, 0.12)" }}
          >
            CONTACT
          </span>
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/60 to-transparent" />
        </div>

        <Spotlight />
        <Toaster />

        <div className="relative mx-auto max-w-6xl px-6">
          <div className="mb-12 flex flex-col gap-6 animate-slide-up lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-300/70 bg-indigo-50 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.28em] text-indigo-700 dark:border-indigo-400/30 dark:bg-indigo-500/10 dark:text-indigo-200">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-600 dark:bg-indigo-300" />
                contact_endpoint
              </div>
              <h1 className="mt-5 text-4xl font-semibold leading-[0.95] tracking-[-0.06em] sm:text-6xl">
                Let’s make it <span className="text-indigo-600 dark:text-indigo-400">happen.</span>
              </h1>
              <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-400">
                Have a role, a project, or just an idea? Send a note — I read every message and
                reply as soon as I can.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 font-mono text-[10px] uppercase tracking-[0.16em] sm:gap-3">
              <div className="rounded-xl border border-zinc-200/80 bg-white/70 px-3 py-3 text-center backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-900/70">
                <span className="block text-zinc-400">status</span>
                <span className="mt-1 block text-indigo-600 dark:text-indigo-400">open</span>
              </div>
              <div className="rounded-xl border border-zinc-200/80 bg-white/70 px-3 py-3 text-center backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-900/70">
                <span className="block text-zinc-400">reply</span>
                <span className="mt-1 block text-zinc-900 dark:text-white">24h</span>
              </div>
              <div className="rounded-xl border border-zinc-200/80 bg-white/70 px-3 py-3 text-center backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-900/70">
                <span className="block text-zinc-400">based in</span>
                <span className="mt-1 block text-zinc-900 dark:text-white">noida</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col gap-5 animate-slide-left lg:col-span-5">
              <div className="overflow-hidden rounded-[28px] border border-zinc-800 bg-zinc-950 text-zinc-300 shadow-xl shadow-black/20">
                <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900/70 px-4 py-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-cyan-500/80" />
                  </div>
                  <span className="font-mono text-[11px] text-zinc-400">contact.json</span>
                  <span className="hidden font-mono text-[10px] text-zinc-600 sm:block">read_only</span>
                </div>

                <div className="px-4 py-5 sm:px-5">
                  <p className="font-mono text-[12px]">
                    <span className="text-indigo-400">$</span> cat contact.json
                  </p>
                  <p className="mt-1 font-mono text-[12px] text-zinc-600">{"{"}</p>
                  <div className="ml-3 mt-3 space-y-3 sm:ml-4">
                    <InfoRow
                      icon={Mail}
                      label="email"
                      accent="border-indigo-400/20 bg-indigo-500/10 text-indigo-300"
                    >
                      <a
                        href={`mailto:${EMAIL}`}
                        className="transition-colors hover:text-indigo-300"
                      >
                        {EMAIL}
                      </a>
                    </InfoRow>

                    <InfoRow
                      icon={Phone}
                      label="phone"
                      accent="border-cyan-400/20 bg-cyan-500/10 text-cyan-300"
                    >
                      <a href="tel:+917480870953" className="block transition-colors hover:text-cyan-300">
                        +91 7480870953
                      </a>
                      <a href="tel:+919625916360" className="block transition-colors hover:text-cyan-300">
                        +91 9625916360
                      </a>
                    </InfoRow>

                    <InfoRow
                      icon={MapPin}
                      label="location"
                      accent="border-indigo-400/20 bg-indigo-500/10 text-indigo-300"
                    >
                      Noida, Uttar Pradesh, India
                    </InfoRow>
                  </div>
                  <p className="mt-4 font-mono text-[12px] text-zinc-600">{"}"}</p>
                </div>
              </div>

              <div className="rounded-[28px] border border-indigo-200/70 bg-indigo-50/70 p-5 dark:border-indigo-400/20 dark:bg-indigo-500/10">
                <div className="flex items-center gap-3">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-indigo-600 dark:bg-indigo-300" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-zinc-950 dark:text-white">
                      Currently available
                    </p>
                    <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
                      Full-time roles, freelance builds and collaborations.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-auto rounded-[28px] border border-zinc-200/80 bg-white/85 p-5 backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-900/75">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400">
                      find_me_on
                    </p>
                    <p className="mt-1 text-sm font-semibold">Elsewhere</p>
                  </div>
                  <span className="font-mono text-[10px] text-indigo-600 dark:text-indigo-400">
                    04 links
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-4 gap-2">
                  <SocialLink
                    href="https://github.com/Harsh7480"
                    label="GitHub"
                    icon={Github}
                  />
                  <SocialLink
                    href="https://www.linkedin.com/in/harsh-jaiswal-294940202/"
                    label="LinkedIn"
                    icon={Linkedin}
                  />
                  <SocialLink href={`mailto:${EMAIL}`} label="Email" icon={MessageCircle} />
                  <SocialLink
                    href="https://www.instagram.com/jaiswal_harsh2004"
                    label="Instagram"
                    icon={Instagram}
                  />
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-[28px] border border-zinc-200/80 bg-white/85 shadow-sm backdrop-blur-xl animate-slide-right dark:border-zinc-800 dark:bg-zinc-900/75 lg:col-span-7">
              <div className="flex items-center justify-between border-b border-zinc-200/80 bg-zinc-50/80 px-5 py-3.5 dark:border-zinc-800 dark:bg-zinc-950/40">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                  <span className="font-mono text-[11px] text-zinc-600 dark:text-zinc-300">
                    message_form.tsx
                  </span>
                </div>
                <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400 sm:block">
                  post /contact
                </span>
              </div>

              <div className="p-5 sm:p-7">
                <div className="mb-2 flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-indigo-600 dark:text-indigo-400">
                      {"// compose"}
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold tracking-tight">Send a message</h2>
                  </div>
                  <span className="rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-1 font-mono text-[10px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-400">
                    utf-8
                  </span>
                </div>

                {!isSubmitted ? (
                  <form onSubmit={handleSubmit} noValidate>
                    <StepLabel number="01" label="identity" />
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="relative">
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className={fieldClass(Boolean(errors.name))}
                          placeholder="Your Name"
                          autoComplete="name"
                          aria-invalid={errors.name ? "true" : "false"}
                          aria-describedby={errors.name ? "name-error" : undefined}
                        />
                        <label htmlFor="name" className={labelClass(Boolean(errors.name))}>
                          Your Name
                        </label>
                        {errors.name && (
                          <p id="name-error" className="mt-1 text-xs text-rose-500">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div className="relative">
                        <input
                          type="tel"
                          inputMode="tel"
                          id="number"
                          name="number"
                          value={formData.number}
                          onChange={handleInputChange}
                          className={fieldClass(false)}
                          placeholder="Your Number"
                          autoComplete="tel"
                        />
                        <label htmlFor="number" className={labelClass(false)}>
                          Phone Number
                        </label>
                      </div>
                    </div>

                    <StepLabel number="02" label="context" />
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="relative">
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={fieldClass(Boolean(errors.email))}
                          placeholder="Enter Your Email"
                          autoComplete="email"
                          aria-invalid={errors.email ? "true" : "false"}
                          aria-describedby={errors.email ? "email-error" : undefined}
                        />
                        <label htmlFor="email" className={labelClass(Boolean(errors.email))}>
                          Email Address
                        </label>
                        {errors.email && (
                          <p id="email-error" className="mt-1 text-xs text-rose-500">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div className="relative">
                        <input
                          type="text"
                          id="worktype"
                          name="worktype"
                          value={formData.worktype}
                          onChange={handleInputChange}
                          className={fieldClass(false)}
                          placeholder="Enter Work Type"
                        />
                        <label htmlFor="worktype" className={labelClass(false)}>
                          Role / Project Type
                        </label>
                      </div>
                    </div>

                    <StepLabel number="03" label="message" />
                    <div className="relative">
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleInputChange}
                        className={`${fieldClass(Boolean(errors.message))} resize-none`}
                        placeholder="Write a message here"
                        aria-invalid={errors.message ? "true" : "false"}
                        aria-describedby={errors.message ? "message-error" : undefined}
                      />
                      <label htmlFor="message" className={textareaLabelClass(Boolean(errors.message))}>
                        Write a message here
                      </label>
                      {errors.message && (
                        <p id="message-error" className="mt-1 text-xs text-rose-500">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-colors hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-indigo-400 dark:text-zinc-950 dark:shadow-indigo-500/10 dark:hover:bg-indigo-300"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send message
                          <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </>
                      )}
                    </button>

                    <p className="mt-4 flex items-center justify-center gap-2 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                      <Clock className="h-3 w-3" />
                      or email me directly at {EMAIL}
                    </p>
                  </form>
                ) : (
                  <div
                    role="status"
                    className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-indigo-200/70 bg-indigo-50/60 px-6 py-12 text-center dark:border-indigo-400/20 dark:bg-indigo-500/10"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-indigo-200 bg-white text-indigo-600 shadow-sm dark:border-indigo-400/20 dark:bg-zinc-950 dark:text-indigo-300">
                      <CheckCircle className="h-6 w-6" />
                    </span>
                    <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.24em] text-indigo-600 dark:text-indigo-400">
                      {"// status: 200"}
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-tight">Message delivered.</h3>
                    <p className="mt-2 max-w-md text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                      Thanks for reaching out. I&apos;ll get back to you as soon as possible.
                    </p>
                    <button
                      type="button"
                      onClick={() => setIsSubmitted(false)}
                      className="mt-6 inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-900 transition-colors hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:hover:border-indigo-400/40 dark:hover:text-indigo-300"
                    >
                      Send another message
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Contact;
