import Link from "next/link";

const footerLinks = [
  {
    title: "Shopping",
    items: [
      { label: "Certified inventory", href: "/inventory" },
      { label: "EV transition", href: "/inventory?fuelType=Electric" },
      { label: "Trade-in valuation", href: "#lead" },
      { label: "Protection plans", href: "/about#services" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "Our story", href: "/about" },
      { label: "Showroom locations", href: "/about#locations" },
      { label: "Careers", href: "/contact#careers" },
      { label: "Press", href: "/about#press" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-white/10 bg-slate-950/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 text-sm text-slate-300 md:grid-cols-4">
        <div className="md:col-span-2">
          <h3 className="text-xl font-semibold text-white">DriveSphere</h3>
          <p className="mt-3 max-w-sm text-sm text-slate-400">
            Digital-first car retail platform delivering concierge buying and ownership experiences with industry-leading expertise.
          </p>
          <p className="mt-6 text-xs text-slate-500">
            © {new Date().getFullYear()} DriveSphere Automotive Group. All rights reserved.
          </p>
        </div>
        {footerLinks.map((section) => (
          <div key={section.title}>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-white">
              {section.title}
            </h4>
            <ul className="mt-4 space-y-3">
              {section.items.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
