import Image from "next/image";
import { testimonials } from "@/data/cars";

export function Testimonials() {
  return (
    <section className="mx-auto mt-24 max-w-6xl text-white">
      <div className="grid gap-10 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-10 shadow-2xl md:grid-cols-[1fr_1.2fr]">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.4em] text-emerald-300">
            Client stories
          </p>
          <h2 className="text-3xl font-semibold">
            9 out of 10 guests would recommend DriveSphere to friends and family
          </h2>
          <p className="text-sm text-slate-300">
            We combine dedicated automotive specialists with data-backed insights to deliver tailored buying journeys and ongoing ownership support.
          </p>
          <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-900/60 p-4 text-sm text-slate-200">
            <div className="flex items-baseline gap-1 text-2xl font-semibold text-emerald-400">
              4.9<span className="text-sm text-slate-300">/5</span>
            </div>
            <div>
              <p className="font-semibold text-white">2,800+ verified reviews</p>
              <p className="text-xs text-slate-400">
                Backed by automotive experts and customer-first policies.
              </p>
            </div>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.id}
              className="flex h-full flex-col gap-4 rounded-2xl border border-white/10 bg-slate-900/70 p-5"
            >
              <div className="flex items-center gap-3">
                <div className="relative h-12 w-12 overflow-hidden rounded-full">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-xs uppercase tracking-widest text-slate-400">
                    {testimonial.role}
                  </p>
                </div>
              </div>
              <blockquote className="text-sm text-slate-200">
                “{testimonial.quote}”
              </blockquote>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
