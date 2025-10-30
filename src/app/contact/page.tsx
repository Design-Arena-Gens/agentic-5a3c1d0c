import type { Metadata } from "next";
import Link from "next/link";

const departments = [
  {
    name: "Sales concierge",
    email: "concierge@drivesphere.com",
    hours: "Daily, 8am – 9pm CT",
  },
  {
    name: "Service & protection",
    email: "care@drivesphere.com",
    hours: "Mon – Sat, 8am – 6pm CT",
  },
  {
    name: "Partnerships",
    email: "partners@drivesphere.com",
    hours: "Mon – Fri, 9am – 5pm CT",
  },
];

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with DriveSphere advisors for sales consultations, vehicle service, partnerships, or career opportunities.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-16 text-white">
      <section className="space-y-4">
        <p className="text-xs uppercase tracking-[0.4em] text-emerald-300">
          Contact us
        </p>
        <h1 className="text-4xl font-semibold text-balance">
          Advisors, support specialists, and service teams—ready on your terms
        </h1>
        <p className="text-sm text-slate-300 text-balance">
          Reach out through your preferred channel and we will respond within minutes. DriveSphere operates with full transparency, digital paperwork, and nationwide delivery coordination.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {departments.map((department) => (
          <article
            key={department.name}
            className="rounded-3xl border border-white/10 bg-slate-900/60 p-6"
          >
            <h2 className="text-lg font-semibold text-white">
              {department.name}
            </h2>
            <p className="mt-3 text-sm text-slate-300">{department.hours}</p>
            <Link
              href={`mailto:${department.email}`}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-300"
            >
              {department.email}
            </Link>
          </article>
        ))}
      </section>

      <section id="careers" className="space-y-4 rounded-3xl border border-white/10 bg-slate-900/60 p-8">
        <h2 className="text-2xl font-semibold">Join the DriveSphere team</h2>
        <p className="text-sm text-slate-300">
          We are hiring market specialists, EV technicians, and experience consultants across North America. Share your resume and include a short note about the role you are pursuing.
        </p>
        <Link
          href="mailto:talent@drivesphere.com"
          className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400"
        >
          talent@drivesphere.com
        </Link>
      </section>

      <section className="space-y-4 rounded-3xl border border-white/10 bg-slate-900/60 p-8">
        <h2 className="text-2xl font-semibold">Prefer to text?</h2>
        <p className="text-sm text-slate-300">
          Message us at <span className="font-semibold text-emerald-300">(415) 555-0111</span>. You&apos;ll connect with a real advisor who can schedule showings, arrange paperwork, or answer ownership questions.
        </p>
        <p className="text-xs uppercase tracking-widest text-emerald-300">
          Average response time: 6 minutes
        </p>
      </section>
    </div>
  );
}
