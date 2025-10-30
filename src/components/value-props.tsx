import { valueProps } from "@/data/cars";

const iconMap: Record<string, string> = {
  sparkles: "✨",
  globe: "🌐",
  shield: "🛡️",
};

export function ValueProps() {
  return (
    <section className="mx-auto mt-24 max-w-6xl">
      <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-10 text-white shadow-xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-emerald-300">
              Why DriveSphere
            </p>
            <h2 className="mt-2 text-3xl font-semibold">
              A concierge platform built around the modern driver
            </h2>
          </div>
          <p className="max-w-sm text-sm text-slate-300">
            Transparent pricing, personalized guidance, and ongoing support—from first search to driveway delivery and beyond.
          </p>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {valueProps.map((item) => (
            <article
              key={item.id}
              className="flex h-full flex-col gap-4 rounded-2xl border border-white/10 bg-slate-950/70 p-6"
            >
              <span className="text-2xl">{iconMap[item.icon] ?? "•"}</span>
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="text-sm text-slate-300">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
