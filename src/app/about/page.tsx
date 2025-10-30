import type { Metadata } from "next";

const services = [
  {
    title: "Guided vehicle discovery",
    description:
      "Pair with a certified advisor who curates vehicles based on lifestyle data, ownership goals, and budget in under 24 hours.",
  },
  {
    title: "Flexible financing",
    description:
      "Access nationwide lenders, EV incentives, and subscription-style ownership. Secure personalized terms before you test drive.",
  },
  {
    title: "White-glove delivery",
    description:
      "Schedule home or workplace delivery, complete paperwork digitally, and receive a full orientation from our specialists.",
  },
];

const locations = [
  {
    city: "San Francisco",
    address: "1400 Mission Street, San Francisco, CA",
    phone: "(415) 555-0174",
  },
  {
    city: "Austin",
    address: "2121 Congress Avenue, Austin, TX",
    phone: "(512) 555-0138",
  },
  {
    city: "New York",
    address: "85 Hudson Yards, New York, NY",
    phone: "(212) 555-0199",
  },
];

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn how DriveSphere blends technology and concierge service to deliver modern automotive buying and ownership experiences.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-16 text-white">
      <section className="space-y-6">
        <p className="text-xs uppercase tracking-[0.4em] text-emerald-300">
          Our story
        </p>
        <h1 className="text-4xl font-semibold text-balance">
          Building the automotive concierge platform modern drivers deserve
        </h1>
        <p className="text-sm text-slate-300">
          DriveSphere launched in 2019 with a vision to merge best-in-class automotive expertise with intelligent digital tools. Today, our nationwide team of advisors, technicians, and delivery specialists supports thousands of guests through curated buying journeys, EV adoption, and lifetime ownership services.
        </p>
        <div className="grid gap-6 text-sm text-slate-200 md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-6">
            <p className="text-3xl font-semibold text-emerald-400">35</p>
            <p className="text-xs uppercase tracking-widest text-slate-400">
              Market specialists nationwide
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-6">
            <p className="text-3xl font-semibold text-emerald-400">120</p>
            <p className="text-xs uppercase tracking-widest text-slate-400">
              Partner service centers
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-6">
            <p className="text-3xl font-semibold text-emerald-400">48</p>
            <p className="text-xs uppercase tracking-widest text-slate-400">
              States covered for delivery
            </p>
          </div>
        </div>
      </section>

      <section id="services" className="space-y-6">
        <h2 className="text-3xl font-semibold">Concierge services</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="flex h-full flex-col gap-4 rounded-3xl border border-white/10 bg-slate-900/60 p-6"
            >
              <h3 className="text-lg font-semibold text-white">
                {service.title}
              </h3>
              <p className="text-sm text-slate-300">{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="locations" className="space-y-6">
        <h2 className="text-3xl font-semibold">Experience centers</h2>
        <p className="text-sm text-slate-300">
          Visit one of our digital-first showrooms to explore vehicles in person, complete appraisal appointments, or take delivery.
        </p>
        <div className="grid gap-6 md:grid-cols-3">
          {locations.map((location) => (
            <article
              key={location.city}
              className="rounded-3xl border border-white/10 bg-slate-900/60 p-6"
            >
              <h3 className="text-lg font-semibold text-white">
                {location.city}
              </h3>
              <p className="mt-2 text-sm text-slate-300">{location.address}</p>
              <p className="mt-2 text-sm text-emerald-300">{location.phone}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="press" className="space-y-4">
        <h2 className="text-3xl font-semibold">In the press</h2>
        <ul className="space-y-3 text-sm text-slate-300">
          <li className="flex items-center gap-3">
            <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-400">
              TechDrive
            </span>
            DriveSphere named top digital retail innovator for EV adoption.
          </li>
          <li className="flex items-center gap-3">
            <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-400">
              Auto Daily
            </span>
            Concierge program earns highest satisfaction score in 2024 survey.
          </li>
          <li className="flex items-center gap-3">
            <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-400">
              EV Outlook
            </span>
            Marketplace adds 600 new fast-charging partners nationwide.
          </li>
        </ul>
      </section>
    </div>
  );
}
