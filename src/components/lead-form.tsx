'use client';

import { useState } from "react";

interface FormState {
  name: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
}

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  interest: "",
  message: "",
};

export function LeadForm() {
  const [state, setState] = useState<FormState>(initialState);
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!state.name || !state.email || !state.interest) {
      return;
    }
    setSubmitted(true);
    setState(initialState);
  };

  return (
    <section
      id="lead"
      className="mx-auto mt-24 max-w-6xl rounded-3xl border border-white/10 bg-slate-900/60 p-10 text-white shadow-xl"
    >
      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.4em] text-emerald-300">
            Concierge access
          </p>
          <h2 className="text-3xl font-semibold leading-snug">
            Schedule a custom buying session or request a 4K virtual tour
          </h2>
          <p className="text-sm text-slate-300">
            A DriveSphere advisor responds in under 10 minutes, delivering tailored recommendations, trade valuations, and pre-qualified financing paths.
          </p>
          <ul className="space-y-3 text-sm text-slate-300">
            {[
              "Live-streamed test drives with multi-angle camera feeds",
              "Instant trade value locking for 72 hours",
              "Home delivery within 48 hours across 120 metros",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-1 text-emerald-400">◆</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <form
          onSubmit={onSubmit}
          className="grid gap-4 rounded-3xl border border-white/10 bg-slate-950/80 p-6"
        >
          <div className="grid gap-2">
            <label className="text-xs uppercase tracking-widest text-slate-400" htmlFor="name">
              Full name
            </label>
            <input
              id="name"
              name="name"
              required
              value={state.name}
              onChange={(event) =>
                setState((prev) => ({ ...prev, name: event.target.value }))
              }
              placeholder="Jordan Blake"
              className="rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-white focus:border-emerald-400 focus:outline-none"
            />
          </div>
          <div className="grid gap-2">
            <label className="text-xs uppercase tracking-widest text-slate-400" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={state.email}
              onChange={(event) =>
                setState((prev) => ({ ...prev, email: event.target.value }))
              }
              placeholder="jordan@example.com"
              className="rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-white focus:border-emerald-400 focus:outline-none"
            />
          </div>
          <div className="grid gap-2">
            <label className="text-xs uppercase tracking-widest text-slate-400" htmlFor="phone">
              Phone (optional)
            </label>
            <input
              id="phone"
              name="phone"
              value={state.phone}
              onChange={(event) =>
                setState((prev) => ({ ...prev, phone: event.target.value }))
              }
              placeholder="(555) 123-4567"
              className="rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-white focus:border-emerald-400 focus:outline-none"
            />
          </div>
          <div className="grid gap-2">
            <label className="text-xs uppercase tracking-widest text-slate-400" htmlFor="interest">
              Primary interest
            </label>
            <select
              id="interest"
              name="interest"
              required
              value={state.interest}
              onChange={(event) =>
                setState((prev) => ({ ...prev, interest: event.target.value }))
              }
              className="rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-white focus:border-emerald-400 focus:outline-none"
            >
              <option value="">Select an option</option>
              <option value="virtual-tour">Schedule a virtual tour</option>
              <option value="consultation">Financing consultation</option>
              <option value="trade-in">Trade-in appraisal</option>
              <option value="delivery">Delivery logistics</option>
            </select>
          </div>
          <div className="grid gap-2">
            <label className="text-xs uppercase tracking-widest text-slate-400" htmlFor="message">
              Notes for your advisor
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              value={state.message}
              onChange={(event) =>
                setState((prev) => ({ ...prev, message: event.target.value }))
              }
              placeholder="Include preferred models, budget targets, or timing."
              className="rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-white focus:border-emerald-400 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="mt-2 inline-flex items-center justify-center rounded-full bg-emerald-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Submit request
          </button>
          {submitted && (
            <p className="text-sm font-medium text-emerald-300">
              Thanks! A DriveSphere advisor will reach out shortly.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
