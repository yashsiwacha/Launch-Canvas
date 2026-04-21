"use client";

import { FormEvent, useState } from "react";

type ContactFormProps = {
  defaultIntent?: string;
};

type FormState = "idle" | "submitting" | "success";

export function ContactForm({ defaultIntent }: ContactFormProps) {
  const defaultSelection = defaultIntent?.toLowerCase() === "demo" ? "book-demo" : "start-building";

  const [formState, setFormState] = useState<FormState>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormState("submitting");

    await new Promise((resolve) => setTimeout(resolve, 650));

    event.currentTarget.reset();
    setFormState("success");
  }

  return (
    <form
      className="rounded-3xl border border-white/15 bg-white/[0.03] p-6 sm:p-8"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm text-slate-200">
          Full name
          <input
            required
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            className="h-11 rounded-xl border border-white/15 bg-slate-900/70 px-4 text-sm text-white outline-none transition placeholder:text-slate-400 focus:border-cyan-300/60"
          />
        </label>

        <label className="grid gap-2 text-sm text-slate-200">
          Work email
          <input
            required
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            className="h-11 rounded-xl border border-white/15 bg-slate-900/70 px-4 text-sm text-white outline-none transition placeholder:text-slate-400 focus:border-cyan-300/60"
          />
        </label>

        <label className="grid gap-2 text-sm text-slate-200">
          Company
          <input
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Company name"
            className="h-11 rounded-xl border border-white/15 bg-slate-900/70 px-4 text-sm text-white outline-none transition placeholder:text-slate-400 focus:border-cyan-300/60"
          />
        </label>

        <label className="grid gap-2 text-sm text-slate-200">
          What do you need?
          <select
            name="intent"
            defaultValue={defaultSelection}
            className="h-11 rounded-xl border border-white/15 bg-slate-900/70 px-4 text-sm text-white outline-none transition focus:border-cyan-300/60"
          >
            <option value="start-building">Start Building</option>
            <option value="book-demo">Book Demo</option>
            <option value="agency">Agency Partnership</option>
          </select>
        </label>
      </div>

      <label className="mt-5 grid gap-2 text-sm text-slate-200">
        Project summary
        <textarea
          required
          name="message"
          rows={5}
          placeholder="Tell us what you want to launch."
          className="rounded-xl border border-white/15 bg-slate-900/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-400 focus:border-cyan-300/60"
        />
      </label>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={formState === "submitting"}
          className="inline-flex h-11 items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-500 px-6 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {formState === "submitting" ? "Sending..." : "Send Request"}
        </button>
        <p className="text-xs text-slate-400">We reply within one business day.</p>
      </div>

      {formState === "success" ? (
        <p className="mt-4 rounded-xl border border-emerald-300/30 bg-emerald-300/10 px-4 py-3 text-sm text-emerald-200">
          Thanks, your request was received. We will get back to you soon.
        </p>
      ) : null}
    </form>
  );
}
