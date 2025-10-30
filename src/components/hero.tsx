import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 px-6 py-24 shadow-2xl sm:px-12">
      <div className="absolute inset-0">
        <div className="absolute -left-14 top-10 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
      </div>
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col gap-12 lg:flex-row lg:items-center">
        <div className="max-w-xl space-y-6 text-white">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs uppercase tracking-widest">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Concierge Auto Retail
          </span>
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
            Find the perfect vehicle with a guided, digital-first buying experience.
          </h1>
          <p className="text-lg text-slate-200">
            Compare thousands of verified vehicles, schedule immersive virtual tours, and secure tailored financing with expert support available 7 days a week.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/inventory"
              className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-400"
            >
              Browse inventory
            </Link>
            <Link
              href="#lead"
              className="inline-flex items-center justify-center rounded-full border border-white/40 px-6 py-3 font-semibold text-white transition hover:border-white hover:bg-white/10"
            >
              Talk with an advisor
            </Link>
          </div>
          <dl className="grid grid-cols-2 gap-6 text-left text-sm text-slate-200 sm:grid-cols-3">
            <div>
              <dt className="text-xs uppercase tracking-widest text-slate-400">
                Vehicles available
              </dt>
              <dd className="mt-1 text-2xl font-semibold">3,200+</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-widest text-slate-400">
                Customer rating
              </dt>
              <dd className="mt-1 text-2xl font-semibold">4.9/5</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-widest text-slate-400">
                Delivery network
              </dt>
              <dd className="mt-1 text-2xl font-semibold">48 states</dd>
            </div>
          </dl>
        </div>
        <div className="relative flex-1">
          <div className="relative isolate overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur">
            <div className="grid gap-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white">
                  Concierge Preview
                </span>
                <span className="text-xs text-slate-300">Live availability</span>
              </div>
              <div className="flex flex-col gap-4 rounded-2xl bg-slate-900/80 p-4 text-sm text-slate-100">
                <div className="flex items-center justify-between rounded-xl bg-slate-800/80 px-4 py-3">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-emerald-300">
                      Featured EV
                    </p>
                    <p className="text-base font-semibold">Tesla Model S Plaid</p>
                  </div>
                  <p className="text-lg font-semibold">$124,990</p>
                </div>
                <div className="grid gap-3">
                  {[
                    "Book a 4K virtual tour",
                    "Get real-time trade valuation",
                    "Reserve for 48 hours",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-lg bg-white/5 px-3 py-2"
                    >
                      <span className="text-emerald-400">●</span>
                      <p className="text-sm text-slate-200">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-4 text-sm text-slate-200">
                <p className="text-xs uppercase tracking-widest text-slate-400">
                  Market insights
                </p>
                <p className="mt-2 text-lg font-semibold text-white">
                  $1,750 average customer savings this week
                </p>
                <p className="mt-2 text-sm text-slate-300">
                  Receive real-time alerts when pricing shifts, incentives launch, or inventory drops in your region.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
